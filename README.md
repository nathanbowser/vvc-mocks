# Victor Valley Collective: website work

Design, charts and Squarespace code for victorvalleycollective.org.
Nothing here changes the live site.

## View the mockups

```bash
python3 -m http.server 8737
```

Then open http://localhost:8737/mockups/. The pages need internet access for Google Fonts and D3, which load from jsDelivr.

## Layout

- `mockups/`: the board-facing index page, the five round 1 design directions (01 to 05) and the two round 2 directions (06, 07). Each direction is one `index.html` plus one `style.css`.
- `mockups/shared/`: the "this is a mockup" strip, placeholder styling, and the script that draws charts and blocks signup forms.
- `charts/sewer-rate/chart.js`: the sewer rate chart. Every mockup uses this same chart, styled through CSS custom properties (`--chart-bar`, `--chart-ink` and others).
- `charts/lib/chart.css`: base chart styles.
- `data/sewer-rate.js`: chart data and sources. These are VVC's figures and have not yet been checked against city records.

## Ground rules

- Every chart links to its source document.
- No figure ships until it has been checked against the audits.
- Keep `reference/` (third-party artwork) out of anything published.
