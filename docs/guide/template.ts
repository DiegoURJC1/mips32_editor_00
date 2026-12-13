import { readFileSync } from 'node:fs';
import { SHORTCUTS, type Shortcut } from '../../src/app/shortcuts';
import { KEYS, keyDefinition, type KeyIcon, type KeyId } from '../../src/components/keys/keys';
import { languageInfo, type Language } from '../../src/i18n/types';
import type { GuideLanguage } from './languages';
import { createMarkup, escapeHtml, lookup } from './markup';

/*
 * Layout of the user guide, the same in every language: sections, figures and their places. The
 * texts come from `content/<language>.ts`. Paths are relative to the page, which is served as
 * `docs/guide/<language>.html` (see `docs/tools/print.ts`). Figures are the lossless, high
 * resolution screenshots of `docs/.cache/<language>/`, which `npm run docs` takes.
 */

const ROOT = new URL('../../', import.meta.url);

/** An icon file of the app, inlined so its parts keep the colors of `icons.css`. */
function inlineIcon(path: string, className: string): string {
	return (
		readFileSync(new URL(path, ROOT), 'utf8')
			.trim()
			.replace('<svg ', `<svg class="icon ${className}" aria-hidden="true" `)
			// Thicker lines than on screen, for print.
			.replace('stroke-width="1.5"', 'stroke-width="2"')
	);
}

const keyIcon = (icon: KeyIcon) => inlineIcon(`src/assets/icons/keys/${icon}.svg`, 'keycap__icon');

const isKeyId = (key: string): key is KeyId => key === 'mod' || key in KEYS;

