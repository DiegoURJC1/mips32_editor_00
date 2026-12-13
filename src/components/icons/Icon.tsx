import type { ComponentType, SVGProps } from 'react';
import './icons.css';

/** React component made from an SVG file (`import Svg from './file.svg?react'`). */
export type SvgComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface IconProps extends SVGProps<SVGSVGElement> {
	/** Rendered width and height in CSS pixels. */
	size?: number;
	/** Line width in CSS pixels, the same at every size. */
	strokePx?: number;
}

/**
 * Turns an icon file from `src/assets/icons` into an icon component. The files are drawn on the
 * same 24×24 grid as the Lucide icons used elsewhere, with round caps and joins, so both sets read
 * as one family. Shapes marked `icon__body` take their fill from the `--icon-fill` CSS variable
 * (transparent by default); see `icons.css` for the other classes.
 */
export function svgIcon(Svg: SvgComponent) {
	return function SvgIcon({ size = 24, strokePx = 1.5, className, ...props }: IconProps) {
		return (
			<Svg
				width={size}
				height={size}
				strokeWidth={(strokePx * 24) / size}
				aria-hidden="true"
				focusable="false"
				className={className ? `icon ${className}` : 'icon'}
				{...props}
			/>
		);
	};
}
