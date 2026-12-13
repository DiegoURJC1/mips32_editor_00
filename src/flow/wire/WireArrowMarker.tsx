import { WIRE_ARROW_MARKER_ID } from './wireAppearance';

/** SVG marker used for arrow heads. Rendered once per canvas that needs it. */
export function WireArrowMarker() {
	return (
		<svg className="wire-marker-defs" aria-hidden="true">
			<defs>
				<marker
					id={WIRE_ARROW_MARKER_ID}
					viewBox="0 0 10 10"
					refX="14"
					refY="5"
					markerWidth="7"
					markerHeight="7"
					orient="auto-start-reverse"
				>
					<path d="M 0 0 L 10 5 L 0 10 z" className="wire-marker-defs__arrow" />
				</marker>
			</defs>
		</svg>
	);
}
