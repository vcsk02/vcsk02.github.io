# Vineeth Kandukuri · Applied AI & Software Engineering

A build-free portfolio for the GitHub Pages user site at **vcsk02.github.io**. It uses HTML, CSS, and JavaScript with local assets. Project summaries, filters, case studies, experience, and contact links are all in the same page.

## Preview locally

From the folder containing `index.html`, run:

```sh
python -m http.server 8000
```

Open <http://localhost:8000>. The site also opens directly from `index.html`.

## Publish on GitHub Pages

1. Under the `vcsk02` account, create a public repository named `vcsk02.github.io`.
2. Commit the contents of this folder to its `main` branch. Put `index.html`, `styles.css`, `site.js`, the `assets` directory, and the empty `.nojekyll` file at the repository root. The ZIP itself should stay outside the repository.
3. Open **Settings → Pages**. Choose **Deploy from a branch**, select **main** and **/(root)**, then save.
4. Check <https://vcsk02.github.io/> after GitHub Pages finishes its deployment.

## Update the content

- Edit `index.html` for project descriptions, links, case studies, experience, and contact details. Project filters match the space-delimited `data-categories` values on each card. A case study link's `data-case` names its template.
- Edit `styles.css` for visual styles and layout. Keep project links pointed at the public repositories or their experiment reports so they remain usable with JavaScript disabled.
- The project covers and hero image are illustrations. The portrait comes from the original public portfolio. Font licenses are in `assets/`.
