import { describe, expect, it } from 'vitest';
import { resources } from '.';
import { matchLanguage, SUPPORTED_LANGUAGES } from './types';

type Catalog = { [key: string]: string | Catalog };

/** Flattens a catalog into `section.key` → message. */
function flatten(catalog: Catalog, prefix = ''): Map<string, string> {
	const entries = new Map<string, string>();
	for (const [key, value] of Object.entries(catalog)) {
		const path = prefix ? `${prefix}.${key}` : key;
		if (typeof value === 'string') entries.set(path, value);
		else for (const [nested, message] of flatten(value, path)) entries.set(nested, message);
	}
	return entries;
}

const variables = (message: string) => [...message.matchAll(/{{\s*(\w+)\s*}}/g)].map((m) => m[1]).sort();

const PLURAL_SUFFIX = /_(zero|one|two|few|many|other)$/;

/** Plural categories that whole numbers of the app (bits, problems: 0 to 1000) reach in a language. */
function reachableCategories(language: string): Set<string> {
	const rules = new Intl.PluralRules(language);
	return new Set(Array.from({ length: 1001 }, (_, n) => rules.select(n)));
}

/**
 * Keys a catalog must have: those of English, plus every plural form its language reaches for each
 * message that English declines (`bitCount_one`, `bitCount_other` → `bitCount_few`… in Polish).
 */
function expectedKeys(language: string): string[] {
	const keys = new Set(source.keys());
	const categories = reachableCategories(language);
	for (const key of source.keys()) {
		if (!key.endsWith('_other')) continue;
		const base = key.replace(PLURAL_SUFFIX, '');
		for (const category of categories) keys.add(`${base}_${category}`);
	}
	return [...keys].sort();
}

const { 'en-US': english, ...translations } = resources;
const source = flatten(english.translation as unknown as Catalog);
const catalogs = Object.entries(translations).map(([language, { translation }]) => [language, translation] as const);

describe.each(catalogs)('%s translation', (language, catalog) => {
	const translated = flatten(catalog as unknown as Catalog);

	it('has the keys of the English catalog and the plural forms of its language', () => {
		expect([...translated.keys()].sort()).toEqual(expectedKeys(language));
	});

	it('uses the same interpolation variables', () => {
		for (const [key, message] of translated) {
			// Extra plural forms use the variables of the English `_other` form.
			const english = source.get(key) ?? source.get(key.replace(PLURAL_SUFFIX, '_other'));
			expect(variables(message), key).toEqual(variables(english ?? ''));
		}
	});

	it('has no empty messages', () => {
		for (const [key, message] of translated) expect(message.trim(), key).not.toBe('');
	});
});

describe('matchLanguage', () => {
	it.each([
		['es', 'es-ES'],
		['es-MX', 'es-ES'],
		['en', 'en-US'],
		['en-GB', 'en-US'],
		['fr-CA', 'fr-FR'],
		['pt-BR', 'pt-PT'],
		['pt_PT', 'pt-PT'],
		['zh', 'zh-Hans'],
		['zh-CN', 'zh-Hans'],
		['zh-SG', 'zh-Hans'],
		['zh-TW', 'zh-Hant'],
		['zh-HK', 'zh-Hant'],
		['zh-Hant-TW', 'zh-Hant'],
		['ZH-HANS', 'zh-Hans'],
		['de', 'de-DE'],
		['de-AT', 'de-DE'],
		['it-CH', 'it-IT'],
		['el', 'el-GR'],
		['ca-ES-valencia', 'ca-ES'],
		['pl', 'pl-PL'],
		['ru-RU', 'ru-RU'],
	])('matches %s to %s', (tag, language) => {
		expect(matchLanguage(tag)).toBe(language);
	});

	it('leaves other languages to the fallback', () => {
		expect(matchLanguage('ja-JP')).toBeUndefined();
		expect(matchLanguage('')).toBeUndefined();
	});
});

describe('user guides', () => {
	it('exist for every language of the interface', () => {
		// The Help dialog opens public/user-guide-<language>.pdf; `npm run docs` generates them.
		const guides = Object.keys(import.meta.glob('../../public/user-guide-*.pdf', { query: '?url' }));
		const expected = SUPPORTED_LANGUAGES.map((language) => `../../public/user-guide-${language}.pdf`);
		expect(guides.sort()).toEqual(expected.sort());
	});
});
