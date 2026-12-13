import { useState } from 'react';
import { ChevronRightIcon, OkIcon, WarningIcon } from '@/components/icons/uiIcons';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Select } from '@/components/ui/Select';
import { useFocus } from '@/flow/useFocus';
import { useLabels } from '@/i18n/labels';
import { useProjectStore } from '@/store/project/projectStore';
import { useUiStore } from '@/store/uiStore';
import type { Problem } from './problems';

/** Summary of the problems of a diagram, with a button that visits them one after another. */
export function ProblemSummary({ problems }: { problems: readonly Problem[] }) {
	const { t } = useLabels();
	if (problems.length === 0) {
		return (
			<span className="problem-badge problem-badge--ok" title={t('sidebar.noProblems')}>
				<OkIcon />
			</span>
		);
	}
	return (
		<span
			className="problem-badge problem-badge--warning"
			title={t('sidebar.problemCount', { count: problems.length })}
		>
			<WarningIcon />
			{problems.length}
		</span>
	);
}

function ProblemList({ problems }: { problems: readonly Problem[] }) {
	const { t } = useLabels();
	const { selectAndFocus } = useFocus();
	const [next, setNext] = useState(0);
	if (problems.length === 0) {
		return (
			<p className="problems__none">
				<OkIcon />
				{t('sidebar.noProblems')}
			</p>
		);
	}
	const visit = (index: number) => {
		const problem = problems[index % problems.length]!;
		selectAndFocus(problem.nodeIds);
		setNext((index + 1) % problems.length);
	};
	return (
		<div className="problems">
			<p className="problems__count">
				<WarningIcon />
				{t('sidebar.problemCount', { count: problems.length })}
			</p>
			<ul className="problems__list">
				{problems.map((problem, index) => (
					<li key={problem.id}>
						<button type="button" className="problems__item" onClick={() => visit(index)}>
							{problem.message}
						</button>
					</li>
				))}
			</ul>
			<Button size="sm" icon={<ChevronRightIcon />} onClick={() => visit(next)}>
				{t('sidebar.nextProblem')}
			</Button>
		</div>
	);
}

/** Highlights on the datapath what one state of the control unit does. */
function StateHighlight() {
	const { t } = useLabels();
	const states = useProjectStore((state) => state.stateNodes);
	const highlighted = useUiStore((state) => state.highlightedState);
	const setHighlighted = useUiStore((state) => state.setHighlightedState);
	const indices = states.map((state) => state.data.index).sort((a, b) => a - b);
	const NONE = -1;
	return (
		<Field label={t('sidebar.highlight')} hint={t('sidebar.highlightHint')}>
			{({ id, describedBy }) => (
				<Select<number>
					id={id}
					aria-describedby={describedBy}
					value={highlighted !== null && indices.includes(highlighted) ? highlighted : NONE}
					onChange={(value) => setHighlighted(value === NONE ? null : value)}
					options={[
						{ value: NONE, label: t('sidebar.highlightNone') },
						...indices.map((index) => ({ value: index, label: t('nodes.state', { index }) })),
					]}
				/>
			)}
		</Field>
	);
}

export function DatapathChecks({ problems }: { problems: readonly Problem[] }) {
	return (
		<>
			<ProblemList problems={problems} />
			<StateHighlight />
		</>
	);
}

export function StateChecks({ problems }: { problems: readonly Problem[] }) {
	return <ProblemList problems={problems} />;
}
