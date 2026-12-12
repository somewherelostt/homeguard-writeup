import { createFileRoute } from "@tanstack/react-router";

import { ArticleBody } from "@/components/article/ArticleBody";
import { TableOfContents } from "@/components/article/TableOfContents";
import article from "@/content/article.md?raw";
import { getOrigin } from "@/lib/origin";
import { extractToc } from "@/lib/toc";

const TITLE = "HomeGuard: teaching gpt-oss-20b to run a smart home safely";
const DESCRIPTION = "Post-training gpt-oss-20b with GRPO on Halo to operate Home Assistant safely.";

const toc = extractToc(article);

export const Route = createFileRoute("/")({
  component: Index,
  head: () => {
    const image = `${getOrigin()}/og.png`;
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "article" },
        { property: "og:url", content: "/" },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: TITLE },
        { name: "twitter:description", content: DESCRIPTION },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: "/" }],
    };
  },
});

function Index() {
  return (
    <div className="page">
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <div className="layout">
        <aside className="toc-column">
          <TableOfContents items={toc} />
        </aside>
        <main id="content" className="reading-column">
          <article className="article">
            <div className="hero-frame">
              <img
                src="/hero-wide.webp"
                alt="A small house with a blue roof and a little robot standing at the front door with a question bubble"
                width={1920}
                height={815}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <ArticleBody markdown={article} />
          </article>
        </main>
      </div>
      <footer className="site-footer">
        <p>HomeGuard · White Circle Halo competition · Built with Lovable</p>
      </footer>
    </div>
  );
}
