import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { caES } from './locales/ca-ES';
import { deDE } from './locales/de-DE';
import { elGR } from './locales/el-GR';
import { enUS } from './locales/en-US';
import { esES } from './locales/es-ES';
import { frFR } from './locales/fr-FR';
import { itIT } from './locales/it-IT';
import { plPL } from './locales/pl-PL';
import { ptPT } from './locales/pt-PT';
import { ruRU } from './locales/ru-RU';
import { zhHans } from './locales/zh-Hans';
import { zhHant } from './locales/zh-Hant';
import { DEFAULT_LANGUAGE, languageInfo, matchLanguage, SUPPORTED_LANGUAGES, type Language } from './types';

export const LANGUAGE_STORAGE_KEY = 'mips32-editor:language';

export const resources = {
	'en-US': { translation: enUS },
	'es-ES': { translation: esES },
	'ca-ES': { translation: caES },
	'de-DE': { translation: deDE },
	'el-GR': { translation: elGR },
	'fr-FR': { translation: frFR },
	'it-IT': { translation: itIT },
	'pl-PL': { translation: plPL },
	'pt-PT': { translation: ptPT },
	'ru-RU': { translation: ruRU },
	'zh-Hans': { translation: zhHans },
	'zh-Hant': { translation: zhHant },
} as const satisfies Record<Language, { translation: unknown }>;

/**
 * Initializes i18next. The language is taken from a previous choice stored in the browser,
 * then from the browser preferences, falling back to American English. Both are matched to the
 * closest language of the interface (see `matchLanguage`).
 */
export function initI18n(options: { language?: Language } = {}) {
	if (!i18n.isInitialized) {
		void i18n
			.use(LanguageDetector)
			.use(initReactI18next)
			.init({
				resources,
				lng: options.language,
				fallbackLng: DEFAULT_LANGUAGE,
				supportedLngs: SUPPORTED_LANGUAGES,
				load: 'currentOnly',
				interpolation: { escapeValue: false },
				detection: {
					order: ['localStorage', 'navigator'],
					lookupLocalStorage: LANGUAGE_STORAGE_KEY,
					caches: ['localStorage'],
					convertDetectedLanguage: (tag) => matchLanguage(tag) ?? tag,
				},
				initAsync: false,
			});
		const syncDocumentLanguage = () => {
			document.documentElement.lang = languageInfo(currentLanguage()).htmlLang;
		};
		syncDocumentLanguage();
		i18n.on('languageChanged', syncDocumentLanguage);
	} else if (options.language) {
		void i18n.changeLanguage(options.language);
	}
	return i18n;
}

export function currentLanguage(): Language {
	const language = i18n.resolvedLanguage ?? i18n.language;
	return (SUPPORTED_LANGUAGES as readonly string[]).includes(language) ? (language as Language) : DEFAULT_LANGUAGE;
}

export { i18n };
