# Rolewise — Resume Match Analyzer

Rolewise is a privacy-first resume and job description comparison tool. Paste both texts to see an estimated keyword overlap, shared signals, and role language you may want to review.

## Features

- Runs entirely in your browser. Text is not uploaded, stored, or sent to a service.
- Shows a simple keyword match estimate, shared signals, and terms to review.
- Includes a generic sample so you can explore the interface without using personal information.
- Responsive layout, keyboard-friendly form controls, and no build step or dependencies.

## Run it

Open `index.html` in a modern browser. To preview it with a local web server, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy on GitHub Pages

1. Create a GitHub repository and add these files at its root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.

## How the estimate works

The analyzer looks for a small built-in set of common skills and tools, then compares distinctive words from the job description with the resume text. It weights listed skills more heavily than general keywords. The percentage is a rough content overlap estimate; it is not an ATS score, a measure of candidate quality, or a hiring recommendation. Matching depends on the built-in keyword list and wording, so related experience can be missed.

## Privacy

All comparison happens in the page using JavaScript. The project has no backend, analytics, external requests, cookies, or persistent storage.

## License

MIT. See [LICENSE](LICENSE).
