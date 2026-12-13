import { caES as caESMessages } from '../../src/i18n/locales/ca-ES';
import { deDE as deDEMessages } from '../../src/i18n/locales/de-DE';
import { elGR as elGRMessages } from '../../src/i18n/locales/el-GR';
import { itIT as itITMessages } from '../../src/i18n/locales/it-IT';
import { plPL as plPLMessages } from '../../src/i18n/locales/pl-PL';
import { ruRU as ruRUMessages } from '../../src/i18n/locales/ru-RU';
import { enUS as enUSMessages } from '../../src/i18n/locales/en-US';
import { esES as esESMessages } from '../../src/i18n/locales/es-ES';
import { frFR as frFRMessages } from '../../src/i18n/locales/fr-FR';
import { ptPT as ptPTMessages } from '../../src/i18n/locales/pt-PT';
import { zhHans as zhHansMessages } from '../../src/i18n/locales/zh-Hans';
import { zhHant as zhHantMessages } from '../../src/i18n/locales/zh-Hant';
import type { Language } from '../../src/i18n/types';
import { caES } from './content/ca-ES';
import { deDE } from './content/de-DE';
import { elGR } from './content/el-GR';
import { itIT } from './content/it-IT';
import { plPL } from './content/pl-PL';
import { ruRU } from './content/ru-RU';
import { enUS } from './content/en-US';
import { esES } from './content/es-ES';
import { frFR } from './content/fr-FR';
import { ptPT } from './content/pt-PT';
import type { GuideContent } from './content/types';
import { zhHans } from './content/zh-Hans';
import { zhHant } from './content/zh-Hant';
import type { Catalog } from './markup';

export interface GuideLanguage {
	content: GuideContent;
	/** Messages of the interface, used to name its buttons, keys and shortcuts exactly as it does. */
	messages: Catalog;
	/**
	 * A font for scripts that Noto Sans does not cover, loaded from node_modules both in the guide and
	 * in the screenshots, so they look the same on every computer. `system` lists installed fonts of
	 * the same script for the page footer, which cannot load fonts.
	 */
	font?: { stylesheet: string; family: string; system: string };
}

/** One user guide per interface language: TypeScript reports a language without one. */
export const GUIDES: Record<Language, GuideLanguage> = {
	'en-US': { content: enUS, messages: enUSMessages },
	'es-ES': { content: esES, messages: esESMessages },
	'ca-ES': { content: caES, messages: caESMessages },
	'de-DE': { content: deDE, messages: deDEMessages },
	'el-GR': { content: elGR, messages: elGRMessages },
	'it-IT': { content: itIT, messages: itITMessages },
	'pl-PL': { content: plPL, messages: plPLMessages },
	'ru-RU': { content: ruRU, messages: ruRUMessages },
	'fr-FR': { content: frFR, messages: frFRMessages },
	'pt-PT': { content: ptPT, messages: ptPTMessages },
	'zh-Hans': {
		content: zhHans,
		messages: zhHansMessages,
		font: {
			stylesheet: '@fontsource-variable/noto-sans-sc/index.css',
			family: 'Noto Sans SC Variable',
			system: "'Microsoft YaHei', 'PingFang SC', 'Noto Sans CJK SC'",
		},
	},
	'zh-Hant': {
		content: zhHant,
		messages: zhHantMessages,
		font: {
			stylesheet: '@fontsource-variable/noto-sans-tc/index.css',
			family: 'Noto Sans TC Variable',
			system: "'Microsoft JhengHei', 'PingFang TC', 'Noto Sans CJK TC'",
		},
	},
};

export const GUIDE_LANGUAGES = Object.keys(GUIDES) as Language[];
