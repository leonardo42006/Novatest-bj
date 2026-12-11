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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application rules
- Keep each public page in its own TanStack route with unique French metadata; shared visual sections and data live in browser-safe modules to avoid duplicate layouts.
- Quote submissions use a shared Zod schema and a public POST server function that inserts into locked-down leads; no private lead reads are exposed to visitors.
- Keep uploaded media asset pointers as source archives; all fixed site visuals (brand marks, hero and portfolio) use optimized, self-contained data URI modules so their display has no storage URL dependency. Do not inline an expanding image collection.
- Global CSS defines the design system and interactive controls use the shared Button.

- Project cards and detail routes share attribution and results in site-data; client references must not be labelled as demonstrations, and personal/internal work must remain identified.
- Lead retention uses last_exchange_at and has_service in a private daily database job; keep the retention fields inaccessible to public submissions so visitors cannot bypass deletion.

- Keep motion in the shared PageMotion observer and global CSS; reveal new filter results and respect reduced-motion changes so content never stays hidden.

- Keep timed homepage promises in RotatingPromise with a visible pause/resume control, a stable sizing grid and reduced-motion support; this prevents layout jumps and unwanted automatic motion.
