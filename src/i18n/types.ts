import type { enUS } from './locales/en-US';

/**
 * Plural forms that some languages need besides those of English (`_one`, `_other`), such as the
 * `_few` and `_many` of Polish and Russian. locales.test.ts checks that each catalog has exactly
 * the forms its language uses.
 */
type ExtraPluralForms = { [key: `${string}_${'zero' | 'two' | 'few' | 'many'}`]: string };

type DeepStrings<T> = { [K in keyof T]: T[K] extends string ? string : DeepStrings<T[K]> & ExtraPluralForms };

type Leaves<T, Prefix extends string = ''> = {
	[K in keyof T & string]: T[K] extends string ? `${Prefix}${K}` : Leaves<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

/** Shape every translation must follow. */
export type Messages = DeepStrings<typeof enUS>;

/** Dot-separated path of any message, e.g. `nodes.memory`. */
export type MessageKey = Leaves<typeof enUS>;

export interface LanguageInfo {
	/** Name of the language in that language. */
	name: string;
	/** Value of the `lang` attribute, which picks fonts and hyphenation rules. */
	htmlLang: string;
	/** Translated automatically; the language menu marks it. */
	machineTranslated?: boolean;
}

/**
 * Languages of the interface, each one a regional variant (BCP 47 tag): its spelling, words and
 * plural rules are those of that region. Adding one also needs a catalog in `locales` (see README).
 */
export const LANGUAGES = {
	'en-US': { name: 'English (US)', htmlLang: 'en-US' },
	'es-ES': { name: 'Español (España)', htmlLang: 'es-ES' },
	'ca-ES': { name: 'Català (Espanya)', htmlLang: 'ca-ES', machineTranslated: true },
	'de-DE': { name: 'Deutsch (Deutschland)', htmlLang: 'de-DE', machineTranslated: true },
	'el-GR': { name: 'Ελληνικά (Ελλάδα)', htmlLang: 'el-GR', machineTranslated: true },
	'fr-FR': { name: 'Français (France)', htmlLang: 'fr-FR', machineTranslated: true },
	'it-IT': { name: 'Italiano (Italia)', htmlLang: 'it-IT', machineTranslated: true },
	'pl-PL': { name: 'Polski (Polska)', htmlLang: 'pl-PL', machineTranslated: true },
	'pt-PT': { name: 'Português (Portugal)', htmlLang: 'pt-PT', machineTranslated: true },
	'ru-RU': { name: 'Русский (Россия)', htmlLang: 'ru-RU', machineTranslated: true },
	'zh-Hans': { name: '中文（简体）', htmlLang: 'zh-Hans', machineTranslated: true },
	'zh-Hant': { name: '中文（繁體）', htmlLang: 'zh-Hant', machineTranslated: true },
} as const satisfies Record<string, LanguageInfo>;

export type Language = keyof typeof LANGUAGES;
export const SUPPORTED_LANGUAGES = Object.keys(LANGUAGES) as Language[];
export const DEFAULT_LANGUAGE: Language = 'en-US';

/** Chinese written in Traditional characters: Taiwan, Hong Kong and Macau. */
const TRADITIONAL_CHINESE = ['hant', 'tw', 'hk', 'mo'];

/**
 * The language of the interface closest to a language tag of the browser or of an older version
 * of the app, which stored only the language (`en`, `es`, `zh`): another variant of the same
 * language takes its regional variant here (`es-MX` → `es-ES`, `pt-BR` → `pt-PT`), and Chinese
 * follows its script (`zh-TW` → `zh-Hant`, `zh-CN` or `zh` → `zh-Hans`).
 */
export function matchLanguage(tag: string | undefined | null): Language | undefined {
	if (!tag) return undefined;
	const parts = tag.replace(/_/g, '-').toLowerCase().split('-');
	const exact = SUPPORTED_LANGUAGES.find((language) => language.toLowerCase() === parts.join('-'));
	if (exact) return exact;
	if (parts[0] === 'zh') return parts.some((part) => TRADITIONAL_CHINESE.includes(part)) ? 'zh-Hant' : 'zh-Hans';
	return SUPPORTED_LANGUAGES.find((language) => language.split('-')[0]!.toLowerCase() === parts[0]);
}

export const languageInfo = (language: Language): LanguageInfo => LANGUAGES[language];
