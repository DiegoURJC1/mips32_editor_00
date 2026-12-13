import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { useSettingsStore } from '@/store/settingsStore';
import { useUiStore } from '@/store/uiStore';
import { TopBar } from './TopBar';

describe('TopBar', () => {
	it('switches views with the tabs', async () => {
		const user = userEvent.setup();
		render(<TopBar />);
		expect(screen.getByRole('tab', { name: 'Datapath' })).toHaveAttribute('aria-selected', 'true');

		await user.click(screen.getByRole('tab', { name: 'Truth table' }));
		expect(useUiStore.getState().view).toBe('table');
		expect(screen.getByRole('tab', { name: 'Truth table' })).toHaveAttribute('aria-selected', 'true');
	});

	it('moves between tabs with the arrow keys', async () => {
		const user = userEvent.setup();
		render(<TopBar />);
		await user.click(screen.getByRole('tab', { name: 'Datapath' }));
		await user.keyboard('{ArrowRight}');
		expect(useUiStore.getState().view).toBe('states');
		expect(screen.getByRole('tab', { name: 'State diagram' })).toHaveFocus();
		await user.keyboard('{ArrowLeft}{ArrowLeft}');
		expect(useUiStore.getState().view).toBe('table');
	});

	it('translates the interface', async () => {
		const user = userEvent.setup();
		render(<TopBar />);
		await user.click(screen.getByRole('combobox', { name: 'Language' }));
		await user.click(screen.getByRole('option', { name: 'Español (España)' }));
		expect(screen.getByRole('tab', { name: 'Camino de datos' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Multiedit32' })).toBeInTheDocument();
		expect(document.documentElement.lang).toBe('es-ES');
	});

	it('marks machine translations in the language menu', async () => {
		const user = userEvent.setup();
		render(<TopBar />);
		await user.click(screen.getByRole('combobox', { name: 'Language' }));
		expect(screen.getByRole('option', { name: 'English (US)' })).not.toHaveAttribute('title');
		const traditional = screen.getByRole('option', { name: /^中文（繁體）.*Machine translation/ });
		expect(traditional).toHaveAttribute('title', 'Machine translation');
		await user.click(traditional);
		expect(screen.getByRole('tab', { name: '資料路徑' })).toBeInTheDocument();
		expect(document.documentElement.lang).toBe('zh-Hant');
		expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
	});

	it('cycles the theme', async () => {
		const user = userEvent.setup();
		render(<TopBar />);
		await user.click(screen.getByRole('button', { name: /Theme: System/ }));
		expect(useSettingsStore.getState().theme).toBe('light');
		await user.click(screen.getByRole('button', { name: /Theme: Light/ }));
		expect(useSettingsStore.getState().theme).toBe('dark');
	});

	it('opens the help and about dialogs', async () => {
		const user = userEvent.setup();
		render(<TopBar />);
		await user.click(screen.getByRole('button', { name: 'Help' }));
		expect(useUiStore.getState().dialog).toBe('help');
		await user.click(screen.getByRole('button', { name: 'About' }));
		expect(useUiStore.getState().dialog).toBe('about');
	});
});
