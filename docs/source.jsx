import React from "react";
import Prism from "prismjs";
import "prismjs/components/prism-jsx";

export default function Source({ text, lang = "jsx" }) {
  return (
    <div className="source">
      <pre tabIndex={0}>
        <code
          dangerouslySetInnerHTML={{
            __html: Prism.highlight(
              text,
              Prism.languages[lang] || Prism.languages.plain,
              lang,
            ),
          }}
        />
      </pre>
    </div>
  );
}
