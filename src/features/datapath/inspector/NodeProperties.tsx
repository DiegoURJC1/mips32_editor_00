import { useState } from 'react';
import { FlipIcon, MinusIcon, PlusIcon, RotateRightIcon } from '@/components/icons/uiIcons';
import { useTranslation } from 'react-i18next';
import { BitsInput, InspectorSection } from '@/components/inspector/InspectorPanel';
import { Button, IconButton } from '@/components/ui/Button';
import { Field, Switch, TextInput } from '@/components/ui/Field';
import { fitsInBits, selectBitsFor } from '@/domain/bits';
import { useProjectStore } from '@/store/project/projectStore';
import { BLOCKS } from '../model/blocks';
import {
	MUX_MAX_INPUTS,
	MUX_MIN_INPUTS,
	type BlockNode,
	type ConstantNode,
	type DatapathNode,
	type GateNode,
	type MuxNode,
	type RotatableNode,
} from '../model/types';
import { ControlSignalsEditor } from './ControlSignalsEditor';

/** Buttons that turn a multiplexer, gate or constant and, for gates, mirror it. */
function OrientationButtons({ node }: { node: RotatableNode }) {
	const { t } = useTranslation();
	const rotate = useProjectStore((state) => state.rotateNode);
	const flip = useProjectStore((state) => state.toggleGateOrientation);
	return (
		<div className="inspector__actions">
			<Button icon={<RotateRightIcon aria-hidden="true" />} onClick={() => rotate(node.id)}>
				{t('inspector.rotate')}
			</Button>
			{node.type === 'gate' && (
				<Button icon={<FlipIcon aria-hidden="true" />} onClick={() => flip(node.id)}>
					{t('inspector.flip')}
				</Button>
			)}
		</div>
	);
}

function MuxProperties({ node }: { node: MuxNode }) {
	const { t } = useTranslation();
	const setMuxInputCount = useProjectStore((state) => state.setMuxInputCount);
	const { inputCount } = node.data;
	return (
		<InspectorSection
			title={t('inspector.properties')}
			hint={t('inspector.selectBits', { count: selectBitsFor(inputCount) })}
		>
			<div className="field field--inline">
				<span className="field__label">{t('inspector.inputCount')}</span>
				<div className="stepper">
					<IconButton
						label={t('inspector.removeInput')}
						variant="secondary"
						size="sm"
						disabled={inputCount <= MUX_MIN_INPUTS}
						onClick={() => setMuxInputCount(node.id, inputCount - 1)}
					>
						<MinusIcon aria-hidden="true" />
					</IconButton>
					<output className="stepper__value" aria-live="polite">
						{inputCount}
					</output>
					<IconButton
						label={t('inspector.addInput')}
						variant="secondary"
						size="sm"
						disabled={inputCount >= MUX_MAX_INPUTS}
						onClick={() => setMuxInputCount(node.id, inputCount + 1)}
					>
						<PlusIcon aria-hidden="true" />
					</IconButton>
				</div>
			</div>
			<OrientationButtons node={node} />
		</InspectorSection>
	);
}

function ConstantProperties({ node }: { node: ConstantNode }) {
	const { t } = useTranslation();
	const updateConstant = useProjectStore((state) => state.updateConstant);
	const [draft, setDraft] = useState<string | null>(null);
	const { value, bits } = node.data;
	return (
		<InspectorSection title={t('inspector.properties')}>
			<Field
				label={t('inspector.value')}
				inline
				error={fitsInBits(value, bits) ? null : t('inspector.valueOutOfRange', { count: bits })}
			>
				{({ id, describedBy, invalid }) => (
					<TextInput
						id={id}
						className="mono bits-input"
						inputMode="numeric"
						aria-describedby={describedBy}
						aria-invalid={invalid}
						value={draft ?? String(value)}
						onChange={(event) => {
							setDraft(event.target.value);
							if (/^-?\d+$/.test(event.target.value.trim()))
								updateConstant(node.id, { value: Number(event.target.value) });
						}}
						onBlur={() => setDraft(null)}
					/>
				)}
			</Field>
			<Field label={t('inspector.width')} inline>
				{({ id }) => (
					<BitsInput
						id={id}
						value={bits}
						label={t('inspector.width')}
						onCommit={(next) => updateConstant(node.id, { bits: next })}
					/>
				)}
			</Field>
			<OrientationButtons node={node} />
		</InspectorSection>
	);
}

function GateProperties({ node }: { node: GateNode }) {
	const { t } = useTranslation();
	return (
		<InspectorSection title={t('inspector.properties')}>
			<OrientationButtons node={node} />
		</InspectorSection>
	);
}

function WriteEnableProperty({ node }: { node: BlockNode }) {
	const { t } = useTranslation();
	const setWriteEnable = useProjectStore((state) => state.setWriteEnable);
	return (
		<InspectorSection title={t('inspector.properties')}>
			<Switch
				label={t('inspector.writeEnable')}
				hint={t('inspector.writeEnableHint')}
				checked={!!node.data.writeEnable}
				onChange={(checked) => setWriteEnable(node.id, checked)}
			/>
		</InspectorSection>
	);
}

/** Editors specific to each kind of component (Strategy per node type). */
export function NodeProperties({ node }: { node: DatapathNode }) {
	switch (node.type) {
		case 'mux':
			return <MuxProperties node={node} />;
		case 'constant':
			return <ConstantProperties node={node} />;
		case 'gate':
			return <GateProperties node={node} />;
		case 'controlUnit':
			return <ControlSignalsEditor />;
		case 'block':
			return BLOCKS[node.data.block].supportsWriteEnable ? <WriteEnableProperty node={node} /> : null;
		default:
			return null;
	}
}
