# RetroTube

A monochrome, pixel-inspired redesign for YouTube, packaged as a Chromium Manifest V3 extension.

## Features

- Monochrome dark theme with pixel/terminal-inspired typography
- Redesigned YouTube masthead, search, sidebar, chips, video cards, watch page, and comments
- Toolbar popup to enable or disable the theme
- Supports YouTube's client-side navigation
- No external libraries, remote scripts, analytics, or network requests

## Install locally

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome or your Chromium-based browser.
3. Enable **Developer mode**.
4. Select **Load unpacked** and choose this repository folder.
5. Open or refresh YouTube.

## Development

The extension uses plain JavaScript and CSS. After changing files, use **Reload** on the extension card at `chrome://extensions`, then refresh YouTube.

## Project layout

```
manifest.json
src/
  content/
    content.js
    styles/
      base.css
      layout.css
      videos.css
      player.css
      pages.css
  popup/
    popup.html
    popup.css
    popup.js
```

## Privacy

RetroTube runs on `https://www.youtube.com/*` and uses local extension storage to remember the enabled/disabled setting. It bundles the open-source Silkscreen pixel font locally under the SIL Open Font License (see `src/content/styles/fonts/OFL.txt`), so the typography does not depend on an external font service. It does not read, collect, or transmit browsing data.

## License

MIT