export function renderGuide(language: Language, { content: c, messages, font }: GuideLanguage): string {
	const info = languageInfo(language);

	/** Keycaps as in the app (`src/components/keys/Keycap.tsx`), with Ctrl for `mod`. */
	const keycap = (key: string) => {
		if (!isKeyId(key)) throw new Error(`Unknown key "[[${key}]]"`);
		const { icon, label, text, mouse } = keyDefinition(key, false);
		const name = label ? lookup(messages, label) : text;
		return `<kbd class="keycap${mouse ? ' keycap--mouse' : ''}">${icon ? keyIcon(icon) : ''}${
			name ? `<span>${escapeHtml(name)}</span>` : ''
		}</kbd>`;
	};
	const combos = ({ combos: list, join = 'or' }: Shortcut) =>
		`<span class="key-combos">${list
			.map((combo, index) => {
				const separator =
					index === 0
						? ''
						: join === 'then'
							? `<span class="key-combos__join">${escapeHtml(lookup(messages, 'keys.then'))}</span>`
							: index < list.length - 1
								? '<span class="key-combos__join key-combos__join--comma">,</span>'
								: `<span class="key-combos__join">${escapeHtml(lookup(messages, 'keys.or'))}</span>`;
				const keys = combo.map(keycap).join('<span class="key-combos__plus">+</span>');
				return `${separator}<span class="key-combos__combo">${keys}</span>`;
			})
			.join('')}</span>`;

	const md = createMarkup({ keycap, messages, values: c.samples });
	const p = (text: string) => `<p>${md(text)}</p>`;
	const list = (tag: 'ul' | 'ol', items: readonly string[], className?: string) =>
		`<${tag}${className ? ` class="${className}"` : ''}>${items.map((item) => `<li>${md(item)}</li>`).join('')}</${tag}>`;
	const h3 = (text: string) => `<h3>${md(text)}</h3>`;
	const note = (text: string, control = false) =>
		`<div class="note${control ? ' note--control' : ''}">${p(text)}</div>`;
	const shot = (name: string) => `../.cache/${language}/${name}.png`;
	const figure = (name: string, alt: string, caption?: string) =>
		`<figure><img src="${shot(name)}" alt="${escapeHtml(alt)}" />${
			caption ? `<figcaption>${md(caption)}</figcaption>` : ''
		}</figure>`;
	/** Text beside a narrow figure; `wide` and `tall` change the width of the figure column. */
	const aside = (body: string, figureHtml: string, variant?: 'wide' | 'tall') =>
		`<div class="aside${variant ? ` aside--${variant}` : ''}"><div>${body}</div>${figureHtml}</div>`;

	let number = 0;
	/** A numbered section; `page` starts it on a new page and `keep` keeps it on one page. */
	const section = (title: string, body: string, layout?: 'page' | 'keep') =>
		`<section${layout ? ` class="${layout}"` : ''}><h2 data-number="${++number}">${md(title)}</h2>${body}</section>`;

	const d = c.datapath;
	const sections = [
		section(
			c.purpose.title,
			p(c.purpose.intro) +
				p(c.purpose.views) +
				list('ul', c.purpose.viewList) +
				p(c.purpose.consistency) +
				note(c.purpose.note) +
				h3(c.purpose.exerciseTitle) +
				p(c.purpose.exerciseIntro) +
				list('ol', c.purpose.exerciseSteps),
		),
		section(
			c.interface.title,
			p(c.interface.intro) +
				figure('interface-map', c.interface.figureAlt) +
				list('ol', c.interface.legend, 'legend') +
				p(c.interface.folding) +
				p(c.interface.panels),
			'page',
		),
		section(
			d.title,
			p(d.intro) +
				aside(
					h3(d.add.title) + p(d.add.intro) + list('ul', d.add.items) + p(d.add.after),
					figure('palette', d.add.figureAlt, d.add.caption),
				) +
				h3(d.select.title) +
				list('ul', d.select.items) +
				h3(d.wires.title) +
				p(d.wires.text) +
				p(d.wires.hover) +
				aside(
					h3(d.bends.title) + p(d.bends.intro) + list('ul', d.bends.items) + p(d.bends.after),
					figure('wire-bends', d.bends.figureAlt, d.bends.caption),
					'wide',
				) +
				aside(
					h3(d.widths.title) + p(d.widths.text) + p(d.widths.errors),
					figure('width-error', d.widths.figureAlt, d.widths.caption),
					'wide',
				) +
				h3(d.parts.title) +
				list('ul', d.parts.items) +
				aside(
					h3(d.muxes.title) + p(d.muxes.text) + note(d.muxes.note, true) + p(d.muxes.after),
					figure('mux-inspector', d.muxes.figureAlt, d.muxes.caption),
				) +
				aside(
					h3(d.signals.title) + p(d.signals.text) + p(d.signals.after),
					figure('control-signals', d.signals.figureAlt, d.signals.caption),
					'tall',
				),
			'page',
		),
		section(
			c.states.title,
			p(c.states.intro) +
				figure('state-diagram-canvas', c.states.figureAlt, c.states.caption) +
				aside(
					h3(c.states.edit.title) +
						list('ul', c.states.edit.items) +
						h3(c.states.outputs.title) +
						p(c.states.outputs.text),
					figure('state-inspector', c.states.inspectorAlt, c.states.inspectorCaption),
				),
			'page',
		),
		section(
			c.tools.title,
			p(c.tools.intro) +
				aside(
					h3(c.tools.canvas.title) + list('ul', c.tools.canvas.items),
					figure('canvas-settings', c.tools.canvas.figureAlt, c.tools.canvas.caption),
				) +
				h3(c.tools.view.title) +
				list('ul', c.tools.view.items) +
				aside(
					h3(c.tools.check.title) + p(c.tools.check.text),
					figure('problems', c.tools.check.figureAlt, c.tools.check.caption),
				) +
				p(c.tools.check.highlight) +
				figure('state-highlight', c.tools.check.highlightAlt, c.tools.check.highlightCaption) +
				h3(c.tools.align.title) +
				p(c.tools.align.text),
			'page',
		),
		section(
			c.table.title,
			p(c.table.intro) +
				figure('truth-table-detail', c.table.figureAlt, c.table.caption) +
				list('ul', c.table.items),
		),
		section(
			c.history.title,
			p(c.history.intro) +
				list('ul', c.history.keys) +
				p(c.history.scope) +
				note(c.history.note) +
				p(c.history.fields),
		),
		section(c.saving.title, list('ul', c.saving.items) + p(c.saving.image)),
		section(c.settings.title, list('ul', c.settings.items, 'keep')),
		section(
			c.shortcuts.title,
			`<table class="shortcuts"><thead><tr><th>${md(c.shortcuts.keysHeader)}</th><th>${md(
				c.shortcuts.actionHeader,
			)}</th></tr></thead><tbody>${SHORTCUTS.map(
				(shortcut) =>
					`<tr><td>${combos(shortcut)}</td><td>${escapeHtml(lookup(messages, shortcut.description))}</td></tr>`,
			).join('')}</tbody></table>` + `<p class="shortcuts__mac">${md(c.shortcuts.mac)}</p>`,
			'keep',
		),
	];

	const fontLink = font ? `<link rel="stylesheet" href="../../node_modules/${font.stylesheet}" />` : '';
	const fontFamily = font
		? `<style>html { font-family: 'Noto Sans Guide', '${font.family}', 'Segoe UI', sans-serif; }</style>`
		: '';
	const machineNotice = info.machineTranslated
		? `<p class="cover__machine">${inlineIcon('src/assets/icons/ui/machine-translation.svg', 'cover__machine-icon')}<span>${md(
				c.cover.machineTranslation,
			)}</span></p>`
		: '';

	return `<!doctype html>
<html lang="${info.htmlLang}">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(c.meta.title)}</title>
<meta name="author" content="Diego Gil Luengo" />
<link rel="stylesheet" href="../../src/styles/tokens.css" />
<link rel="stylesheet" href="../../src/components/icons/icons.css" />
<link rel="stylesheet" href="../../src/components/keys/keys.css" />
${fontLink}
<link rel="stylesheet" href="guide.css" />
${fontFamily}
</head>
<body>
<header class="cover">
<img class="cover__logo" src="../../src/assets/logo.svg" alt="" />
<h1 class="cover__title">Multiedit32</h1>
<p class="cover__kind">${md(c.meta.kind)}</p>
<p class="cover__goal">${md(c.cover.goal)}</p>
${machineNotice}
<figure class="cover__figure"><img src="${shot('datapath')}" alt="${escapeHtml(c.cover.figureAlt)}" /></figure>
<p class="cover__credits">${md(c.cover.credits)}</p>
</header>
<main>
${sections.join('\n')}
</main>
</body>
</html>
`;
}
