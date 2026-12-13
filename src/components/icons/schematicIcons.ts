import AndSvg from '@/assets/icons/palette/and.svg?react';
import ConstantSvg from '@/assets/icons/palette/constant.svg?react';
import MuxSvg from '@/assets/icons/palette/mux.svg?react';
import NandSvg from '@/assets/icons/palette/nand.svg?react';
import NorSvg from '@/assets/icons/palette/nor.svg?react';
import NotSvg from '@/assets/icons/palette/not.svg?react';
import OrSvg from '@/assets/icons/palette/or.svg?react';
import StateSvg from '@/assets/icons/palette/state.svg?react';
import XnorSvg from '@/assets/icons/palette/xnor.svg?react';
import XorSvg from '@/assets/icons/palette/xor.svg?react';
import DatapathSvg from '@/assets/icons/views/datapath.svg?react';
import StateDiagramSvg from '@/assets/icons/views/state-diagram.svg?react';
import TruthTableSvg from '@/assets/icons/views/truth-table.svg?react';
import { svgIcon } from './Icon';

/*
 * Icons for the views and the component palette, drawn in `src/assets/icons`. They share one
 * grammar: a body (the shape the component has on the canvas) with short wire stubs, inputs on the
 * left and outputs on the right, ending 2 units from the edge of the grid. Two-input gates take
 * their inputs at y = 9 and 15; a negated gate is the plain one moved left to make room for the
 * bubble.
 *
 * Colors follow the canvas: `icon__data` parts are tinted blue like data paths and `icon__signal`
 * parts are orange like control signals. The view icons always use both; elsewhere the body is
 * filled with `--icon-fill`.
 */

/** Datapath view and app logo: the ALU, with the operation it receives from ALU control. */
export const DatapathIcon = svgIcon(DatapathSvg);
/** State diagram view: two states with a transition each way. */
export const StateDiagramIcon = svgIcon(StateDiagramSvg);
/** Truth table view: a header row over the signal columns, with one value highlighted. */
export const TruthTableIcon = svgIcon(TruthTableSvg);

/** Multiplexer: the pill-shaped body, two inputs, the select line on top and the output. */
export const MuxIcon = svgIcon(MuxSvg);
/** Constant: a dashed box holding a value, with one output. */
export const ConstantIcon = svgIcon(ConstantSvg);
export const AndGateIcon = svgIcon(AndSvg);
export const OrGateIcon = svgIcon(OrSvg);
export const NotGateIcon = svgIcon(NotSvg);
export const NandGateIcon = svgIcon(NandSvg);
export const NorGateIcon = svgIcon(NorSvg);
export const XorGateIcon = svgIcon(XorSvg);
export const XnorGateIcon = svgIcon(XnorSvg);
/** State: a state of the diagram with an incoming transition. */
export const StateIcon = svgIcon(StateSvg);
