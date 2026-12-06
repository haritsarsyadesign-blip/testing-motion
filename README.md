# Dynamic Talking Head — Apple Red Editorial Motion

A complete Remotion project for the supplied 33.5-second presenter clip. 1080×1920, 30 fps, 1006 frames, H.264/AAC. Original footage, selected supplied sound effects, generated ambient music, editable SVG scene design, phrase and estimated word timing included.

## GitHub Actions (no local Remotion install required)
1. Extract the ZIP. Create a new GitHub repository.
2. Upload the **contents** of this folder, including the hidden `.github` directory. Do not upload only the ZIP or nest the entire project inside another folder. The root must contain `package.json` and `.github/workflows/render.yml`.
3. Commit to `main` or `master`. The workflow runs automatically; alternatively open **Actions → Render Apple Red Editorial → Run workflow**.
4. After a successful run, open the run and download **Apple-Red-Editorial-MP4** under Artifacts.

## Local
Node 22 recommended. Run `npm install`, then `npm run studio` to preview or `npm run render` to export. Network access is needed for package installation, Chrome and Google Fonts. The Remotion project has not been executed locally because npm DNS resolution failed in the authoring environment.

## Editorial details
- Source video remains continuous; cutaways mute the video layer and use the uninterrupted original audio.
- Text is revealed at estimated word start times; exactly one main speech-text treatment per phrase. Supporting graphics are conceptual, not factual data. No external stock footage needed.
- Red #FF3B30, white, paper gray and dark gray. Plus Jakarta Sans via Remotion Google Fonts, Inter fallback.
- Audio mixer: VO 1.0, trimmed supplied SFX 0.35, original synthesized ambient bed 0.15. SFX start times in `src/design.mjs`.
- `analysis/word-timestamps.estimated.json` is editable, but `src/design.mjs` is the actual timeline source. Word timestamps are inferred from client-provided phrase ranges and detected silence; no speech-alignment model was available. Check and refine against the audio before publication if frame-accurate sync is essential.
- The separately delivered MP4, if present, is rendered from the same SVG timeline via a local alternative renderer, not from Remotion. The alternative renderer uses locally available Inter because Plus Jakarta Sans was unavailable offline.
