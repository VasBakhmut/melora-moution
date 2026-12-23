# MELORA

A personal project by [VasDev](https://www.vasdev.au/). A scroll-driven Medovik story built with HTML, CSS, JavaScript and WebGL.

## Local preview

Run `node build.mjs` from the repository root, then serve the output with `python -m http.server 8080 --bind 127.0.0.1 --directory dist`. Open http://127.0.0.1:8080/ in a browser.

## Vercel

Push the main branch to GitHub and import the repository in Vercel. Use the repository root and leave the build settings at their defaults. `vercel.json` runs `node build.mjs` and publishes `dist`. No npm packages or API keys are required.

Edit `index.html` and the files in `assets` for future updates. The build uses the Vercel production hostname for the social preview image when available. Video production files and local exports stay outside the deployment.

The order dialogue prepares an enquiry for copying or sharing. It does not submit orders or take payments.
