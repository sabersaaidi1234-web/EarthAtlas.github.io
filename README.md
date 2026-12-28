# Earth Atlas

An accessible, interactive photo gallery featuring six NASA Earth Observatory views.

## Open the project

Extract the ZIP, then open `index.html` in a browser. Keep the `css`, `js`, and `images` folders beside it. No installation or internet connection is needed for the gallery.

Hover over a photograph or use Tab to focus it. The featured image, description, and location update. Moving the pointer away or leaving keyboard focus restores the original view when no other photograph is active. On touch screens, tap a photograph to focus it.

## Project files

- `index.html` contains the gallery, alternative descriptions, and image credits.
- `css/gallery.css` contains the responsive layout and visible focus styles.
- `js/gallery.js` implements `upDate`, `unDo`, and the page-load handler. A for loop adds `tabindex="0"` to each figure and registers mouse and focus events.
- `images/` contains the six bundled photographs.
- `VALIDATION.md` records the checks performed.

The interaction pattern adapts the University of Michigan course's [JS Gallery Homework starter](https://codepen.io/ColleenEMc/pen/wKYxZa). Individual image sources are linked in the page's Image credits section.

## Publish and share

1. Create a GitHub repository and upload the contents of this folder so `index.html` is at the repository root.
2. In the repository, open Settings → Pages. Under Build and deployment, choose Deploy from a branch, select your branch and `/(root)`, then save.
3. Once deployment finishes, open the Pages URL shown in Settings → Pages. Share that URL with your course.

See [GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Peer review

Open a classmate's submitted gallery and check the following.

1. Confirm that at least six images have useful alternative descriptions.
2. Test hover and mouse leave, then Tab and Shift+Tab through the figures. Check that the preview updates and resets.
3. Run the W3C, WAVE, and axe validators on the submitted site.
4. Give specific feedback on any issues you actually find, including the affected element and a suggested fix. If no issues appear, report the checks that passed.
