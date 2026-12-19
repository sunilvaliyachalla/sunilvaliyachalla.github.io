# sunilvaliyachalla.github.io

Personal portfolio of Sunil, a Senior Full-Stack and AI Engineer: over 10 years of production web applications, including 8 years of Angular, Laravel and Yii2, 2 years of production Python, FastAPI and React, 3 years of AWS EC2 and 1 year of Kubernetes with CI/CD, and ten independent AI and full-stack builds.

Live site: https://sunilvaliyachalla.github.io

Plain HTML pages (no build step), served by GitHub Pages from the `main` branch.

The project cards, Toolkit, More on GitHub, demo clips and aipg features are drawn by the pages' own scripts, and a copy of that markup is also saved in the HTML so readers that don't run JavaScript (link previews, résumé screeners, some crawlers) still see them. After changing the lists in `index.html` or `assets/clips.js`, refresh the saved copy:

```
npm install jsdom
node tools/prerender.js .
```

The project repositories are private, so the cards offer a code walkthrough on request instead of a GitHub link. If you make a repository public, link it from its card and from the Earlier GitHub experiments list (the third value in `M` marks a public repo).
