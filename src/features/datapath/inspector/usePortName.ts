import type { PortSpec } from '@/domain/ports';
import { useLabels } from '@/i18n/labels';

/** Name of a port on a single line. */
export function usePortName() {
	const { label } = useLabels();
	return (port: PortSpec | undefined, fallback = '') =>
		port ? label(port.name ?? port.label).replace(/\n/g, ' ') : fallback;
}
