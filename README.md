# matrix-desktop

Interactive Matrix-style desktop in the browser.

Live site: https://jshlo001.github.io/matrix-desktop/

## Run it on your computer

You need [Node.js](https://nodejs.org). Then, in this folder:

```
npm start
```

The first time, it asks to install a small web server called `serve`; answer yes. Open the address it prints.

## How it goes online

Every pull request is tested by GitHub. When one is merged into `main` and the tests pass, the site updates by itself. The steps are in `.github/workflows/deploy.yml`.
