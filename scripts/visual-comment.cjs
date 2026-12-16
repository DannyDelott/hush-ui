const { lstatSync, readFileSync } = require("node:fs");
const { crc32 } = require("node:zlib");

const branch = "visual-diffs";
const marker = "<!-- hush-ui:visual-report -->";
const imageLimit = 8;

function read(file, limit) {
  const path = "visual-report/" + file;
  const stat = lstatSync(path);
  if (!stat.isFile() || stat.size > limit)
    throw new Error("Invalid report file");
  return readFileSync(path);
}

function summary() {
  if (!lstatSync("visual-report").isDirectory())
    throw new Error("Invalid report directory");
  const rows = JSON.parse(read("summary.json", 1_000_000));
  if (!Array.isArray(rows) || rows.length > 2048)
    throw new Error("Invalid report size");
  const names = new Set();
  for (const [i, row] of rows.entries()) {
    if (
      typeof row?.name !== "string" ||
      !/^(desktop|mobile)-(dark|light)\/[A-Za-z][A-Za-z0-9-]{0,149}\.png$/.test(
        row.name,
      ) ||
      names.has(row.name) ||
      row.image !== i + 1 + ".png" ||
      !(
        row.diff === "added" ||
        row.diff === "removed" ||
        (Number.isSafeInteger(row.diff) &&
          row.diff > 0 &&
          row.diff <= 16_000_000)
      )
    )
      throw new Error("Invalid visual comparison at index " + i);
    names.add(row.name);
  }
  return rows;
}

function sheet(file) {
  const png = read(file, 20_000_000);
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (
    png.toString("hex", 0, 16) !== "89504e470d0a1a0a0000000d49484452" ||
    png.toString("hex", 24, 29) !== "0806000000" ||
    width <= 24 ||
    (width - 24) % 3 ||
    !height ||
    ((width - 24) / 3) * height > 16_000_000
  )
    throw new Error("Invalid comparison sheet dimensions or format");
  let offset = 8;
  let hasData = false;
  while (offset < png.length) {
    const size = png.readUInt32BE(offset);
    const type = png.toString("latin1", offset + 4, offset + 8);
    const end = offset + 8 + size;
    if (
      end + 4 > png.length ||
      crc32(png.subarray(offset + 4, end)) !== png.readUInt32BE(end)
    )
      throw new Error("Invalid PNG checksum");
    if (type === "IEND" && !size && hasData && end + 4 === png.length)
      return png;
    if (type === "IDAT" && size) hasData = true;
    else if (offset !== 8) throw new Error("Unexpected PNG chunk");
    offset = end + 4;
  }
  throw new Error("Incomplete PNG");
}

async function publish(git, repo, rows, sha) {
  const files = rows.map(({ image }) => sheet(image));
  const entries = [];
  for (const [index, bytes] of files.entries()) {
    const blob = await git.createBlob({
      ...repo,
      content: bytes.toString("base64"),
      encoding: "base64",
    });
    entries.push({
      path: rows[index].image,
      mode: "100644",
      type: "blob",
      sha: blob.data.sha,
    });
  }
  const { data: tree } = await git.createTree({ ...repo, tree: entries });
  const ref = "heads/" + branch;
  for (let attempt = 0; ; attempt++) {
    let parent;
    try {
      parent = (await git.getRef({ ...repo, ref })).data.object.sha;
    } catch (error) {
      if (error.status !== 404) throw error;
    }
    const { data: commit } = await git.createCommit({
      ...repo,
      tree: tree.sha,
      parents: parent ? [parent] : [],
      message: "Visual comparison for " + sha,
    });
    try {
      if (parent)
        await git.updateRef({ ...repo, ref, sha: commit.sha, force: false });
      else
        await git.createRef({ ...repo, ref: "refs/" + ref, sha: commit.sha });
      return commit.sha;
    } catch (error) {
      if (attempt >= 2 || ![409, 422].includes(error.status)) throw error;
    }
  }
}

module.exports = async ({ github, context, core, number, sha }) => {
  if (
    !Number.isSafeInteger(number) ||
    number < 1 ||
    typeof sha !== "string" ||
    !/^[a-f0-9]{40}$/.test(sha)
  )
    throw new Error("Invalid pull request or commit");
  const repo = context.repo;
  const slug = repo.owner + "/" + repo.repo;
  const issue = { ...repo, issue_number: number };
  const { issues, pulls, git } = github.rest;
  async function current() {
    const { data: pr } = await pulls.get({ ...repo, pull_number: number });
    return (
      pr.state === "open" &&
      pr.head.sha === sha &&
      pr.head.repo?.full_name === slug
    );
  }
  if (!(await current()))
    return core.info("Skipped an outdated or external pull request.");
  const rows = summary();
  const comments = await github.paginate(issues.listComments, {
    ...issue,
    per_page: 100,
  });
  const existing = comments.find(
    (c) =>
      c.user?.login === "github-actions[bot]" && c.body?.startsWith(marker),
  );
  if (!rows.length && !existing) return;
  const run = "https://github.com/" + slug + "/actions/runs/" + context.runId;
  const lines = [
    marker,
    "## Visual comparison",
    "Commit `" + sha.slice(0, 12) + "`",
  ];
  if (rows.length) {
    const preview = rows.slice(0, imageLimit);
    const commit = await publish(git, repo, preview, sha);
    lines.push(
      "**" +
        rows.length +
        (rows.length === 1 ? " screenshot changed." : " screenshots changed.") +
        "** [Download the full visual-report artifact from this run](" +
        run +
        ").",
      "From left to right, each image shows the baseline, the proposal and the proposal with changed pixels highlighted in pink. Removed areas use the baseline for context.",
      "To accept these changes, open [the workflow run](" +
        run +
        "), choose **Review deployments** and approve **visual-approval**. Merging this pull request sets the new baseline.",
    );
    for (const { name, diff, image } of preview) {
      const label =
        typeof diff === "number"
          ? diff.toLocaleString("en-US") +
            (diff === 1 ? " pixel changed" : " pixels changed")
          : diff;
      lines.push(
        "### `" + name + "` · " + label,
        "![" +
          name +
          " comparison](https://raw.githubusercontent.com/" +
          slug +
          "/" +
          commit +
          "/" +
          image +
          ")",
      );
    }
  } else {
    lines.push(
      "All screenshots match the baseline. [View the workflow run](" +
        run +
        ").",
    );
  }
  if (!(await current())) return core.info("Skipped a stale comparison.");
  const body = lines.join("\n\n");
  if (existing)
    await issues.updateComment({ ...repo, comment_id: existing.id, body });
  else await issues.createComment({ ...issue, body });
};
