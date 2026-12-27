# Mamata Poudel's portfolio

A personal portfolio on white, with burgundy and olive green areas and small stickers. It uses plain HTML and CSS with a few lines of JavaScript, and there is nothing to install or build. The laptop and stickers are SVG code inside `index.html`, so the code on its screen can be edited as text.

## View it

Open `index.html` in a browser.

## Files

| File | Contents |
| --- | --- |
| `index.html` | All the text and links, and the drawings |
| `style.css` | Colours, type, layout, and motion |
| `script.js` | Fades each part up on scroll |
| `favicon.svg` | Browser tab icon |

## Change the links

Each outside link in `index.html` has a `LINK:` comment above it. To change one, edit the address after `href=`. Outside links open in a new tab because they have `target="_blank"`.

## Change the design

The colours are at the top of `style.css`. To add a project, copy one of the `<article>` blocks in `index.html`.

The fonts, Bricolage Grotesque, Instrument Sans, and Newsreader, load from Google Fonts. Without a connection, the site uses system fonts instead.

## Accessibility

- Every link can be reached by keyboard and shows an outline when focused. A skip link jumps past the menu.
- When a visitor's device is set to reduce motion, the fades and smooth scrolling are turned off.
- If JavaScript does not load, all the content is still visible.
