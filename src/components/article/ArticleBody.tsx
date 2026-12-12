import { toString } from "hast-util-to-string";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { CodeBlock } from "./CodeBlock";
import { Figure } from "./Figure";

const NUMERIC = /^[~≈±$<>+\-−]?\d[\d,.\s/%$×x–-]*$/;
const LONG_CELL = 40;

const components: Components = {
  a({ node: _node, href, children, ...rest }) {
    const external = typeof href === "string" && /^https?:\/\//.test(href);
    return (
      <a href={href} {...rest} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {children}
      </a>
    );
  },
  // A paragraph that holds only an image becomes a figure (a figure may not sit inside a p).
  p({ node, children, ...rest }) {
    const only = node?.children.length === 1 ? node.children[0] : undefined;
    if (only && only.type === "element" && only.tagName === "img") {
      const src = String(only.properties["src"] ?? "");
      const alt = String(only.properties["alt"] ?? "");
      return <Figure src={src} alt={alt} />;
    }
    return <p {...rest}>{children}</p>;
  },
  img({ node: _node, alt, ...rest }) {
    return <img alt={alt ?? ""} loading="lazy" decoding="async" {...rest} />;
  },
  table({ node: _node, children, ...rest }) {
    return (
      <div className="table-card" role="region" aria-label="Table" tabIndex={0}>
        <table {...rest}>{children}</table>
      </div>
    );
  },
  td({ node, children, className, ...rest }) {
    const text = node ? toString(node).trim() : "";
    const kind = NUMERIC.test(text) ? "num" : text.length > LONG_CELL ? "long" : "";
    return (
      <td {...rest} className={[className, kind].filter(Boolean).join(" ") || undefined}>
        {children}
      </td>
    );
  },
  pre({ node, children }) {
    return <CodeBlock code={node ? toString(node).replace(/\n$/, "") : ""}>{children}</CodeBlock>;
  },
};

export function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={components}>
      {markdown}
    </ReactMarkdown>
  );
}
