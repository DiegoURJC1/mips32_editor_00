import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { useProjectStore } from '@/store/project/projectStore';
import { TruthTableView } from './TruthTableView';

const cell = (signal: string, bit: number, state: number) =>
	screen.getByRole('textbox', { name: `${signal}, bit ${bit}, state ${state}` });

describe('TruthTableView', () => {
	it('shows one row per state and one column per signal bit', () => {
		render(<TruthTableView />);
		// The first two rows are the grouped headers.
		const rows = screen.getAllByRole('row').slice(2);
		expect(rows).toHaveLength(10);
		expect(within(rows[3]!).getByRole('rowheader')).toHaveTextContent('00113');
		expect(screen.getByRole('columnheader', { name: 'ALUOp' })).toHaveAttribute('colspan', '2');
		expect(screen.getAllByRole('textbox')).toHaveLength(10 * 16);
	});

	it('locks the values of the reference design', () => {
		render(<TruthTableView />);
		expect(cell('PCWrite', 0, 0)).toHaveAttribute('readonly');
		expect(cell('PCWrite', 0, 0)).toHaveValue('1');
		expect(cell('MemtoReg', 0, 0)).not.toHaveAttribute('readonly');
	});

	it('stores what is typed and moves to the next cell', async () => {
		const user = userEvent.setup();
		useProjectStore.getState().addState({ x: 0, y: 0 });
		const rowIndex = 10;
		render(<TruthTableView />);

		await user.click(cell('PCWrite', 0, rowIndex));
		await user.keyboard('1x');
		expect(useProjectStore.getState().table.rows[rowIndex]?.PCWrite).toEqual(['1']);
		expect(useProjectStore.getState().table.rows[rowIndex]?.PCWriteCond).toEqual(['X']);
		expect(cell('IorD', 0, rowIndex)).toHaveFocus();

		await user.keyboard('7');
		expect(useProjectStore.getState().table.rows[rowIndex]?.IorD).toBeUndefined();
	});

	it('moves between cells with the arrow keys', async () => {
		const user = userEvent.setup();
		render(<TruthTableView />);
		await user.click(cell('MemtoReg', 0, 0));
		await user.keyboard('{ArrowDown}');
		expect(cell('MemtoReg', 0, 1)).toHaveFocus();
		await user.keyboard('{ArrowRight}');
		expect(cell('PCSource', 1, 1)).toHaveFocus();
		await user.keyboard('{ArrowUp}{ArrowLeft}');
		expect(cell('MemtoReg', 0, 0)).toHaveFocus();
	});

	it('shows custom signals as new columns', () => {
		useProjectStore.getState().addCustomSignal('ExtOp', 3);
		render(<TruthTableView />);
		expect(screen.getByRole('columnheader', { name: 'ExtOp' })).toHaveAttribute('colspan', '3');
		expect(cell('ExtOp', 2, 0)).toHaveValue('');
	});
});
