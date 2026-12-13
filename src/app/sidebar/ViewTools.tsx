import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import { useReactFlow, useStore } from '@xyflow/react';
import { FitSelectionIcon, SearchIcon } from '@/components/icons/uiIcons';
import { Button } from '@/components/ui/Button';
import type { Diagram } from '@/flow/diagram';
import { useFocus } from '@/flow/useFocus';
import { useLabels } from '@/i18n/labels';
import { useShallow } from 'zustand/react/shallow';
import { selectProjectData, useProjectStore } from '@/store/project/projectStore';
import { findEntries, searchEntries, type SearchEntry } from './searchEntries';

function Search({ diagram }: { diagram: Diagram }) {
	const { t } = useLabels();
	const id = useId();
	const { selectAndFocus } = useFocus();
	const [query, setQuery] = useState('');
	const [active, setActive] = useState(0);
	const project = useProjectStore(useShallow(selectProjectData));
	// Positions change while dragging; the entries only depend on names and connections.
	const entries = useMemo(() => searchEntries(t, project, diagram), [t, project, diagram]);
	const results = useMemo(() => findEntries(entries, query), [entries, query]);
	const open = query.trim() !== '';

	const pick = (entry: SearchEntry | undefined) => {
		if (entry) selectAndFocus(entry.nodeIds, entry.wireIds);
	};

	const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			const step = event.key === 'ArrowDown' ? 1 : -1;
			setActive((index) => (results.length ? (index + step + results.length) % results.length : 0));
		} else if (event.key === 'Enter') {
			event.preventDefault();
			pick(results[active]);
		} else if (event.key === 'Escape') {
			setQuery('');
		}
	};

	return (
		<div className="search">
			<label className="field__label" htmlFor={`${id}-input`}>
				{t('sidebar.search')}
			</label>
			<div className="search__box">
				<SearchIcon className="search__icon" />
				<input
					id={`${id}-input`}
					className="text-input search__input"
					type="search"
					role="combobox"
					autoComplete="off"
					placeholder={t('sidebar.searchPlaceholder')}
					aria-expanded={open}
					aria-controls={`${id}-results`}
					aria-autocomplete="list"
					aria-activedescendant={open && results[active] ? `${id}-${active}` : undefined}
					value={query}
					onChange={(event) => {
						setQuery(event.target.value);
						setActive(0);
					}}
					onKeyDown={onKeyDown}
				/>
			</div>
			{open && (
				<ul id={`${id}-results`} className="search__results" role="listbox" aria-label={t('sidebar.search')}>
					{results.length === 0 && <li className="search__empty">{t('sidebar.searchNoResults')}</li>}
					{results.map((entry, index) => (
						<li
							key={entry.id}
							id={`${id}-${index}`}
							role="option"
							aria-selected={index === active}
							className="search__result"
							onMouseEnter={() => setActive(index)}
							onMouseDown={(event) => event.preventDefault()}
							onClick={() => pick(entry)}
						>
							{entry.label}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}

/** Zoom level, fitting the selection and searching the diagram. */
export function ViewTools({ diagram }: { diagram: Diagram }) {
	const { t } = useLabels();
	const { zoomTo } = useReactFlow();
	const { fitSelection } = useFocus();
	const zoom = useStore((state) => state.transform[2]);
	const hasSelection = useStore(
		(state) => state.nodes.some((node) => node.selected) || state.edges.some((edge) => edge.selected),
	);
	const percent = Math.round(zoom * 100);
	return (
		<>
			<div className="zoom-row">
				<span className="field__label">{t('sidebar.zoom')}</span>
				<output className="zoom-row__value mono" aria-label={t('canvas.zoomLevel', { percent })}>
					{percent} %
				</output>
				<Button size="sm" onClick={() => void zoomTo(1, { duration: 200 })} title={t('canvas.zoomReset')}>
					100 %
				</Button>
			</div>
			<Button
				icon={<FitSelectionIcon />}
				disabled={!hasSelection}
				title={hasSelection ? undefined : t('sidebar.fitSelectionHint')}
				onClick={fitSelection}
			>
				{t('sidebar.fitSelection')}
			</Button>
			<Search diagram={diagram} />
		</>
	);
}
