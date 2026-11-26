# CineScope AI image assets

This folder contains the local images used by the app. Keeping images here lets the site load them from the project instead of depending on external image URLs.

## Current assets

| File | Used for | Referenced in |
| --- | --- | --- |
| `cs logo.png` | Login screen and site header logo | `index.html` |
| `ramayan.jpg` | Ramayana: The Epic Journey poster | `app.js` (`poster`) |
| `ene 2.jpeg` | ENE 2 poster | `app.js` (`poster`) |
| `om.jpg` | OM - operation mole poster | `app.js` (`poster`) |
| `Varanasi_(2027_film)_poster.jpg` | Varanasi upcoming-movie poster | `app.js` (`image`) |
| `raaka.jpg` | Raaka upcoming-movie poster | `app.js` (`image`) |
| `spirit.jpg` | Spirit upcoming-movie poster | `app.js` (`image`) |
| `fauzi.jpg` | Fauzi upcoming-movie poster | `app.js` (`image`) |
| `cinema-sathyam.svg` | Sathyam Cinemas artwork | `app.js` (`image`) |
| `cinema-inox.svg` | Inox artwork | `app.js` (`image`) |
| `cinema-pvr.svg` | PVR Cinemas artwork | `app.js` (`image`) |

## Add or replace an image

1. Put the image file in this folder.
2. Keep the existing filename when replacing an image, or update the matching path in `app.js`. Movie poster paths use the `poster` or `image` property; cinema artwork uses `image`.
3. Use a project-relative path such as `assets/my-poster.jpg`. Do not use a machine-specific path such as `C:\...` or `file:///...`.
4. Preserve the filename's spelling, extension, spaces, and capitalization. Hosting platforms such as Vercel use case-sensitive paths.

The logo paths are in `index.html`. If you rename `cs logo.png`, update both logo references there.

## Troubleshooting

- Confirm the file exists inside `assets/` and its name exactly matches the path in the code.
- Check the browser console and Network panel for a failed image request.
- After replacing an image with the same filename, hard-refresh the page to clear the browser cache.

The site is static; include this entire folder when deploying so the local images are published with `index.html`, `style.css`, and `app.js`.
