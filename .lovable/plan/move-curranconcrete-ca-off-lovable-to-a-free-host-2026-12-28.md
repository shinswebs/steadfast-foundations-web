# Move curranconcrete.ca off Lovable to a free host

## Outcome

The site runs from your own GitHub repository on a free host, curranconcrete.ca and curranconcrete.com point there, and nothing on the site depends on Lovable any more. The site looks and reads exactly the same.

## What stays paid no matter what

- The yearly registration of curranconcrete.ca and curranconcrete.com at your registrar.
- Airtable, if you ever go past its free tier.

Hosting and GitHub themselves can be free for a site this size.

## What I found in the site today

Four things only work while the site is hosted on Lovable, so they have to be replaced before the move:

1. The photos and footer logo (8 files) are served from Lovable's file storage, not from the project itself.
2. The quote form reaches Airtable through Lovable's connection, using a key only Lovable holds.
3. The "we received your request" email to the customer is sent by Lovable's email service on notify.curranconcrete.com.
4. The link-preview image (shown when the site is shared) is stored on Lovable's upload storage.

The Lovable Cloud database is only used by that email service. It holds no customer leads; those are in Airtable.

## Steps

### Part 1 - I prepare the site (after you approve)

1. Copy the 8 photos, the logo and the link-preview image into the project itself and point the pages at those copies.
2. Change the quote form to talk to Airtable directly with your own Airtable token, instead of going through Lovable.
3. Remove the customer confirmation email and the Lovable email plumbing behind it. Your Airtable notifications to you keep working as they do now. (Alternative below if you want to keep the customer email.)
4. Remove the leftover Lovable-only pieces that the site no longer uses (the unused sign-in and database wiring).
5. Run a full production build and submit a test quote in the preview to confirm it lands in Airtable.

### Part 2 - You do, with my step-by-step instructions

6. Connect GitHub: Project settings -> Git -> connect GitHub. Lovable creates a new private repository in your GitHub account containing the site.
7. Create a free Cloudflare account and create a project from that GitHub repository (build command `npm run build`, Node 22).
8. In Airtable, create a personal access token with permission to add records to base app9QgUtU9370rDeG, and paste it into the Cloudflare project's settings as `AIRTABLE_TOKEN`.
9. Open the temporary address Cloudflare gives you and submit a test quote. Confirm the row appears in Airtable.

### Part 3 - Switch the domain

10. Add curranconcrete.ca and www to the Cloudflare project, then update the DNS records at Web Hosting Canada to the values Cloudflare shows. Set curranconcrete.com to redirect to curranconcrete.ca.
11. Remove both domains from Lovable (Project settings -> Domains) once the new host shows them as active.
12. Check the live site: pages load, photos show, the quote form saves, the sitemap and Google Maps link work.

### Part 4 - Close out Lovable

13. Remove the notify.curranconcrete.com email DNS records, since nothing sends from it any more.
14. Remove Lovable Cloud from the project (this permanently deletes the email log data, which is all it holds).
15. Downgrade or cancel your Lovable plan in your account settings.

Do Part 4 only after the new site has run cleanly for a few days.

## Things to know before approving

- After the move, changes to the site are made in GitHub (by you, a developer, or another tool). You can keep this Lovable project on the free plan and still edit here, with changes flowing to GitHub and the new host automatically.
- You become responsible for the host: if the site goes down or a deploy fails, Lovable cannot see or fix it.
- Lovable's built-in visitor statistics and SEO review stop covering the live site.
- Expect a short window (minutes to a few hours) during the DNS switch where some visitors see the old site and some the new one.
- I have not checked Cloudflare's current free-plan limits; confirm them on Cloudflare's pricing page when you sign up.

## Optional ideas

- Keep the customer confirmation email by using a free-tier email service (for example Resend) with your own account and key. This adds one account, one key and new DNS records for your sending domain.
- Send the confirmation from Airtable's own automations instead, so no email code lives in the site at all.

## Technical details

- Assets: download the 9 `.asset.json` targets (`/__l5e/assets-v1/...`) and the `og:image` (currently on `storage.googleapis.com/gpt-engineer-file-uploads/...`) into `src/assets/` and `public/`; replace the `.asset.json` imports in `src/routes/index.tsx` with normal image imports and update `og:image` in `src/routes/__root.tsx` to an absolute `https://curranconcrete.ca/...` URL.
- Quote form: in `src/lib/quote-submit.functions.ts`, replace `https://connector-gateway.lovable.dev/airtable` + `LOVABLE_API_KEY`/`X-Connection-Api-Key` with `https://api.airtable.com/v0/{base}/{table}` and `Authorization: Bearer ${process.env.AIRTABLE_TOKEN}`. Delete the `email_send_log` insert and `enqueue_email` RPC block.
- Delete `src/routes/lovable/email/**`, `src/routes/email/unsubscribe.ts`, `src/lib/email-templates/**`, and the unused `src/integrations/supabase/**` wiring (after confirming nothing else imports it, including `src/start.ts`). Remove `@lovable.dev/email-js`, `@lovable.dev/webhooks-js`, `@supabase/supabase-js`, `@react-email/*`, `react-email` if no longer imported.
- Build: the project already builds through Nitro with Cloudflare as the default target (`vite.config.ts` via `@lovable.dev/vite-tanstack-config`). Verify `npm run build` succeeds from a clean clone outside the sandbox setup; if the Lovable config package causes trouble off-platform, replace it with an explicit `tanstackStart` + `nitro` + `tailwindcss` Vite config.
- The site needs a host that runs server code (server-rendered pages, the quote server function, the `sitemap.xml` route); static-only hosting such as GitHub Pages will not work.
- Environment on the new host: `AIRTABLE_TOKEN` only. No Lovable or database variables remain.
- Keep the existing quote-form validation (name, email, phone, description) unchanged.
