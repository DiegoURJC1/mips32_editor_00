/**
 * Text of the American English user guide: the reference every other language translates, key by key
 * (`GuideContent` makes TypeScript check it). The layout lives in `../template.ts`.
 *
 * Inline markup: `**bold**`, `` `code` ``, `[[key]]` for a keycap (ids of
 * `src/components/keys/keys.ts`, `mod` being Ctrl), `{app:some.key}` for a text of the interface
 * (so the guide names buttons exactly as the app does) and `{{name}}` for a value of `samples`.
 */
export const enUS = {
	meta: {
		title: 'Multiedit32 user guide',
		kind: 'User guide',
	},
	samples: {
		/** Name of the signal added in the screenshot of the control signals. */
		newSignal: 'BranchNe',
	},
	cover: {
		goal: 'An editor for the multicycle MIPS32 processor of Patterson & Hennessy: its datapath, the state machine of its control unit and the truth table of the control signals. This guide explains what the application is for and how to do each task in it.',
		figureAlt: 'The reference multicycle datapath in Multiedit32',
		credits:
			'Final degree project by Diego Gil Luengo. Computer Engineering degree, Universidad Rey Juan Carlos, 2024–2025. Online at diegourjc1.github.io/mips32_editor_00',
		machineTranslation:
			'This guide and the interface in this language were machine translated. When in doubt, the English guide is the reference.',
	},
	purpose: {
		title: 'What Multiedit32 is for',
		intro: 'Multiedit32 helps computer architecture students understand and extend the multicycle MIPS32 processor. The usual exercise is to add support for a new instruction. That means new paths in the datapath, new control signals, new states in the control unit and new rows in its truth table. On paper this is slow, and it is easy to end up with a bus of the wrong width or with a table that no longer matches the diagram.',
		views: 'The application starts from the reference design of the book and keeps its three views consistent while you change it:',
		viewList: [
			'The **datapath** shows the components and the wires between them. Every input checks the number of bits it receives.',
			'The **state diagram** is the Moore machine of the control unit. Each state shows the control outputs it changes.',
			'The **truth table** lists, for every state, the value of every bit of every control signal.',
		],
		consistency:
			'A change in one view reaches the others. Giving a multiplexer a third input widens its select signal from 1 to 2 bits, which adds a column to the truth table. A new state adds a row. A new control signal adds an output to the control unit and its columns to the table.',
		note: 'Multiedit32 describes a design; it does not simulate instructions. It checks that buses fit and that the views agree, and leaves the reasoning about the processor to you.',
		exerciseTitle: 'A typical exercise',
		exerciseIntro: 'To add an instruction to the processor, you would usually:',
		exerciseSteps: [
			'Work out which paths the instruction needs and add the components and wires to the **datapath**, checking that no input turns red.',
			'Add to the **control unit** the signals that the new components need, and wire them.',
			'Add the new **states** and their transitions to the state diagram.',
			'Fill in the new rows and columns of the **truth table**.',
			'**{app:sidebar.exportProject}** the project to keep it or hand it in.',
		],
	},
	interface: {
		title: 'The interface',
		intro: 'The window has a top bar, a side panel with tools, the canvas with the diagram and, when something is selected, the inspector on the right.',
		figureAlt: 'Multiedit32 with a multiplexer selected',
		legend: [
			'View tabs: datapath, state diagram and truth table.',
			'Undo and redo. The tooltip names the change.',
			'Language menu, theme (system, light or dark), help and information about the project.',
			'Components of the current diagram.',
			'Canvas settings: grid, snapping, labels, minimap and lock.',
			'View: zoom, fit the selection and search.',
			'Check: problems of the diagram and, in the datapath, the state to highlight.',
			'Align and distribute the selected components.',
			'Project: export, import and reset.',
			'Canvas. Drag an empty area to pan and use the mouse wheel to zoom.',
			'Zoom, fit the whole diagram and download it as a PNG image.',
			'Minimap of the diagram, with the shapes of its components; drag it to move around.',
			'Inspector of the selection.',
		],
		folding:
			'Click the title of a section of the side panel to fold or unfold it. The app remembers which sections are folded; in the picture, all but the first one. Folding and unfolding are animated, so you can follow what moves.',
		panels: 'The button in the top left corner of the canvas hides and shows the side panel. The one below the canvas toolbar does the same with the inspector, and appears only while something is selected. While a panel is shown, its button sticks out of the panel’s edge like a bookmark. On a narrow screen, such as a phone, both panels start hidden and open over the canvas one at a time, and the minimap is not shown; adding a component closes the side panel so you can see where it lands.',
	},
	datapath: {
		title: 'Datapath',
		intro: 'The datapath opens with the reference design: PC, memory, instruction and data registers, register file, sign extension, shifts, ALU, ALU control, the control unit and the wires between them. These components are protected and cannot be deleted, but they can be moved, and their wires can be redrawn.',
		add: {
			title: 'Add components',
			intro: 'Drag a component from the **{app:sidebar.components}** panel onto the canvas, or click it to place it at the center of the view. You can add:',
			items: [
				'multiplexers, with 2 to 16 inputs;',
				'constants, with any value and width;',
				'the logic gates AND, OR, NOT, NAND, NOR, XOR and XNOR, which work on 1-bit signals.',
			],
			after: 'A new component is selected as soon as it appears, so its inspector opens at once.',
			figureAlt: 'Components panel',
			caption: 'Components of the datapath.',
		},
		select: {
			title: 'Select, move and delete',
			items: [
				'Click a component or a wire to select it. Click an empty area to clear the selection.',
				'Hold [[shift]] and drag on the canvas to select several elements with a box, or hold [[mod]] while clicking to add elements to the selection. The box also selects the bends of the wires inside it.',
				'Drag a component to move it. Selected components move together, along with the wires between them and the selected bends.',
				'Positions snap to the grid while **{app:sidebar.snapToGrid}** is on. Hold [[alt]] while dragging to place a component or a bend freely.',
				'Press [[delete]] or [[backspace]], or use the **{app:common.delete}** button of the inspector, to remove the selection. Deleting a component also deletes its wires.',
			],
		},
		wires: {
			title: 'Draw wires',
			text: 'Ports are the dots on the edges of each component. Drag from an output port to an input port to draw a wire. While you draw, press [[space]] to fix a bend at the pointer and keep going in another direction. Connections that make no sense are refused: an output cannot connect to an output, and most inputs accept a single wire. Multiplexer inputs accept two, so an input can be built by joining buses, such as the upper bits of the PC and the jump field.',
			hover: 'Hover over a port to see its name, its width and whether it is correctly connected.',
		},
		bends: {
			title: 'Edit bends',
			intro: 'Select a wire to show its bends:',
			items: [
				'drag a solid point to move a bend;',
				'drag one of the hollow points in the middle of a segment to create a new bend;',
				'right-click a bend to remove it;',
				'[[mod]] + click a bend to add it to the selection or take it out. Dragging a selected bend moves all of them.',
			],
			after: 'The bends of a wire also appear while either of its components is selected.',
			figureAlt: 'Selected wire with its bends',
			caption: 'Selected wire from register B to a multiplexer.',
		},
		widths: {
			title: 'Bus widths',
			text: 'Every port shows its width in brackets, for example `[32]`. A wire carries the width of the output it starts from, unless you set a smaller one: select the wire and change its width in the inspector, or use the **{app:inspector.outgoingWires}** section of the component.',
			errors: 'An input that receives a different number of bits than it expects, or that is not connected, is drawn in red. The **{app:inspector.inputs}** section of the inspector explains each case, for example “Receives 16 of 32 bits”.',
			figureAlt: 'A 16-bit wire into a 32-bit input, in red',
			caption: 'A wire narrowed to 16 bits into an input that expects 32.',
		},
		parts: {
			title: 'Constants, gates and registers',
			items: [
				'**Constants** have a value and a width. The inspector warns when the value does not fit in the width.',
				'**Logic gates** have 1-bit inputs and output. **{app:inspector.flip}** puts the inputs on the right, which helps with wires that run right to left.',
				'**{app:inspector.rotate}** turns a multiplexer, a gate or a constant a quarter to the right around its center. The ports turn with the component and the wires stay connected.',
				'The memory data register and registers A, B and ALUOut can get a **write enable input**: a control input that decides when the register is written.',
			],
		},
		muxes: {
			title: 'Multiplexers',
			text: 'Use the **−** and **+** buttons of the inspector to change the number of inputs. The select input grows with them: 2 inputs need 1 bit, 3 or 4 inputs need 2 bits, up to 4 bits for 16 inputs.',
			note: 'If a control signal drives the select input, it is widened too, and its new bits appear as columns of the truth table. Inputs removed from a multiplexer lose their wires.',
			after: 'The inputs of a new multiplexer take the width of the wires connected to them, and its output takes the width they share.',
			figureAlt: 'Inspector of a multiplexer',
			caption: 'Inspector of a three-input multiplexer.',
		},
		signals: {
			title: 'Control signals',
			text: 'Select the control unit to see its output signals. To add one, write its name and width (1 to 32 bits) at the end of the list and press **{app:common.add}**. Names may contain letters, digits, spaces, hyphens and underscores, and must be unique.',
			after: 'A new signal becomes an orange output of the control unit, ready to be wired, and adds one column per bit to the truth table. Signals you add can be renamed, resized or deleted from the same list. Built-in signals keep their names; their width follows the multiplexers they drive.',
			figureAlt: 'Output signals of the control unit',
			caption: 'Output signals of the control unit, with a new signal `{{newSignal}}`.',
		},
	},
	states: {
		title: 'State diagram',
		intro: 'The state diagram is the Moore machine of the control unit. It opens with the 10 states of the reference design: instruction fetch, decode, memory address computation, memory access, write-back, R-type execution and completion, branch and jump.',
		figureAlt: 'State diagram of the control unit',
		caption: 'Each state lists the outputs that change with respect to the states that lead to it.',
		edit: {
			title: 'States and transitions',
			items: [
				'Add a state from the **{app:sidebar.components}** panel. It gets the next number and a new row in the truth table.',
				'Draw a transition from the bottom port of a state to the top port of another. Their bends are edited like those of the datapath wires.',
				'States you add can be deleted. Their row is removed and the following states are renumbered. The reference states are protected.',
			],
		},
		outputs: {
			title: 'Outputs of a state',
			text: 'Inside each state, and in its inspector, you see the control outputs whose value changes with respect to the states that lead to it. When some of its outputs are not defined in the truth table yet, the inspector says so. **{app:inspector.openInTable}** opens the table on that row, and **{app:inspector.showInDatapath}** shows what the datapath does in that state.',
		},
		inspectorAlt: 'Inspector of state 2',
		inspectorCaption: 'Inspector of state 2.',
	},
	tools: {
		title: 'Side panel tools',
		intro: 'Below the components, the side panel of both diagrams has sections to adjust the canvas, find things, check the design and tidy it up.',
		canvas: {
			title: '{app:sidebar.canvas}',
			items: [
				'**{app:sidebar.gridStyle}**: dots, lines or nothing behind the diagram. **{app:sidebar.gridSize}**: 5 or 10 pixels.',
				'**{app:sidebar.snapToGrid}** keeps components and bends on the grid. Hold [[alt]] while dragging to place one freely.',
				'**{app:sidebar.busWidths}** shows or hides the widths in brackets. **{app:sidebar.portNames}** shows the names of the ports always, only under the pointer or never. Both are only in the datapath.',
				'**{app:sidebar.minimap}** shows or hides the overview map.',
				'**{app:sidebar.lockCanvas}** protects the diagram while you study or present it: nothing can be moved, connected, added or deleted until you unlock it, here or with the lock on the canvas.',
				'**{app:sidebar.resetSettings}** restores the defaults of this section.',
			],
			figureAlt: 'Canvas section of the side panel',
			caption: 'Canvas settings of the datapath.',
		},
		view: {
			title: '{app:sidebar.view}',
			items: [
				'**{app:sidebar.zoom}** shows the current zoom, and **100 %** goes back to the real size. The toolbar at the top right of the canvas has the same buttons, fits the whole diagram and downloads it as an image.',
				'**{app:sidebar.fitSelection}** zooms in on the selected elements.',
				'**{app:sidebar.search}** finds components, control signals and states by name; in the state diagram it also finds the outputs of each state. Choose a result with the mouse, or with [[arrows]] and [[enter]], to select it and bring it into view.',
			],
		},
		check: {
			title: '{app:sidebar.check}',
			text: 'This section lists the problems of the diagram, and its title shows how many there are even when it is folded. In the datapath, these are inputs that are not connected or that receive a different number of bits than they expect. In the state diagram, they are states with undefined outputs, with no outgoing transition, or that cannot be reached from state 0. Click a problem, or **{app:sidebar.nextProblem}**, to select it and bring it into view.',
			figureAlt: 'Problems of a new multiplexer in the Check section',
			caption: 'A new multiplexer whose inputs are not connected yet.',
			highlight:
				'In the datapath, **{app:sidebar.highlight}** shows what the datapath does in one state of the control unit. The value of each control signal appears next to its output, and the wires of the active signals stand out, as do the inputs that each multiplexer selects. Everything else fades. The inspector of a state opens this view with **{app:inspector.showInDatapath}**.',
			highlightAlt: 'Datapath with state 0 highlighted',
			highlightCaption: 'State 0, instruction fetch: memory read, IR write and the path that computes PC + 4.',
		},
		align: {
			title: '{app:sidebar.align}',
			text: 'Select two or more components to line up their left sides, centers or right sides, or their tops, middles or bottoms. With three or more, the distribute buttons space them evenly. Aligning is one step of the history, like any other move.',
		},
	},
	table: {
		title: 'Truth table',
		intro: 'The truth table has one row per state and one column per bit of each control signal. Signals wider than one bit are grouped under their name, with the number of each bit.',
		figureAlt: 'First rows of the truth table',
		caption: 'Rows show the state in binary and in decimal. Shaded cells hold reference values and are locked.',
		items: [
			'Click a cell and type [[zero]], [[one]] or [[x]] (don’t care). The focus moves to the next cell, so you can fill a row by typing.',
			'Move between cells with the [[arrows]]. Delete the value of a cell to leave it undefined.',
			'Values of the reference design are locked. Its don’t cares can be changed, and so can every cell of the rows and columns you add.',
			'**{app:table.exportCsv}** downloads the table for use in a spreadsheet or another tool.',
		],
	},
	history: {
		title: 'Undo and redo',
		intro: 'Every change to the project can be undone: components, wires, bends, properties, signals, states, table cells, and even importing or resetting a project. Use the arrow buttons of the top bar or the keyboard:',
		keys: ['[[mod]] + [[z]] undoes the last change.', '[[mod]] + [[y]] or [[mod]] + [[shift]] + [[z]] redoes it.'],
		scope: 'The history covers the three views together, because a change in one may affect the others. The tooltip of each button says which change it will undo or redo. Dragging a component or a bend counts as one step, and so does typing a name or a value in the inspector. Selecting elements is not a change.',
		note: 'The history keeps the last 100 changes while the page is open. It starts empty when you reload the page; the project itself is kept.',
		fields: 'While you type in a field of the inspector, these keys act on the text of the field. In the truth table they act on the project.',
	},
	saving: {
		title: 'Saving and sharing projects',
		items: [
			'Your work is **saved automatically** in the browser, so it is still there when you come back. It is stored per browser and device.',
			'**{app:sidebar.exportProject}** downloads the project as a JSON file: use it to keep a copy, move to another computer or hand in an exercise.',
			'**{app:sidebar.importProject}** opens a project file. The file is checked before it replaces the current project.',
			'**{app:sidebar.resetProject}** goes back to the reference design after asking for confirmation. If you did it by mistake, undo it.',
		],
		image: 'To include a diagram in a report, use the image button of the canvas toolbar: it downloads the whole diagram, wires included, as a PNG image.',
	},
	settings: {
		title: 'Language and theme',
		items: [
			'**{app:topBar.language}**: the menu with the globe in the top bar offers American English, Spanish from Spain, Catalan, German from Germany, Greek, French from France, Italian, Polish, Portuguese from Portugal, Russian, and Chinese in simplified and in traditional characters. Spanish uses the names of the Spanish edition of the book; the other languages keep the signal names of the English edition.',
			'A robot marks the languages that were machine translated: all of them except English and Spanish.',
			'**Theme**: the button next to the language switches between the system theme, light and dark.',
			'The canvas settings are explained with the other tools of the side panel.',
		],
	},
	shortcuts: {
		title: 'Keyboard and mouse',
		keysHeader: 'Keys',
		actionHeader: 'Action',
		mac: 'On a Mac, use [[cmd]] instead of [[ctrl]] and [[option]] instead of [[alt]].',
	},
} as const;
