<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Hosting

- The site is published as static files on GitHub Pages by `.github/workflows/deploy.yml` (uploads `.output/public`). Why: the owner wants free hosting with no server.
- Every page must be listed in `tanstackStart.pages` in `vite.config.ts` so it is prerendered; do not add server routes or server functions, and keep files like `sitemap.xml` as static files in `public/`. Why: GitHub Pages cannot run server code.
- Link to assets through imports or `import.meta.env.BASE_URL`, never a hard-coded `/path`; the folder comes from `BASE_PATH`, which the workflow sets. Why: a github.io address serves the site from `/repository-name/`, the custom domain from `/`.
