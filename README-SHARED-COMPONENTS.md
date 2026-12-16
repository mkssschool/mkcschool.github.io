# MKCS Website — Shared Components Version

This version keeps the school's pages separate while moving the repeated navigation and footer into shared files.

## Folder structure

- `includes/navigation.html` — edit the navigation menu and top contact/motto strip once.
- `includes/footer.html` — edit the footer and quick links once.
- `assets/script.js` — loads both shared files, marks the current page, controls the mobile menu, and supports the gallery lightbox.
- `assets/style.css` — common website styling.
- `assets/leadership.css` — leadership page styling.
- `assets/images/` — school and leadership photographs.
- `assets/documents/` — organised folders for disclosure PDFs.

## How to update the menu

Edit `includes/navigation.html` once. All pages load the updated navigation automatically.

## How to update the footer

Edit `includes/footer.html` once. All pages load the updated footer automatically.

## How to add disclosure PDFs

Place each PDF in the appropriate folder under `assets/documents/`, then update the matching link in `disclosure.html`.

## Leadership photographs

Replace `assets/images/leadership/manager-photo-placeholder.svg` and `principal-photo-placeholder.svg` with approved photographs. Update the corresponding `src` paths in `leadership.html` if you use different filenames. The staff photo is in the same folder.

## Local preview

Because the shared files are loaded with `fetch()`, do not open the HTML pages by double-clicking them (the `file://` protocol blocks fetch in many browsers). For local testing, use Visual Studio Code with the Live Server extension, or publish to GitHub Pages.

## Publish on GitHub Pages

Upload the contents of this folder to the root of your repository, keeping the `includes` and `assets` folders in their positions. Commit the changes. GitHub Pages will publish the updated site from the configured branch and root folder.
