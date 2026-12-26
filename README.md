# Basit's Desktop

The projects and resume of [Md Abdul Basit](https://basit0012.github.io/), on a desktop that works like macOS: draggable windows, a magnifying dock, a genie effect and a working terminal. Built with React, Motion, Sass and Vite.

Inspired by [ankurdotio/mac-os](https://github.com/ankurdotio/mac-os/).

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production site in `dist/`, and `npm run lint` checks the code.

## Change the content

1. Edit `src/config/profile.js`. The name, links, skills, education, projects and playlist are all there, and every window, menu and terminal command reads from it.
2. Replace `public/resume-software.pdf` and `public/resume-games.pdf`.
3. To change the wallpaper, replace `public/andromeda-wallpaper.avif`, or change the file name in `src/components/desktop/desktop.scss` and `index.html`.

## Put it online

`.github/workflows/publish.yml` publishes to GitHub Pages, which is free for public repos. In the repo, set Settings > Pages > Source to GitHub Actions, then run "Publish" from the Actions tab.

## Add an app

Create a component in `src/apps/<name>/` and add an entry to `src/config/apps.js`. The dock, menus and terminal pick it up.

## Learn how it works

[docs/SRS.md](docs/SRS.md) has the requirements, the animation specification and the architecture.
