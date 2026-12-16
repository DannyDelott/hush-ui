import test from "node:test";
import assert from "node:assert/strict";
import { formatUnits, shortenAddress } from "hush-ui/format";

test("preserves base units beyond the safe integer range", () => {
  assert.equal(
    formatUnits(123456789123456789000000000000000001n, 18),
    "123456789123456789.000000000000000001",
  );
  assert.equal(formatUnits(-10n, 6), "-0.00001");
  assert.equal(formatUnits(1000n, 3), "1");
  assert.equal(formatUnits(12n, 0), "12");
  assert.throws(() => formatUnits(1n, -1), RangeError);
  assert.throws(() => formatUnits(1.01, 2), TypeError);
});

test("keeps absent values distinct from zero", () => {
  assert.equal(formatUnits(0n, 8), "0");
  assert.equal(formatUnits(undefined, 8), "—");
  assert.equal(formatUnits(null, 8), "—");
});

test("keeps short identifiers intact", () => {
  assert.equal(shortenAddress("abc123"), "abc123");
  assert.equal(shortenAddress("0123456789abcdef"), "012345…cdef");
  assert.throws(() => shortenAddress("abc", 1, 0), RangeError);
});
