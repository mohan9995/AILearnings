# AI Lab Academy — V2.1

An original, self-paced 24-week AI/ML curriculum and interactive static learning platform. No API key or server required. The Python editor supports live browser execution and export; full native frameworks can also use a local Python environment or Colab. Progress, notes, and code changes are stored locally in the browser and can be exported/imported through My notebook.

## V2.1: mastery-based learning

Every module has a flexible, activity-by-activity effort range, detailed explanations, a worked example, a scenario lab, guided and independent Python practice, a ten-question mastery quiz (8/10 to pass), and a concrete project with sample outcomes and a rubric. Existing browser progress is retained; new project work and independent code are saved separately. The estimates are not mandatory deadlines.

## Run or host
Open index.html in a browser or serve this directory with `python -m http.server 8000`. To host on your own subdomain, upload these files to a static host, configure that host's custom-domain feature, then add the host-provided DNS record at your DNS provider. HTTPS should be enabled. Do not expose private materials unintentionally. External video/documentation links remain with their respective owners.

## Editing
- course.js: original lesson data, examples, exercises and quizzes.
- mastery.js: V2.1 curriculum expansions, scenario cases, independent exercises, quizzes and project briefs.
- mastery-ui.js: effort plan, expanded learning panels, scenario interaction and project journal.
- labs.js: standalone interactive visual simulations.
- app.js: navigation, rendering, progress, notes, notebook exports.
- style.css: responsive styles.
- index.html: entry page.

Original site code and course text: MIT license. Third-party videos and linked material are excluded.

## Browser Python
The built-in runner uses real CPython via Pyodide (pinned version 314.0.8) in a separate Web Worker. The first run needs internet access to jsDelivr for the runtime; scientific packages are loaded on demand. Code and output stay on the learner's device by default. A stop button terminates running code; package caches reset when stopped. Network-capable Python code can make browser requests, so run only code you trust and do not put secrets into coursework. Full native PyTorch and real HTTP servers remain external practicals, with clearly labeled in-browser alternatives in weeks 14–16 and 23.

For public hosting, upload this static directory; no API key, backend, or learner account is required. Progress is stored per browser/device.

## GitHub Pages
Publish from the `main` branch and `/ (root)` folder under repository Settings → Pages. The `.nojekyll` file tells GitHub Pages to serve the static files directly.
