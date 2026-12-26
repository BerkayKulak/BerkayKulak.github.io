# Berkay Kulak

[English](https://berkaykulak.github.io/) · [Türkçe](https://berkaykulak.github.io/tr.html) · [Résumé (PDF)](https://berkaykulak.github.io/Berkay-Kulak-Resume.pdf)

My professional background in .NET engineering, full-stack development and cloud infrastructure. The site includes a career timeline, selected projects, technical articles and links to public code.

## Run locally

Serve the repository root with any static file server. For example, run the following command with Python 3 and open [the local preview](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## How the site works

- `index.html` and `tr.html` contain the English and Turkish versions. All career and project content is available in HTML.
- `style.css` handles responsive layouts and printing. `site.js` manages keyboard navigation, project selection, language switching and the timeline.
- `assets/` contains the SVG artwork and local Inter and Manrope font files with their licenses.
- GitHub Pages serves the root of the `main` branch. There is no build step.
