import { useState, type FormEvent } from 'react';
import { PlusIcon, TrashIcon } from '@/components/icons/uiIcons';
import { useTranslation } from 'react-i18next';
import { BitsInput, InspectorSection } from '@/components/inspector/InspectorPanel';
import { Button, IconButton } from '@/components/ui/Button';
import { TextInput } from '@/components/ui/Field';
import { parseBitWidth } from '@/domain/bits';
import {
	SIGNAL_NAME_MAX_LENGTH,
	validateSignalName,
	type ControlSignal,
	type SignalNameError,
} from '@/domain/controlSignals';
import { i18n } from '@/i18n';
import { useLabels } from '@/i18n/labels';
import { SUPPORTED_LANGUAGES } from '@/i18n/types';
import { useProjectStore } from '@/store/project/projectStore';

/** Every name a signal is known by, in every language, except the one being edited. */
function takenNames(signals: readonly ControlSignal[], exceptId?: string): string[] {
	return signals
		.filter((signal) => signal.id !== exceptId)
		.flatMap((signal) =>
			signal.builtIn
				? [
						signal.id,
						...SUPPORTED_LANGUAGES.map(
							(language) => i18n.getFixedT(language)(`signals.${signal.id}` as never) as string,
						),
					]
				: [signal.name ?? ''],
		);
}

function useErrorText() {
	const { t } = useTranslation();
	return (error: SignalNameError | 'bits' | null) =>
		error ? t(`inspector.signalErrors.${error}`, { max: SIGNAL_NAME_MAX_LENGTH }) : null;
}

function CustomSignalRow({ signal, signals }: { signal: ControlSignal; signals: readonly ControlSignal[] }) {
	const { t } = useTranslation();
	const errorText = useErrorText();
	const renameSignal = useProjectStore((state) => state.renameSignal);
	const resizeSignal = useProjectStore((state) => state.resizeSignal);
	const removeSignal = useProjectStore((state) => state.removeSignal);
	const [draft, setDraft] = useState<string | null>(null);
	const [error, setError] = useState<SignalNameError | null>(null);
	const name = signal.name ?? signal.id;

	const commit = () => {
		if (draft === null || draft.trim() === name) {
			setDraft(null);
			setError(null);
			return;
		}
		const validation = validateSignalName(draft, takenNames(signals, signal.id));
		setError(validation);
		if (!validation) {
			renameSignal(signal.id, draft);
			setDraft(null);
		}
	};

	return (
		<li className="data-list__item data-list__item--control">
			<TextInput
				aria-label={t('inspector.signalName')}
				aria-invalid={!!error}
				value={draft ?? name}
				maxLength={SIGNAL_NAME_MAX_LENGTH}
				onChange={(event) => setDraft(event.target.value)}
				onBlur={commit}
				onKeyDown={(event) => {
					if (event.key === 'Enter') commit();
					if (event.key === 'Escape') {
						setDraft(null);
						setError(null);
					}
				}}
			/>
			<span className="data-list__actions">
				<BitsInput
					value={signal.bits}
					label={t('inspector.width')}
					onCommit={(bits) => resizeSignal(signal.id, bits)}
				/>
				<IconButton
					label={t('inspector.removeSignal', { name })}
					size="sm"
					onClick={() => removeSignal(signal.id)}
				>
					<TrashIcon aria-hidden="true" />
				</IconButton>
			</span>
			{error && <span className="data-list__status field__message--error">{errorText(error)}</span>}
		</li>
	);
}

/** Lists the outputs of the control unit and lets the user define new ones. */
export function ControlSignalsEditor() {
	const { t, signal: signalName } = useLabels();
	const errorText = useErrorText();
	const signals = useProjectStore((state) => state.signals);
	const addCustomSignal = useProjectStore((state) => state.addCustomSignal);
	const [name, setName] = useState('');
	const [bits, setBits] = useState('1');
	const [error, setError] = useState<SignalNameError | 'bits' | null>(null);

	const onSubmit = (event: FormEvent) => {
		event.preventDefault();
		const nameError = validateSignalName(name, takenNames(signals));
		const width = parseBitWidth(bits);
		const nextError = nameError ?? (width === null ? 'bits' : null);
		setError(nextError);
		if (nextError || width === null) return;
		addCustomSignal(name, width);
		setName('');
		setBits('1');
	};

	return (
		<InspectorSection title={t('inspector.signals')} hint={t('inspector.signalsHint')}>
			<ul className="data-list">
				{signals.map((signal) =>
					signal.builtIn ? (
						<li key={signal.id} className="data-list__item data-list__item--control">
							<span className="data-list__name">{signalName(signal)}</span>
							<span className="data-list__meta">{t('common.bitCount', { count: signal.bits })}</span>
						</li>
					) : (
						<CustomSignalRow key={signal.id} signal={signal} signals={signals} />
					),
				)}
			</ul>
			<form className="signal-form" onSubmit={onSubmit} aria-label={t('inspector.addSignal')}>
				<TextInput
					aria-label={t('inspector.signalName')}
					placeholder={t('inspector.newSignal')}
					value={name}
					maxLength={SIGNAL_NAME_MAX_LENGTH}
					aria-invalid={error !== null && error !== 'bits'}
					onChange={(event) => setName(event.target.value)}
				/>
				<TextInput
					aria-label={t('inspector.width')}
					className="mono bits-input"
					inputMode="numeric"
					value={bits}
					aria-invalid={error === 'bits'}
					onChange={(event) => setBits(event.target.value)}
				/>
				<Button
					type="submit"
					variant="primary"
					icon={<PlusIcon aria-hidden="true" />}
					aria-label={t('inspector.addSignal')}
				>
					{t('common.add')}
				</Button>
				{error && (
					<p className="field__message field__message--error" role="alert">
						{errorText(error)}
					</p>
				)}
			</form>
		</InspectorSection>
	);
}
