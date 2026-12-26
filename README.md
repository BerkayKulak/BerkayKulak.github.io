# Berkay Kulak

[English](https://berkaykulak.github.io/) · [Türkçe](https://berkaykulak.github.io/tr.html) · [Résumé (PDF)](https://berkaykulak.github.io/Berkay-Kulak-Resume.pdf)

My résumé as a Senior Software Engineer working with .NET, enterprise integrations and AI. Read about the [CORTEX pricing workflow](https://berkaykulak.github.io/#ai), browse my [technical writing](https://berkaykulak.github.io/#writing), or explore my [certificates and awards](https://berkaykulak.github.io/#certifications).

## Run locally

Serve the repository root with any static file server. For example, run the following command with Python 3 and open [the local preview](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## How the site works

- `index.html` and `tr.html` contain the English and Turkish versions. All career and project content is available in HTML.
- `style.css` handles responsive layouts and printing. `site.js` manages keyboard navigation, project selection, language switching, the timeline and archive filters.
- The archive contains 111 public Medium stories and 43 LinkedIn entries as of December 2026. Article titles link to the original publications. Search runs locally in the browser.
- `assets/` contains the SVG artwork and local Inter and Manrope font files with their licenses.
- GitHub Pages serves the root of the `main` branch. There is no build step.
