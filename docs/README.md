# Documentation

This folder holds the user guides, the screenshots of the READMEs and everything needed to generate them
again. Nothing here is edited by hand except the guide texts and the template: screenshots
and PDFs are always produced by the scripts, so they can be updated at any time and look the same on any
computer.

```
docs/
├── guide/
│   ├── content/      Text of the guide, one file per language (en-US.ts is the reference)
│   ├── languages.ts  Languages with a guide, with the interface catalog and the font each one uses
│   ├── template.ts   Layout of the guide: sections, figures, keycaps and the shortcut table
│   ├── markup.ts     Inline markup of the texts
│   └── guide.css     Print styles
├── screenshots/      WebP screenshots for the READMEs, one folder per language (generated)
├── tools/            Playwright configuration and the steps that take the screenshots and print the PDF
└── .cache/           Lossless PNG screenshots for the PDF, one folder per language (generated, not committed)
```

Screenshots are taken at three times the screen resolution and printed without lossy compression, so the
text in them stays sharp when the PDF is zoomed in. The READMEs show smaller WebP copies of a few of them.

The guides are printed to `public/user-guide-<language>.pdf`, which the Help dialog opens in the language
of the interface.

## Generating

The first time, install the browser with `npx playwright install chromium`. Then:

```sh
npm run docs                        # screenshots and PDF of every language
npm run docs -- --project=es-ES          # only one language
npm run docs:guide                       # only reprint the PDFs, keeping the current screenshots
npm run docs:guide -- --project=zh-Hant  # only reprint one PDF
```

Every run builds the app (`npm run build`), serves the build and drives it in a new browser profile, with
a fixed window size and pixel density, the light theme (plus one dark screenshot), reduced motion and the
reference project. Languages whose script Noto Sans does not cover (Simplified and Traditional Chinese) use
a font installed from npm instead of a system font, both in the screenshots and in the PDF. `npm run docs:guide`
reuses the screenshots of `.cache/`, so it needs one full run on the same computer first.

Run it again after changing the interface, the reference design or the texts of the guide, and commit the
updated screenshots and PDFs.

## Editing the guide

The structure of the guide (which sections, in which order, which screenshot goes where) is in
`guide/template.ts` and is shared by every language. Texts are in `guide/content/<language>.ts`; their type
is derived from `en-US.ts`, so after adding or removing a text in English, TypeScript (`npm run typecheck`)
lists the languages that need the same change.

Texts may use this markup:

| Markup             | Result                                                                  |
| ------------------ | ----------------------------------------------------------------------- |
| `**Export**`       | Bold, for names of buttons and sections.                                |
| `` `[32]` ``       | Code: bus widths, signal names.                                         |
| `[[shift]]`        | A keycap with its icon. Ids are those of `src/components/keys/keys.ts`. |
| `{app:common.add}` | A text of the interface, so the guide names buttons exactly as the app. |
| `{{newSignal}}`    | A value of the `samples` section of the same file.                      |

The shortcut table and the names of keys and mouse actions come from the interface (`src/app/shortcuts.ts`
and the `keys` and `shortcuts` messages of each catalog), so the guide and the Help dialog always match.

Screenshots are taken by `tools/screenshots.ts`. To add one, capture it there with `save('name', …)`, then
place it in the template with `figure('name', alt, caption)`. Add its name to `README_SHOTS` if a README shows
it too.

## Adding a language

1. Add the language to the interface (see “Adding a language” in the main README).
2. Copy `guide/content/en-US.ts` to `guide/content/<code>.ts`, type it as `GuideContent` (as `es-ES.ts` does) and
   translate the texts. Keep the markup; the values of `samples` are typed into the app while taking the
   screenshots, so translate them too if they are names.
3. Register it in `guide/languages.ts`. If Noto Sans does not cover its script, add a `font` from
   [Fontsource](https://fontsource.org) as a development dependency, as Chinese does, with the system fonts of
   that script for the page footer.
4. Run `npm run docs -- --project=<code>` and check `public/user-guide-<code>.pdf`.

A language of the interface without a guide is a type error in `guide/languages.ts`, and
`src/i18n/locales.test.ts` checks that every language has its PDF.
