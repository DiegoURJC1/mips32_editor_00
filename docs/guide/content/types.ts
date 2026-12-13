import type { enUS } from './en-US';

type DeepStrings<T> = { [K in keyof T]: T[K] extends string ? string : DeepStrings<T[K]> };

/** Shape of every guide: the keys of the English one, with lists of the same length. */
export type GuideContent = DeepStrings<typeof enUS>;
