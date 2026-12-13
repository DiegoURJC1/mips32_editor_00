import { getViewportForBounds, type Node } from '@xyflow/react';
import { toPng } from 'html-to-image';
import { downloadUrl } from '@/utils/download';
import { diagramBounds } from './diagramBounds';
import type { WireEdge } from './wire/types';

const IMAGE_PADDING = 0.05;
const MAX_IMAGE_SIDE = 4096;
const PIXELS_PER_UNIT = 2;

/**
 * Properties that paint SVG shapes. html-to-image copies the computed styles of HTML elements
 * but not those of SVG ones, so without them wires lose their stroke and the shapes of the ALU
 * and the gates their colors; they are written inline while the image is taken.
 */
const SVG_PAINT = [
	'fill',
	'fill-opacity',
	'stroke',
	'stroke-width',
	'stroke-opacity',
	'stroke-dasharray',
	'stroke-linecap',
	'stroke-linejoin',
	'opacity',
	'vector-effect',
	'marker-end',
];

/** Inlines the paint of every SVG element under `root`; returns a function that undoes it. */
function inlineSvgPaint(root: Element): () => void {
	const elements = [...root.querySelectorAll<SVGElement>('svg *')];
	const saved = elements.map((element) => element.getAttribute('style'));
	for (const element of elements) {
		const computed = getComputedStyle(element);
		for (const property of SVG_PAINT) {
			const value = computed.getPropertyValue(property);
			if (value) element.style.setProperty(property, value);
		}
	}
	return () =>
		elements.forEach((element, i) => {
			const style = saved[i];
			if (style === null || style === undefined) element.removeAttribute('style');
			else element.setAttribute('style', style);
		});
}

/**
 * Markers (arrow heads) are defined outside the viewport, so they are copied into it for the
 * image. Returns a function that removes the copies.
 */
function includeMarkers(container: HTMLElement, viewport: HTMLElement): () => void {
	const copies = [...container.ownerDocument.querySelectorAll<SVGSVGElement>('svg.wire-marker-defs')].map((defs) => {
		const copy = defs.cloneNode(true) as SVGSVGElement;
		viewport.appendChild(copy);
		return copy;
	});
	return () => copies.forEach((copy) => copy.remove());
}

/**
 * Renders the whole diagram (not only the visible area, and wire bends included) to a PNG file.
 * The image size follows the diagram's aspect ratio, at twice the on-screen resolution.
 */
export async function exportFlowImage(
	container: HTMLElement,
	nodes: Node[],
	wires: readonly WireEdge[],
	fileName: string,
): Promise<void> {
	const viewportElement = container.querySelector<HTMLElement>('.react-flow__viewport');
	const bounds = diagramBounds(nodes, wires);
	if (!viewportElement || !bounds) return;
	const scale = Math.min(PIXELS_PER_UNIT, MAX_IMAGE_SIDE / Math.max(bounds.width, bounds.height));
	const width = Math.round(bounds.width * scale * (1 + IMAGE_PADDING * 2));
	const height = Math.round(bounds.height * scale * (1 + IMAGE_PADDING * 2));
	const viewport = getViewportForBounds(bounds, width, height, 0.1, 8, IMAGE_PADDING);
	const background = getComputedStyle(container).getPropertyValue('--canvas-paper').trim() || '#ffffff';

	const removeMarkers = includeMarkers(container, viewportElement);
	const restorePaint = inlineSvgPaint(viewportElement);
	try {
		const dataUrl = await toPng(viewportElement, {
			backgroundColor: background,
			width,
			height,
			style: {
				width: `${width}px`,
				height: `${height}px`,
				transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
			},
			// Bends and midpoints of the selected wires are editing handles, not part of the diagram.
			filter: (node) => !(node instanceof Element && node.classList.contains('wire-point')),
		});
		downloadUrl(dataUrl, fileName);
	} finally {
		restorePaint();
		removeMarkers();
	}
}
