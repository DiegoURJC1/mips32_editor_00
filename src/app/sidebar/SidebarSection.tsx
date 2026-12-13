import type { ReactNode } from 'react';
import { ChevronDownIcon } from '@/components/icons/uiIcons';
import { useSettingsStore, type SidebarSectionId } from '@/store/settingsStore';

interface SidebarSectionProps {
	id: SidebarSectionId;
	title: string;
	/** Shown next to the title, also while the section is folded (e.g. a count of problems). */
	badge?: ReactNode;
	className?: string;
	children: ReactNode;
}

/** A section of the side panel that folds when its title is clicked, and remembers it. */
export function SidebarSection({ id, title, badge, className, children }: SidebarSectionProps) {
	const collapsed = useSettingsStore((state) => state.collapsedSections.includes(id));
	const toggle = useSettingsStore((state) => state.toggleSection);
	const contentId = `sidebar-section-${id}`;
	return (
		<section
			className={['sidebar__section', collapsed && 'sidebar__section--collapsed', className]
				.filter(Boolean)
				.join(' ')}
			aria-labelledby={`${contentId}-title`}
		>
			<h2 className="sidebar__heading">
				<button
					type="button"
					id={`${contentId}-title`}
					className="sidebar__toggle"
					aria-expanded={!collapsed}
					aria-controls={contentId}
					onClick={() => toggle(id)}
				>
					<ChevronDownIcon className="sidebar__chevron" />
					<span className="sidebar__title">{title}</span>
					{badge}
				</button>
			</h2>
			{/* The outer grid animates its single row between 0 and the content's height. */}
			<div id={contentId} className="sidebar__fold" inert={collapsed}>
				<div className="sidebar__fold-inner">
					<div className="sidebar__content">{children}</div>
				</div>
			</div>
		</section>
	);
}
