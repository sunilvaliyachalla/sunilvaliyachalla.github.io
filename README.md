# sunilvaliyachalla.github.io

Personal portfolio of Sunil, a full-stack developer building AI applications in Python and FastAPI.

Live site: https://sunilvaliyachalla.github.io

Plain HTML pages (no build step), served by GitHub Pages from the `main` branch.

The project cards, Toolkit, More on GitHub, demo clips and aipg features are drawn by the pages' own scripts, and a copy of that markup is also saved in the HTML so readers that don't run JavaScript (link previews, résumé screeners, some crawlers) still see them. After changing the lists in `index.html` or `assets/clips.js`, refresh the saved copy:

```
npm install jsdom
node tools/prerender.js .
```
