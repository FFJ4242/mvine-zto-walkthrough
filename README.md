# Mvine — BT ZTO Commercialisation Walkthrough

Interactive five-stage walkthrough of the BT Zero-Touch Onboarding flow (Stage 0 Radio → ZTA Attestation → ZTC Secure Comms → ZTB Bootstrap → ZTD Ongoing MoT), built as a static HTML/CSS/JS bundle for board-level review.

## Run locally

```bash
python3 -m http.server 8765
```

Then open <http://localhost:8765/>.

## Files

- `index.html` — single-page walkthrough
- `styles.css` — design tokens and layout
- `app.js` — animation timelines
- `robots.txt` — search-engine exclusion (sensitive commercial content)
