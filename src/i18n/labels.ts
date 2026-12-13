import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import type { ControlSignal } from '@/domain/controlSignals';
import { isBuiltInSignalId } from '@/domain/controlSignals';
import type { Label } from '@/domain/ports';
import type { MessageKey } from './types';

type LooseTFunction = (key: string, options?: Record<string, unknown>) => string;

/**
 * Translates a key known only at runtime. i18next types every key together with its
 * interpolation values, which cannot be expressed for a union of keys, so the key is
 * type checked here and the call itself is untyped.
 */
export function translate(t: TFunction, key: MessageKey, values?: Record<string, string | number>): string {
	return (t as unknown as LooseTFunction)(key, values);
}

/** Resolves a `Label` to text in the current language. */
export function labelText(t: TFunction, label: Label | undefined): string {
	if (!label) return '';
	if ('text' in label) return label.text;
	return translate(t, label.key, label.values);
}

/** Display name of a control signal: translated for built-in signals, as typed for custom ones. */
export function signalName(t: TFunction, signal: Pick<ControlSignal, 'id' | 'name'>): string {
	return isBuiltInSignalId(signal.id) ? translate(t, `signals.${signal.id}`) : (signal.name ?? signal.id);
}

/** Hook returning label helpers bound to the current language. */
export function useLabels() {
	const { t } = useTranslation();
	const label = useCallback((value: Label | undefined) => labelText(t, value), [t]);
	const signal = useCallback((value: Pick<ControlSignal, 'id' | 'name'>) => signalName(t, value), [t]);
	const message = useCallback(
		(key: MessageKey, values?: Record<string, string | number>) => translate(t, key, values),
		[t],
	);
	return { t, label, signal, message };
}
