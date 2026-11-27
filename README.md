# Mithuna Gollapalli - Portfolio

A one-page portfolio built with plain HTML, CSS and JavaScript. There is no build step.

Live site: https://mithuna196.github.io/Mithuna-Portfolio/

## What is in the repo

- `index.html` is the whole site.
- `assets/css/style.css` holds the styles and `assets/js/main.js` holds the behaviour.
- `assets/fonts/` has the three fonts, so the site loads without any outside font service.
- `images/` has the profile photo and logo. `images/gallery/` is for event photos and certificates.

## Update the site

Edit the files, then run these three commands from inside the repo folder:

```
git add .
git commit -m "Describe what you changed"
git push origin master
```

GitHub Pages updates the live site about a minute after each push. If the page looks unchanged, refresh with Ctrl+Shift+R.

## Add photos and certificates

1. Put the image files in `images/gallery/`.
2. Open `assets/js/gallery.js` and list them. Use `about` for photos in the About section and `certs` for your best certificates (6 to 8 works well).
3. Each gallery stays hidden until it has at least one image.

Example:

```js
window.PORTFOLIO_IMAGES = {
  about: [{ src: 'images/gallery/event1.jpg', alt: 'Speaking at the IEEE congress' }],
  certs: [{ src: 'images/gallery/ieee-congress.jpg', title: 'Student Section Congress 2025', org: 'IEEE Hyderabad Section' }]
};
```

## Links on the site

The email, LinkedIn, GitHub and TryHackMe links are in `index.html`. Search for `href=` to find and change them.

## Notes

- The old multi-page site (about, contact, projects and similar pages) and the `videos` folder were removed when this version went live.
- Keep image files small, under about 300 KB each, so the page loads quickly.
