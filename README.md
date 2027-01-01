# Isaac Paulo

A static essay site with no package dependencies. Read essays/README.md for the publishing format.

## GitHub Pages

Use an empty repository. Put the extracted project contents at its root, including the hidden .github folder. Choose Settings → Pages → Build and deployment → Source → GitHub Actions. Push to main or run Publish essays from Actions. The completed deployment supplies the reader URL. The workflow updates GitHub Pages only. The private ChatGPT Site is a separate deployment.

GitHub Pages can expose the published material publicly. Choose the intended audience before enabling Pages. Only merge trusted changes because essays can run JavaScript in the reader's browser.

## Preview

With Node 22 or later, run `node build.mjs` and serve the generated site with `python3 -m http.server 8000 --directory dist`. Open http://localhost:8000/ and rebuild after edits. The dist directory is replaced on each build. Edit the sources, never dist.

## Layout

- essays/ contains your published work.
- samples/ provides the fallback collection while essays/ has no HTML files.
- template.html is a starting point for each new piece.
- public/ contains shared styles, reader scripts, fonts, and artwork. Add photos to public/images/.
- build.mjs creates the article pages, search index, About page and homepage.

The sample artwork comes from the supplied Pelagus founding vision document. Font licenses are in public/.
