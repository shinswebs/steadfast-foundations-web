# Replace hero image

Use the uploaded photo (`20240823_120959.jpg` — freshly poured garage slab inside a framed structure) as the hero image on the home page, replacing the current `curran-stone-gable.jpg` asset.

## Steps
1. Upload the user's image via the Lovable Assets CLI from `/mnt/user-uploads/20240823_120959.jpg`, writing the pointer to `src/assets/hero-garage-slab.jpg.asset.json`.
2. Update `src/routes/index.tsx`:
   - Replace the `heroAsset` import (line 5) to point at the new `.asset.json`.
   - Update the hero `<img alt="...">` text to accurately describe the new image (freshly finished concrete garage slab).
3. Delete the now-unused old asset pointer `src/assets/curran-stone-gable.jpg.asset.json` (and its CDN file via `delete_asset`) only if no other route references it — I'll grep first and skip deletion if it's used elsewhere.

No layout, styling, or copy changes beyond the alt text.
