# 2AM OS

Live at [2am-os.vercel.app](https://2am-os.vercel.app). Every push to `main` updates it.

My corner of the web, built to work like macOS. My projects, resume and favourite songs each open in their own window. It has draggable windows, a magnifying dock, a genie effect, a working terminal, a small web browser and a Trash that refuses to delete anything. Built with React, Motion, Sass and Vite.

Inspired by [ankurdotio/mac-os](https://github.com/ankurdotio/mac-os/).

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production site in `dist/`, and `npm run lint` checks the code.

## Change the content

1. Edit `src/config/profile.js`. The name, links, skills, education, projects and playlist are all there, and every window, menu and terminal command reads from it. The Notes and Photos apps read `src/config/notes.js`, `src/config/places.js` and `src/config/photos.js`. Songs come from the Spotify playlist itself: `npm run build` copies the current list into `src/config/playlist.json`.
2. The resumes load from [Basit-Portfolio](https://github.com/Basit0012/Basit-Portfolio/tree/main/public/cv). Push a new CV there under the same file name and it shows up here within about five minutes. The PDFs in `public/` are spares for when GitHub can't be reached.
3. The files on the desktop are in `src/config/files.js`, and the Trash's jokes are in `src/config/roasts.js`. The browser's start page is in `src/config/sites.js`. When my portfolio goes online, its address goes there too, in `portfolioSite`. The hand the cursor turns into is in `src/config/cursor.js`.
4. To change the wallpaper, replace `public/catalina-wallpaper.avif`, or change the file name in `src/components/desktop/desktop.scss` and `index.html`.

## Put it online

`.github/workflows/publish.yml` publishes to GitHub Pages, which is free for public repos. In the repo, set Settings > Pages > Source to GitHub Actions, then run "Publish" from the Actions tab.

## Add an app

Create a component in `src/apps/<name>/` and add an entry to `src/config/apps.js`. The dock, menus and terminal pick it up.

## Learn how it works

[docs/SRS.md](docs/SRS.md) has the requirements, the animation specification and the architecture.
