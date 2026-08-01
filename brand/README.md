# KYM Global Insights — Brand Assets

Logo files for use across web, social, print, and documents.

## Which file do I use?

| Where | Use this |
|---|---|
| Social profile picture (LinkedIn, X, Facebook) | `png/kymgl-icon-navy-512.png` |
| Favicon / browser tab | `png/kymgl-icon-navy-32.png` (and `-16`) |
| App icon / high-res needs | `png/kymgl-icon-navy-1024.png` |
| Email signature, letterhead, white slides | `png/kymgl-lockup-dark-on-light.png` |
| Dark slides, dark website sections | `png/kymgl-lockup-light-on-dark.png` |
| General purpose full logo | `png/kymgl-lockup-icon-badge.png` |
| Print, signage, any resizing | the `svg/` files — infinitely scalable |

**Rule of thumb:** use SVG whenever the platform accepts it. Use PNG everywhere else.

## Files

### `svg/` — vector, scales to any size without quality loss
- `kymgl-icon-navy.svg` — the mark in its navy rounded-square badge
- `kymgl-icon-transparent-light.svg` — mark only, for **dark** backgrounds
- `kymgl-icon-transparent-dark.svg` — mark only, for **light** backgrounds

These contain pure geometry (no text), so they render identically everywhere with no font needed.

### `png/` — raster, fixed sizes
- `kymgl-icon-navy-{1024,512,256,128,64,48,32,16}.png` — badge version
- `kymgl-icon-on-dark-{1024,512,256}.png` — transparent, for dark backgrounds
- `kymgl-icon-on-light-{1024,512,256}.png` — transparent, for light backgrounds
- `kymgl-lockup-dark-on-light.png` — full logo + tagline, navy text
- `kymgl-lockup-light-on-dark.png` — full logo + tagline, white text
- `kymgl-lockup-icon-badge.png` — full logo with the badged icon

All PNGs have transparent backgrounds, so they sit cleanly on any colour.

## Colours

| Name | Hex | Used for |
|---|---|---|
| Navy 900 | `#0a1626` | Wordmark text |
| Navy 800 | `#0f2039` | Icon badge background |
| Navy 400 | `#4d739e` | Tagline text (on light) |
| Teal 400 | `#3fbdb2` | Left node |
| Teal 300 | `#71d7ce` | Right node |
| Teal 500 | `#219e95` | Left node (on light backgrounds) |

## Typography

The wordmark is set in **Sora Bold (700)**; the tagline in **Sora SemiBold (600)**, uppercase with wide letter-spacing.

Sora is free and open-source — download from [Google Fonts](https://fonts.google.com/specimen/Sora) if you need to set matching text in decks or documents.

Body text on the website uses **Inter**, also free from Google Fonts.

## Usage notes

- **Don't stretch it.** Always scale proportionally.
- **Give it breathing room.** Leave clear space around the logo roughly equal to the height of the icon.
- **Don't recolour it.** Use the provided variants rather than editing colours.
- **Don't put the badge version on a dark background.** Use the transparent-light variant instead, or the light-on-dark lockup.
- **Minimum size:** don't render the icon below 16px, or the full lockup below about 120px wide, or the tagline stops being legible.

## Need another format?

The SVGs are the master files — any designer can export EPS, PDF, or an `.ico` from them. If you need a specific size or format that isn't here, it can be generated from the SVG.
