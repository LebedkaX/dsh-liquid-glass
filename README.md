<div align="center">
  <img src="assets/banner.png" alt="Liquid Glass — two calm glass palettes for DeepSeek Harness" width="100%">
</div>

# Liquid Glass

A visual theme bundle for the DeepSeek Harness web interface. It gives the
workspace a calm, liquid-glass finish and lets you switch between two
hand-tuned palettes at any time.

## Two palettes, one switch

| Palette | Look |
| --- | --- |
| **Ice** | Cool blue glass with an aurora-inspired glow — the original Liquid Glass look. |
| **Warm Charcoal** | Warm charcoal surfaces with a soft terracotta accent and less blue light. |

Open **Settings → Liquid Glass** and pick a card. The choice is saved to
`$DSH_HOME/liquid-glass.json` (and mirrored to local storage for an instant
first paint), so it applies to every chat and survives restarts and port
changes.

## Screenshots

![Warm Charcoal — a clean start screen](assets/screenshots/warm-charcoal.webp)

![Ice — the message composer and command menu](assets/screenshots/ice.webp)

![The palette chooser under Settings → Liquid Glass](assets/screenshots/palettes.webp)

## Features

- Aurora-inspired ambient backdrop with separate light and dark colour schemes.
- Two palettes to choose from: **Ice** (blue glass) and **Warm Charcoal**
  (warm neutral surfaces with a terracotta accent).
- Floating, frosted sidebar and conversation canvas with soft rims and shadows.
- Glass message composer, user bubbles, task panel, session panel, menus, and
  cards.
- Accent gradient for primary actions and selected rows, plus matching hover and
  focus states.
- Refreshed brand lockup: gradient mark and wordmark, and a glass HARNESS capsule.
- Matching glass pills in the status row below the composer, including Token Saver.
- The plugin manager, settings surfaces, and dialogs inherit the same glass
  material.
- Settings copy follows the DSH interface language: English, Russian, and
  Simplified Chinese.
- Visual-only and self-contained: styles, tokens, and DOM markers belong to the
  plugin and are removed when it unloads.

## Install

Install directly from GitHub with the DSH plugin manager:

```sh
dsh plugin add github:LebedkaX/dsh-liquid-glass
```

Or open **Plugins → Add plugin**, choose this repository's directory, and keep
**Liquid Glass** enabled. It is submitted to the community
[dsh plugin catalog](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)
under **Themes**.

After installing, open **Settings → Liquid Glass**, choose **Ice** or
**Warm Charcoal**, and close the dialog. To return to the standard interface,
disable the bundle under **Plugins**. The palette preference lives in
`$DSH_HOME/liquid-glass.json`; delete that file to reset it.

## Compatibility

Built and tested on DeepSeek Harness `0.4.0-rc.1` (`^0.4.0-rc.1`), and still
accepts the previous `^0.3.0-rc.2` line. The theme targets the host DOM and
uses host theme tokens where possible. Because it styles host UI internals, a
future DSH release may need small selector updates.

There are no runtime dependencies and no build step is needed to use the
plugin: the built client bundle is committed.

## Development

The client script is generated from `theme.css` and `scripts/build.mjs`; edit
those sources rather than `client.js`.

```sh
node scripts/build.mjs   # rebuild client.js
node --check index.js
node --check client.js
```

Layout:

| Path | Purpose |
| --- | --- |
| `index.js` | Host half: stores the selected palette and serves `/liquid-glass/api/variant`. |
| `client.js` | Generated browser bundle: styles, variant switcher, settings section. |
| `theme.css` | Theme source and palette variables. |
| `scripts/build.mjs` | Builds `client.js` from `theme.css`. |
| `locale/` | English, Russian, and Chinese plugin metadata. |
| `assets/` | Banner, storefront icon, screenshots, and the HTML sources used to render the artwork. |
| `screenshots.json` | Screenshot list used by storefronts. |

## License

[MIT](LICENSE) © LebedkaX
