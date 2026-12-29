# Matrix Desktop

A pretend computer desktop in the browser, styled like The Matrix. It is also a project for learning Claude Code, so keep changes small and explain them in plain language.

Design doc: https://claude.ai/artifact/Fr2wTmvL4vih2cCZegDKv2 (file list, colours, behaviour, build steps)

## Commands

- `npm start` serves the site on your computer
- `npm test` runs the tests in `tests/`

## Rules

- HTML, CSS and JavaScript only. No framework and no build step.
- Use the colour variables at the top of `css/style.css`.
- Write links as `js/main.js`, not `/js/main.js`: the site is hosted in a subfolder.
- Add terminal output with `textContent`, never `innerHTML`.
- One build step per pull request, and each leaves the site working.
