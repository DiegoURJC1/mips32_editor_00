import { useEffect, useState } from 'react';

/** Whether the Alt key is held down (it turns snapping off while moving things). */
export function useAltKey(): boolean {
	const [pressed, setPressed] = useState(false);
	useEffect(() => {
		const update = (event: KeyboardEvent | PointerEvent) => setPressed(event.altKey);
		const release = () => setPressed(false);
		window.addEventListener('keydown', update);
		window.addEventListener('keyup', update);
		window.addEventListener('pointermove', update);
		window.addEventListener('blur', release);
		return () => {
			window.removeEventListener('keydown', update);
			window.removeEventListener('keyup', update);
			window.removeEventListener('pointermove', update);
			window.removeEventListener('blur', release);
		};
	}, []);
	return pressed;
}
