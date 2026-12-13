import { FileTextIcon } from '@/components/icons/uiIcons';
import { useTranslation } from 'react-i18next';
import { currentLanguage } from '@/i18n';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { KeyCombos } from '@/components/keys/Keycap';
import { translate } from '@/i18n/labels';
import { useUiStore } from '@/store/uiStore';
import { SHORTCUTS } from './shortcuts';
import { useProjectFile } from './useProjectFile';

const REPOSITORY_URL = 'https://github.com/DiegoURJC1/mips32_editor_00';
/** User guide in the interface language. */
const guideUrl = () => `${import.meta.env.BASE_URL}user-guide-${currentLanguage()}.pdf`;

function AboutDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
	const { t } = useTranslation();
	return (
		<Dialog open={open} title={t('about.title')} onClose={onClose} size="sm">
			<p>{t('about.goal')}</p>
			<p>{t('about.authorship')}</p>
			<p>{t('about.degree')}</p>
			<p>
				<a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
					{t('about.source')}
				</a>
			</p>
			<p>{t('about.license')}</p>
		</Dialog>
	);
}

function HelpSection({ title, items }: { title: string; items: string[] }) {
	return (
		<section className="help__section">
			<h3 className="help__heading">{title}</h3>
			<ul className="help__list">
				{items.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
		</section>
	);
}

/** Keys and mouse actions with what they do, drawn as keycaps. */
function ShortcutTable() {
	const { t } = useTranslation();
	return (
		<section className="help__section">
			<h3 className="help__heading">{t('help.shortcutsTitle')}</h3>
			<table className="shortcut-table">
				<tbody>
					{SHORTCUTS.map(({ combos, join, description }) => (
						<tr key={description}>
							<th scope="row">
								<KeyCombos combos={combos} join={join} />
							</th>
							<td>{translate(t, description)}</td>
						</tr>
					))}
				</tbody>
			</table>
		</section>
	);
}

function HelpDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
	const { t } = useTranslation();
	return (
		<Dialog open={open} title={t('help.title')} onClose={onClose}>
			<div className="help">
				<a className="help__guide" href={guideUrl()} target="_blank" rel="noreferrer" type="application/pdf">
					<FileTextIcon className="help__guide-icon" aria-hidden="true" />
					<span>
						<span className="help__guide-title">{t('help.guide')}</span>
						<span className="help__guide-hint">{t('help.guideHint')}</span>
					</span>
				</a>
				<p>{t('about.goal')}</p>
				<p>{t('help.intro')}</p>
				<HelpSection
					title={t('help.datapathTitle')}
					items={[
						t('help.datapathItems.add'),
						t('help.datapathItems.connect'),
						t('help.datapathItems.bends'),
						t('help.datapathItems.inspect'),
						t('help.datapathItems.delete'),
						t('help.datapathItems.colors'),
					]}
				/>
				<HelpSection
					title={t('help.statesTitle')}
					items={[t('help.statesItems.moore'), t('help.statesItems.add'), t('help.statesItems.ports')]}
				/>
				<HelpSection
					title={t('help.tableTitle')}
					items={[t('help.tableItems.edit'), t('help.tableItems.locked'), t('help.tableItems.export')]}
				/>
				<ShortcutTable />
			</div>
		</Dialog>
	);
}

function ResetProjectDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
	const { t } = useTranslation();
	const { resetProject } = useProjectFile();
	return (
		<Dialog
			open={open}
			title={t('project.resetTitle')}
			onClose={onClose}
			size="sm"
			footer={
				<>
					<Button onClick={onClose}>{t('common.cancel')}</Button>
					<Button
						variant="danger"
						onClick={() => {
							resetProject();
							onClose();
						}}
					>
						{t('project.resetConfirm')}
					</Button>
				</>
			}
		>
			<p>{t('project.resetBody')}</p>
		</Dialog>
	);
}

export function Dialogs() {
	const dialog = useUiStore((state) => state.dialog);
	const closeDialog = useUiStore((state) => state.closeDialog);
	return (
		<>
			<AboutDialog open={dialog === 'about'} onClose={closeDialog} />
			<HelpDialog open={dialog === 'help'} onClose={closeDialog} />
			<ResetProjectDialog open={dialog === 'resetProject'} onClose={closeDialog} />
		</>
	);
}
