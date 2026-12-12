<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- The page content is one Markdown file imported with `?raw` and rendered by react-markdown (remark-gfm, rehype-slug) in `src/components/article/`; add presentation through its `components` map and `src/styles.css`, never by editing the Markdown. Why: the text must stay verbatim.
- Article element styles are plain CSS classes in `src/styles.css` using the colour tokens, not Tailwind classes. Why: Markdown output has no class names.
- The table of contents derives ids in `src/lib/toc.ts` with github-slugger, the same slugger rehype-slug uses; keep them in step. Why: ids must match the rendered headings.
- User-supplied images are plain files in `public/`, referenced by absolute path. Why: the Markdown hard-codes `/figures/...` paths.
