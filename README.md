# AgoraMetrics — Parliamentary discourse observatory

This static site is designed for GitHub Pages. No backend, API key or running Colab session is required. The included data file contains **synthetic demonstration data**. Replace it before submitting as research results.

## Local preview

Open `index.html` in a browser, or run `python -m http.server 8000` from this directory and open `http://localhost:8000`. All dependencies, including Plotly, are local.

## Replace the demo data in Colab

1. Upload `export_data.py` to the Colab session (Files panel).
2. Mount Drive and run:

```python
from google.colab import drive, files
drive.mount('/content/drive')
```

```python
!python /content/export_data.py '/content/drive/MyDrive/Hackathon_results/20_agora_scientific_analysis/20261129T132355_928197Z' --output /content/agora.js
files.download('/content/agora.js')
```

3. Replace `data/agora.js` with the downloaded file. Do not rename it. The site switches to real-data mode automatically. The export verifies that the monthly speech counts reconcile with the scientific metadata. It does not publish raw texts, individual IDs, paths, or model hashes.
4. Confirm the banner says Real model outputs, total 1,308,290, and common period 2007-07 to 2018-12 for this run. Check country/institution comparison, the event filters (including missing coverage), and CSV download. The exporter depends on the exact notebook 20 table schema and has not been run on the actual Drive files in this environment.

## Publish

Create a public repository `agorametrics` (after verifying publication rights), upload the contents of this directory preserving `assets/` and `data/`, and select Settings → Pages → Deploy from a branch → main → / (root) → Save. The expected address is `https://YOUR-USERNAME.github.io/agorametrics/`. Test in a private browser window before submission.

Only `index.html`, `assets/`, `data/`, and `.nojekyll` are needed for deployment. The exporter and README are optional for reproducibility. The static website does not expose raw model files. Check corpus and model terms before releasing any derived data. The demo now includes illustrative weekly series and French chamber event data, generated separately from the monthly demo sample. They are never represented as research results. The real release uses the verified fixed phases and weekly output. Arbitrary daily windows, dates outside the exported event list, peak-segment emotion scores and soft topic-probability radars are not supplied by the current web data contract. Radars use hard topic shares, including Mix. The full 22-domain profile gallery and all chart families are restored.

## Data layout

`data/agora.js` sets `window.AGORA_DATA`. Monthly rows: `[YYYY-MM, source, topic index, n, eight emotion sums]`. Real event phase rows: `[event index, phase index, group, topic index (-1 for all), topic count, phase count, observed days, coverage OK, eight means]`. Weekly rows: `[event index, group, week, topic index, n, eight emotion sums]`. The data release includes observed institutional date ranges and selected statistical findings. All scores are model estimates, not human-validated personal emotions or causal effects.

## AgoraMetrics interface

The original charts and methodology are retained. Country profiles, a two-group comparison, CSV data downloads, chart tables, image exports and share links use the same data contract. Share links are public only after deployment. The logo is in assets/logo.svg. The site is English-only; full multilingual search, arbitrary daily windows, raw-text search, API and formal accessibility certification are not included.
