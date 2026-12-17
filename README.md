# Hamza Jamil — cinematic portfolio

My personal portfolio: a dark, film-like site in five scenes, built from scratch with plain HTML, CSS and JavaScript. No framework, no build step, about 150 KB of images and fonts.

1. **The opening** — the HAMZA wordmark rises behind me with a worn-print texture, labels wire themselves in, embers drift and the layers follow the cursor.
2. **The stack** — twelve tool cards appear together as one event, then orbit a glowing core while a light ribbon paints the room. Scrolling turns the orbit.
3. **The journey** — a clock whose hand follows the cursor across my career, 2015 to 2026. Each year lights up its role and results. On phones, tap the years.
4. **Selected work** — six projects on a curved 3D arc. Hover lifts a screen; click opens the full story.
5. **The finale** — key numbers, contact links and availability.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Any static host works. On GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

## Notes

- Respects `prefers-reduced-motion`: everything shows in its settled state.
- Animations pause when their section is off screen.
- Fonts: Anton, Inter and JetBrains Mono, self-hosted under the SIL Open Font License (via Fontsource).
- Client projects are described, not published: their source code stays private.
