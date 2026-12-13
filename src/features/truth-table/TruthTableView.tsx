import { useEffect, useRef, type KeyboardEvent } from 'react';
import { FileDownIcon, LockIcon } from '@/components/icons/uiIcons';
import { GLOBAL_HISTORY_ATTRIBUTE } from '@/app/useHistoryShortcuts';
import { Button } from '@/components/ui/Button';
import { getColumns, getSignalBits, isCellLocked, parseBitInput, rowLabel, tableToCsv } from '@/domain/truthTable';
import { useLabels } from '@/i18n/labels';
import { useProjectStore } from '@/store/project/projectStore';
import { useUiStore } from '@/store/uiStore';
import { downloadText } from '@/utils/download';
import './truth-table.css';

const MOVES: Record<string, [row: number, column: number]> = {
	ArrowUp: [-1, 0],
	ArrowDown: [1, 0],
	ArrowLeft: [0, -1],
	ArrowRight: [0, 1],
};

/** Control outputs of every state, one column per bit of every control signal. */
export function TruthTableView() {
	const { t, signal: signalName } = useLabels();
	const table = useProjectStore((state) => state.table);
	const signals = useProjectStore((state) => state.signals);
	const setTableCell = useProjectStore((state) => state.setTableCell);
	const focusedRow = useUiStore((state) => state.focusedRow);
	const clearFocusedRow = useUiStore((state) => state.clearFocusedRow);
	const tableRef = useRef<HTMLTableElement>(null);
	const columns = getColumns(signals);

	const focusCell = (row: number, column: number) => {
		tableRef.current?.querySelector<HTMLInputElement>(`input[data-row="${row}"][data-column="${column}"]`)?.focus();
	};

	// Coming from the state diagram: bring the state's row into view and focus it.
	useEffect(() => {
		if (focusedRow === null) return;
		const row = tableRef.current?.querySelector<HTMLElement>(`tr[data-row="${focusedRow}"]`);
		row?.scrollIntoView({ block: 'center' });
		row?.classList.add('truth-table__row--flash');
		row?.querySelector<HTMLInputElement>('input:not([readonly])')?.focus({ preventScroll: true });
		clearFocusedRow();
	}, [focusedRow, clearFocusedRow]);

	const onKeyDown = (event: KeyboardEvent<HTMLInputElement>, row: number, column: number) => {
		const move = MOVES[event.key];
		if (move) {
			event.preventDefault();
			focusCell(row + move[0], column + move[1]);
		}
	};

	const exportCsv = () => {
		const csv = tableToCsv(table, signals, signalName, t('table.state'));
		downloadText(csv, 'mips32-truth-table.csv', 'text/csv');
	};

	return (
		<div className="truth-table-view">
			<header className="truth-table-view__header">
				<div>
					<h2 className="truth-table-view__title">{t('table.title')}</h2>
					<p className="truth-table-view__description">{t('table.description')}</p>
				</div>
				<div className="truth-table-view__tools">
					<ul className="truth-table-legend">
						<li>
							<span className="truth-table-legend__swatch truth-table-legend__swatch--locked">
								<LockIcon aria-hidden="true" />
							</span>
							{t('table.legendLocked')}
						</li>
						<li>
							<span className="truth-table-legend__swatch truth-table-legend__swatch--empty" />
							{t('table.legendEmpty')}
						</li>
					</ul>
					<Button variant="primary" icon={<FileDownIcon aria-hidden="true" />} onClick={exportCsv}>
						{t('table.exportCsv')}
					</Button>
				</div>
			</header>

			<div className="truth-table-view__scroller">
				<table className="truth-table" ref={tableRef}>
					<thead>
						<tr>
							<th scope="col" rowSpan={2} className="truth-table__corner">
								{t('table.state')}
							</th>
							{signals.map((signal) => (
								<th
									key={signal.id}
									scope="colgroup"
									colSpan={signal.bits}
									rowSpan={signal.bits > 1 ? 1 : 2}
									className={`truth-table__signal ${signal.builtIn ? '' : 'truth-table__signal--custom'}`}
								>
									<span>{signalName(signal)}</span>
								</th>
							))}
						</tr>
						<tr>
							{columns
								.filter(({ signal }) => signal.bits > 1)
								.map(({ signal, bitNumber }) => (
									<th key={`${signal.id}-${bitNumber}`} scope="col" className="truth-table__bit mono">
										{bitNumber}
									</th>
								))}
						</tr>
					</thead>
					<tbody>
						{table.rows.map((row, rowIndex) => (
							<tr key={rowIndex} data-row={rowIndex}>
								<th scope="row" className="truth-table__state mono">
									{rowLabel(rowIndex, table.rows.length)}
									<span className="truth-table__state-number">{rowIndex}</span>
								</th>
								{columns.map(({ signal, bitIndex, bitNumber }, columnIndex) => {
									const value = getSignalBits(row, signal)[bitIndex] ?? '';
									const locked = isCellLocked(table, rowIndex, signal, bitIndex);
									const label = t('table.cellLabel', {
										signal: signalName(signal),
										bit: bitNumber,
										state: rowIndex,
									});
									return (
										<td
											key={`${signal.id}-${bitIndex}`}
											className={[
												'truth-table__cell',
												locked && 'truth-table__cell--locked',
												value === '' && 'truth-table__cell--empty',
												bitIndex === 0 && 'truth-table__cell--group-start',
											]
												.filter(Boolean)
												.join(' ')}
										>
											<input
												className="truth-table__input mono"
												value={value}
												readOnly={locked}
												aria-label={label}
												title={locked ? t('table.legendLocked') : label}
												data-row={rowIndex}
												data-column={columnIndex}
												{...{ [GLOBAL_HISTORY_ATTRIBUTE]: true }}
												maxLength={2}
												autoComplete="off"
												spellCheck={false}
												onFocus={(event) => event.target.select()}
												onKeyDown={(event) => onKeyDown(event, rowIndex, columnIndex)}
												onChange={(event) => {
													const next = parseBitInput(event.target.value);
													if (next === null || locked) return;
													setTableCell(rowIndex, signal.id, bitIndex, next);
													if (next !== '') focusCell(rowIndex, columnIndex + 1);
												}}
											/>
										</td>
									);
								})}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
