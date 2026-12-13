import {
	useCallback,
	useEffect,
	useId,
	useLayoutEffect,
	useRef,
	useState,
	type CSSProperties,
	type KeyboardEvent,
	type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { CheckIcon, ChevronDownIcon } from '@/components/icons/uiIcons';
import './select.css';

export interface SelectOption<T extends string | number> {
	value: T;
	label: string;
	/** Icon shown after the label, in the list and in the closed control. */
	badge?: ReactNode;
	/** Tooltip of the option, also read by screen readers after its label. */
	hint?: string;
}

interface SelectProps<T extends string | number> {
	value: T;
	options: readonly SelectOption<T>[];
	onChange: (value: T) => void;
	/** Links the control to a `<label>`. */
	id?: string;
	'aria-label'?: string;
	/** Id of a hint that describes the control. */
	'aria-describedby'?: string;
	title?: string;
	/** Icon at the start of the closed control. */
	icon?: ReactNode;
	className?: string;
}

/** Gap between the control and its list, in pixels. */
const GAP = 4;

/**
 * Drop-down list styled like the rest of the editor, following the WAI-ARIA "select-only
 * combobox" pattern: focus stays on the button while the arrow keys move through the options,
 * Enter or Space picks one and Escape closes the list. Typing a letter jumps to the next option
 * that starts with it. The list is drawn over everything else, so scrolling panels do not clip it.
 */
export function Select<T extends string | number>({
	value,
	options,
	onChange,
	id,
	'aria-label': ariaLabel,
	'aria-describedby': describedBy,
	title,
	icon,
	className,
}: SelectProps<T>) {
	const baseId = useId();
	const listId = `${baseId}-list`;
	const optionId = (index: number) => `${baseId}-option-${index}`;
	const buttonRef = useRef<HTMLButtonElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const [open, setOpen] = useState(false);
	const [active, setActive] = useState(0);
	const [position, setPosition] = useState<CSSProperties>({});
	const selectedIndex = Math.max(
		0,
		options.findIndex((option) => option.value === value),
	);
	const selected = options[selectedIndex];

	const openList = (index = selectedIndex) => {
		setActive(index);
		setOpen(true);
	};
	const close = useCallback(() => setOpen(false), []);
	const choose = (index: number) => {
		const option = options[index];
		setOpen(false);
		if (option && option.value !== value) onChange(option.value);
	};

	// Places the list under the control, or above it when there is no room below.
	const place = useCallback(() => {
		const button = buttonRef.current?.getBoundingClientRect();
		const list = listRef.current;
		if (!button || !list) return;
		const below = window.innerHeight - button.bottom - GAP;
		const above = button.top - GAP;
		const upwards = list.offsetHeight > below && above > below;
		const width = Math.max(button.width, list.scrollWidth);
		const left = Math.min(button.left, window.innerWidth - width - GAP);
		setPosition({
			left: Math.max(GAP, left),
			minWidth: button.width,
			maxHeight: Math.max(120, (upwards ? above : below) - GAP),
			...(upwards ? { bottom: window.innerHeight - button.top + GAP } : { top: button.bottom + GAP }),
		});
	}, []);

	useLayoutEffect(() => {
		if (!open) return;
		place();
		window.addEventListener('resize', place);
		window.addEventListener('scroll', place, true);
		return () => {
			window.removeEventListener('resize', place);
			window.removeEventListener('scroll', place, true);
		};
	}, [open, place]);

	const activeId = open ? optionId(active) : undefined;
	useEffect(() => {
		if (activeId) document.getElementById(activeId)?.scrollIntoView?.({ block: 'nearest' });
	}, [activeId]);

	/** Index of the next option whose label starts with `key`, after the active one. */
	const matchFrom = (start: number, key: string) => {
		for (let step = 1; step <= options.length; step++) {
			const index = (start + step) % options.length;
			if (options[index]!.label.toLocaleLowerCase().startsWith(key.toLocaleLowerCase())) return index;
		}
		return -1;
	};

	const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		const last = options.length - 1;
		const move = (index: number) => {
			event.preventDefault();
			if (open) setActive(Math.min(last, Math.max(0, index)));
			else openList(Math.min(last, Math.max(0, index)));
		};
		switch (event.key) {
			case 'ArrowDown':
				if (event.altKey && !open) return move(selectedIndex);
				return move(open ? active + 1 : selectedIndex);
			case 'ArrowUp':
				if (event.altKey && open) {
					event.preventDefault();
					return choose(active);
				}
				return move(open ? active - 1 : selectedIndex);
			case 'Home':
				return move(0);
			case 'End':
				return move(last);
			case 'PageDown':
				return move(active + 10);
			case 'PageUp':
				return move(active - 10);
			case 'Enter':
			case ' ':
				event.preventDefault();
				if (open) choose(active);
				else openList();
				return;
			case 'Escape':
				if (open) {
					// Only the list closes; dialogs around the control stay open.
					event.preventDefault();
					event.stopPropagation();
					close();
				}
				return;
			case 'Tab':
				if (open) choose(active);
				return;
			default:
				if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
					const index = matchFrom(open ? active : selectedIndex, event.key);
					if (index >= 0) move(index);
				}
		}
	};

	return (
		<>
			<button
				ref={buttonRef}
				id={id}
				type="button"
				role="combobox"
				className={['select', className].filter(Boolean).join(' ')}
				aria-label={ariaLabel}
				aria-describedby={describedBy}
				title={title}
				aria-haspopup="listbox"
				aria-expanded={open}
				aria-controls={listId}
				aria-activedescendant={activeId}
				onClick={() => (open ? close() : openList())}
				onKeyDown={onKeyDown}
				onBlur={close}
			>
				{icon && <span className="select__icon">{icon}</span>}
				<span className="select__value">{selected?.label}</span>
				{selected?.badge && (
					<span className="select__badge" title={selected.hint}>
						{selected.badge}
					</span>
				)}
				<ChevronDownIcon className="select__chevron" aria-hidden="true" />
			</button>
			{open &&
				createPortal(
					<ul
						ref={listRef}
						id={listId}
						role="listbox"
						aria-label={ariaLabel}
						className="select__list"
						style={position}
						tabIndex={-1}
						// Keeps the focus on the button, so the list stays open while it is used.
						onMouseDown={(event) => event.preventDefault()}
					>
						{options.map((option, index) => (
							<li
								key={option.value}
								id={optionId(index)}
								role="option"
								aria-selected={index === selectedIndex}
								className={`select__option${index === active ? ' select__option--active' : ''}`}
								title={option.hint}
								onMouseMove={() => index !== active && setActive(index)}
								onClick={() => choose(index)}
							>
								<CheckIcon className="select__check" aria-hidden="true" />
								<span className="select__label">{option.label}</span>
								{option.badge && <span className="select__badge">{option.badge}</span>}
								{option.hint && <span className="visually-hidden">{` (${option.hint})`}</span>}
							</li>
						))}
					</ul>,
					document.body,
				)}
		</>
	);
}
