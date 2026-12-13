import type { GuideContent } from './types';

/** Texto de la guía de uso en español de España (traducción de `en-US.ts`, con el mismo marcado). */
export const esES: GuideContent = {
	meta: {
		title: 'Guía de uso de Multiedit32',
		kind: 'Guía de uso',
	},
	samples: {
		newSignal: 'EscrCond',
	},
	cover: {
		goal: 'Un editor del procesador MIPS32 multiciclo de Patterson y Hennessy: su camino de datos, la máquina de estados de su unidad de control y la tabla de verdad de las señales de control. Esta guía explica para qué sirve la aplicación y cómo se hace cada tarea en ella.',
		figureAlt: 'El camino de datos multiciclo de referencia en Multiedit32',
		credits:
			'Trabajo de fin de grado de Diego Gil Luengo. Grado en Ingeniería de Computadores, Universidad Rey Juan Carlos, 2024-2025. En línea en diegourjc1.github.io/mips32_editor_00',
		machineTranslation:
			'Esta guía y la interfaz en este idioma se han traducido automáticamente. En caso de duda, la guía en inglés es la referencia.',
	},
	purpose: {
		title: 'Para qué sirve Multiedit32',
		intro: 'Multiedit32 ayuda a los estudiantes de arquitectura de computadores a entender y ampliar el procesador MIPS32 multiciclo. El ejercicio habitual es añadir una instrucción nueva, lo que supone nuevos caminos en el camino de datos, nuevas señales de control, nuevos estados en la unidad de control y nuevas filas en su tabla de verdad. En papel es lento y es fácil acabar con un bus de anchura equivocada o con una tabla que ya no coincide con el diagrama.',
		views: 'La aplicación parte del diseño de referencia del libro y mantiene coherentes sus tres vistas mientras lo modificas:',
		viewList: [
			'El **camino de datos** muestra los componentes y los cables que los unen. Cada entrada comprueba el número de bits que recibe.',
			'El **diagrama de estados** es la máquina de Moore de la unidad de control. Cada estado muestra las salidas de control que cambia.',
			'La **tabla de verdad** recoge, para cada estado, el valor de cada bit de cada señal de control.',
		],
		consistency:
			'Un cambio en una vista llega a las demás. Dar una tercera entrada a un multiplexor ensancha su señal de selección de 1 a 2 bits, lo que añade una columna a la tabla de verdad. Un estado nuevo añade una fila. Una señal de control nueva añade una salida a la unidad de control y sus columnas a la tabla.',
		note: 'Multiedit32 describe un diseño; no simula instrucciones. Comprueba que los buses encajan y que las vistas coinciden, y deja en tus manos el razonamiento sobre el procesador.',
		exerciseTitle: 'Un ejercicio típico',
		exerciseIntro: 'Para añadir una instrucción al procesador, lo normal es:',
		exerciseSteps: [
			'Decidir qué caminos necesita la instrucción y añadir los componentes y cables al **camino de datos**, comprobando que ninguna entrada se pone en rojo.',
			'Añadir a la **unidad de control** las señales que necesitan los componentes nuevos y conectarlas.',
			'Añadir los **estados** nuevos y sus transiciones al diagrama de estados.',
			'Completar las filas y columnas nuevas de la **tabla de verdad**.',
			'**{app:sidebar.exportProject}** el proyecto para guardarlo o entregarlo.',
		],
	},
	interface: {
		title: 'La interfaz',
		intro: 'La ventana tiene una barra superior, un panel lateral con herramientas, el lienzo con el diagrama y, cuando hay algo seleccionado, el inspector a la derecha.',
		figureAlt: 'Multiedit32 con un multiplexor seleccionado',
		legend: [
			'Pestañas de las vistas: camino de datos, diagrama de estados y tabla de verdad.',
			'Deshacer y rehacer. La descripción emergente indica el cambio.',
			'Menú de idioma, tema (del sistema, claro u oscuro), ayuda e información del proyecto.',
			'Componentes del diagrama actual.',
			'Ajustes del lienzo: cuadrícula, ajuste, etiquetas, minimapa y bloqueo.',
			'Vista: zoom, ajustar a la selección y búsqueda.',
			'Comprobación: problemas del diagrama y, en el camino de datos, el estado que se resalta.',
			'Alinear y distribuir los componentes seleccionados.',
			'Proyecto: exportar, importar y reiniciar.',
			'Lienzo. Arrastra una zona vacía para desplazarte y usa la rueda del ratón para acercar.',
			'Acercar, alejar, ajustar todo el diagrama y descargarlo como imagen PNG.',
			'Minimapa del diagrama, con la forma de sus componentes; arrástralo para moverte.',
			'Inspector de la selección.',
		],
		folding:
			'Pulsa el título de una sección del panel lateral para plegarla o desplegarla. La aplicación recuerda qué secciones están plegadas; en la imagen, todas menos la primera. El plegado está animado, así que se ve qué se mueve.',
		panels: 'El botón de la esquina superior izquierda del lienzo oculta y muestra el panel lateral. El que está bajo la barra de herramientas del lienzo hace lo mismo con el inspector, y solo aparece mientras hay algo seleccionado. Cuando un panel está visible, su botón sobresale del borde del panel como un marcapáginas. En una pantalla estrecha, como la de un móvil, los dos paneles empiezan ocultos y se abren sobre el lienzo de uno en uno, y el minimapa no se muestra; al añadir un componente se cierra el panel lateral para que veas dónde aparece.',
	},
	datapath: {
		title: 'Camino de datos',
		intro: 'El camino de datos se abre con el diseño de referencia: PC, memoria, registros de instrucción y de datos, banco de registros, extensión de signo, desplazamientos, ALU, control de la ALU, la unidad de control y los cables que los unen. Estos componentes están protegidos y no se pueden eliminar, pero sí mover, y sus cables se pueden volver a dibujar.',
		add: {
			title: 'Añadir componentes',
			intro: 'Arrastra un componente del panel **{app:sidebar.components}** al lienzo, o púlsalo para colocarlo en el centro de la vista. Puedes añadir:',
			items: [
				'multiplexores, de 2 a 16 entradas;',
				'constantes, con cualquier valor y anchura;',
				'las puertas lógicas AND, OR, NOT, NAND, NOR, XOR y XNOR, que trabajan con señales de 1 bit.',
			],
			after: 'Un componente nuevo queda seleccionado en cuanto aparece, así que su inspector se abre al momento.',
			figureAlt: 'Panel de componentes',
			caption: 'Componentes del camino de datos.',
		},
		select: {
			title: 'Seleccionar, mover y eliminar',
			items: [
				'Pulsa un componente o un cable para seleccionarlo. Pulsa en una zona vacía para quitar la selección.',
				'Mantén pulsada [[shift]] y arrastra sobre el lienzo para seleccionar varios elementos con un recuadro, o mantén [[mod]] al pulsar para añadir elementos a la selección. El recuadro también selecciona los codos de los cables que quedan dentro.',
				'Arrastra un componente para moverlo. Los componentes seleccionados se mueven juntos, con los cables que los unen y los codos seleccionados.',
				'Las posiciones se ajustan a la cuadrícula mientras **{app:sidebar.snapToGrid}** está activado. Mantén [[alt]] al arrastrar para colocar libremente un componente o un codo.',
				'Pulsa [[delete]] o [[backspace]], o usa el botón **{app:common.delete}** del inspector, para quitar la selección. Al eliminar un componente se eliminan también sus cables.',
			],
		},
		wires: {
			title: 'Dibujar cables',
			text: 'Los puertos son los puntos de los bordes de cada componente. Arrastra desde un puerto de salida hasta uno de entrada para dibujar un cable. Mientras dibujas, pulsa [[space]] para fijar un codo en el puntero y seguir en otra dirección. Las conexiones sin sentido se rechazan: una salida no puede conectarse a otra salida y la mayoría de las entradas aceptan un solo cable. Las entradas de los multiplexores aceptan dos, de modo que una entrada puede formarse uniendo buses, como los bits altos del PC y el campo de salto.',
			hover: 'Pasa el puntero por un puerto para ver su nombre, su anchura y si está bien conectado.',
		},
		bends: {
			title: 'Editar codos',
			intro: 'Selecciona un cable para mostrar sus codos:',
			items: [
				'arrastra un punto relleno para mover un codo;',
				'arrastra uno de los puntos huecos del centro de un tramo para crear un codo nuevo;',
				'haz clic derecho sobre un codo para eliminarlo;',
				'[[mod]] + clic sobre un codo lo añade a la selección o lo quita. Al arrastrar un codo seleccionado se mueven todos.',
			],
			after: 'Los codos de un cable también aparecen mientras está seleccionado uno de sus componentes.',
			figureAlt: 'Cable seleccionado con sus codos',
			caption: 'Cable seleccionado del registro B a un multiplexor.',
		},
		widths: {
			title: 'Anchuras de bus',
			text: 'Cada puerto muestra su anchura entre corchetes, por ejemplo `[32]`. Un cable transporta la anchura de la salida de la que parte, salvo que fijes una menor: selecciona el cable y cambia su anchura en el inspector, o usa la sección **{app:inspector.outgoingWires}** del componente.',
			errors: 'Una entrada que recibe un número de bits distinto del que espera, o que no está conectada, se dibuja en rojo. La sección **{app:inspector.inputs}** del inspector explica cada caso, por ejemplo «Recibe 16 de 32 bits».',
			figureAlt: 'Un cable de 16 bits hacia una entrada de 32, en rojo',
			caption: 'Un cable reducido a 16 bits hacia una entrada que espera 32.',
		},
		parts: {
			title: 'Constantes, puertas y registros',
			items: [
				'Las **constantes** tienen un valor y una anchura. El inspector avisa cuando el valor no cabe en la anchura.',
				'Las **puertas lógicas** tienen entradas y salida de 1 bit. **{app:inspector.flip}** pone las entradas a la derecha, lo que ayuda con cables que van de derecha a izquierda.',
				'**{app:inspector.rotate}** gira un multiplexor, una puerta o una constante un cuarto de vuelta a la derecha alrededor de su centro. Los puertos giran con el componente y los cables siguen conectados.',
				'El registro de datos de memoria y los registros A, B y Salida ALU pueden tener una **entrada de habilitación de escritura**: una entrada de control que decide cuándo se escribe el registro.',
			],
		},
		muxes: {
			title: 'Multiplexores',
			text: 'Usa los botones **−** y **+** del inspector para cambiar el número de entradas. La entrada de selección crece con ellas: 2 entradas necesitan 1 bit, 3 o 4 entradas necesitan 2 bits, hasta 4 bits para 16 entradas.',
			note: 'Si una señal de control llega a la entrada de selección, también se ensancha, y sus bits nuevos aparecen como columnas de la tabla de verdad. Las entradas que se quitan a un multiplexor pierden sus cables.',
			after: 'Las entradas de un multiplexor nuevo toman la anchura de los cables conectados a ellas, y su salida toma la anchura que comparten.',
			figureAlt: 'Inspector de un multiplexor',
			caption: 'Inspector de un multiplexor de tres entradas.',
		},
		signals: {
			title: 'Señales de control',
			text: 'Selecciona la unidad de control para ver sus señales de salida. Para añadir una, escribe su nombre y su anchura (de 1 a 32 bits) al final de la lista y pulsa **{app:common.add}**. Los nombres pueden tener letras, dígitos, espacios, guiones y guiones bajos, y no pueden repetirse.',
			after: 'Una señal nueva se convierte en una salida naranja de la unidad de control, lista para conectarse, y añade una columna por bit a la tabla de verdad. Las señales que añades se pueden renombrar, cambiar de anchura o eliminar desde la misma lista. Las señales de referencia mantienen su nombre; su anchura sigue a los multiplexores que controlan.',
			figureAlt: 'Señales de salida de la unidad de control',
			caption: 'Señales de salida de la unidad de control, con una señal nueva `{{newSignal}}`.',
		},
	},
	states: {
		title: 'Diagrama de estados',
		intro: 'El diagrama de estados es la máquina de Moore de la unidad de control. Se abre con los 10 estados del diseño de referencia: búsqueda de instrucción, decodificación, cálculo de la dirección de memoria, acceso a memoria, escritura del resultado, ejecución y finalización de las instrucciones de tipo R, salto condicional y salto incondicional.',
		figureAlt: 'Diagrama de estados de la unidad de control',
		caption: 'Cada estado muestra las salidas que cambian respecto a los estados que llevan a él.',
		edit: {
			title: 'Estados y transiciones',
			items: [
				'Añade un estado desde el panel **{app:sidebar.components}**. Recibe el número siguiente y una fila nueva en la tabla de verdad.',
				'Dibuja una transición desde el puerto inferior de un estado hasta el superior de otro. Sus codos se editan igual que los de los cables del camino de datos.',
				'Los estados que añades se pueden eliminar. Se elimina su fila y se renumeran los estados siguientes. Los estados de referencia están protegidos.',
			],
		},
		outputs: {
			title: 'Salidas de un estado',
			text: 'Dentro de cada estado, y en su inspector, aparecen las salidas de control cuyo valor cambia respecto a los estados que llevan a él. Cuando alguna de sus salidas aún no está definida en la tabla de verdad, el inspector lo indica. **{app:inspector.openInTable}** abre la tabla en esa fila, y **{app:inspector.showInDatapath}** muestra lo que hace el camino de datos en ese estado.',
		},
		inspectorAlt: 'Inspector del estado 2',
		inspectorCaption: 'Inspector del estado 2.',
	},
	tools: {
		title: 'Herramientas del panel lateral',
		intro: 'Debajo de los componentes, el panel lateral de los dos diagramas tiene secciones para ajustar el lienzo, encontrar elementos, comprobar el diseño y ordenarlo.',
		canvas: {
			title: '{app:sidebar.canvas}',
			items: [
				'**{app:sidebar.gridStyle}**: puntos, líneas o nada detrás del diagrama. **{app:sidebar.gridSize}**: 5 o 10 píxeles.',
				'**{app:sidebar.snapToGrid}** mantiene los componentes y los codos sobre la cuadrícula. Mantén [[alt]] al arrastrar para colocar uno libremente.',
				'**{app:sidebar.busWidths}** muestra u oculta las anchuras entre corchetes. **{app:sidebar.portNames}** muestra los nombres de los puertos siempre, solo bajo el puntero o nunca. Ambos están solo en el camino de datos.',
				'**{app:sidebar.minimap}** muestra u oculta el mapa general.',
				'**{app:sidebar.lockCanvas}** protege el diagrama mientras lo estudias o lo presentas: no se puede mover, conectar, añadir ni eliminar nada hasta que lo desbloquees, aquí o con el candado del lienzo.',
				'**{app:sidebar.resetSettings}** recupera los valores por defecto de esta sección.',
			],
			figureAlt: 'Sección Lienzo del panel lateral',
			caption: 'Ajustes del lienzo del camino de datos.',
		},
		view: {
			title: '{app:sidebar.view}',
			items: [
				'**{app:sidebar.zoom}** muestra el zoom actual, y **100 %** vuelve al tamaño real. La barra de herramientas de la esquina superior derecha del lienzo tiene los mismos botones, ajusta todo el diagrama y lo descarga como imagen.',
				'**{app:sidebar.fitSelection}** acerca la vista a los elementos seleccionados.',
				'**{app:sidebar.search}** encuentra componentes, señales de control y estados por su nombre; en el diagrama de estados también encuentra las salidas de cada estado. Elige un resultado con el ratón, o con las [[arrows]] e [[enter]], para seleccionarlo y llevarlo a la vista.',
			],
		},
		check: {
			title: '{app:sidebar.check}',
			text: 'Esta sección enumera los problemas del diagrama, y su título indica cuántos hay incluso cuando está plegada. En el camino de datos son entradas sin conectar o que reciben un número de bits distinto del que esperan. En el diagrama de estados son estados con salidas sin definir, sin ninguna transición de salida o a los que no se llega desde el estado 0. Pulsa un problema, o **{app:sidebar.nextProblem}**, para seleccionarlo y llevarlo a la vista.',
			figureAlt: 'Problemas de un multiplexor nuevo en la sección Comprobación',
			caption: 'Un multiplexor nuevo cuyas entradas aún no están conectadas.',
			highlight:
				'En el camino de datos, **{app:sidebar.highlight}** muestra lo que hace el camino de datos en un estado de la unidad de control. El valor de cada señal de control aparece junto a su salida, y destacan los cables de las señales activas y las entradas que elige cada multiplexor. Todo lo demás se atenúa. El inspector de un estado abre esta vista con **{app:inspector.showInDatapath}**.',
			highlightAlt: 'Camino de datos con el estado 0 resaltado',
			highlightCaption:
				'Estado 0, búsqueda de instrucción: lectura de memoria, escritura del IR y el camino que calcula PC + 4.',
		},
		align: {
			title: '{app:sidebar.align}',
			text: 'Selecciona dos o más componentes para alinear sus lados izquierdos, centros o lados derechos, o sus bordes superiores, centros o bordes inferiores. Con tres o más, los botones de distribuir los reparten a la misma distancia. Alinear es un paso del historial, como cualquier otro movimiento.',
		},
	},
	table: {
		title: 'Tabla de verdad',
		intro: 'La tabla de verdad tiene una fila por estado y una columna por cada bit de cada señal de control. Las señales de más de un bit se agrupan bajo su nombre, con el número de cada bit.',
		figureAlt: 'Primeras filas de la tabla de verdad',
		caption:
			'Las filas muestran el estado en binario y en decimal. Las celdas sombreadas tienen valores de referencia y están bloqueadas.',
		items: [
			'Pulsa una celda y escribe [[zero]], [[one]] o [[x]] (indiferente). El foco pasa a la celda siguiente, así que puedes completar una fila escribiendo seguido.',
			'Muévete entre celdas con las [[arrows]]. Borra el valor de una celda para dejarla sin definir.',
			'Los valores del diseño de referencia están bloqueados. Sus indiferentes se pueden cambiar, igual que todas las celdas de las filas y columnas que añadas.',
			'**{app:table.exportCsv}** descarga la tabla para usarla en una hoja de cálculo u otra herramienta.',
		],
	},
	history: {
		title: 'Deshacer y rehacer',
		intro: 'Cualquier cambio del proyecto se puede deshacer: componentes, cables, codos, propiedades, señales, estados, celdas de la tabla, e incluso importar o reiniciar un proyecto. Usa los botones de flecha de la barra superior o el teclado:',
		keys: ['[[mod]] + [[z]] deshace el último cambio.', '[[mod]] + [[y]] o [[mod]] + [[shift]] + [[z]] lo rehace.'],
		scope: 'El historial abarca las tres vistas a la vez, porque un cambio en una puede afectar a las demás. La descripción emergente de cada botón indica qué cambio deshará o rehará. Arrastrar un componente o un codo cuenta como un solo paso, igual que escribir un nombre o un valor en el inspector. Seleccionar elementos no es un cambio.',
		note: 'El historial guarda los últimos 100 cambios mientras la página está abierta. Empieza vacío al recargar la página; el proyecto en sí se conserva.',
		fields: 'Mientras escribes en un campo del inspector, estas teclas actúan sobre el texto del campo. En la tabla de verdad actúan sobre el proyecto.',
	},
	saving: {
		title: 'Guardar y compartir proyectos',
		items: [
			'Tu trabajo se **guarda automáticamente** en el navegador, así que sigue ahí cuando vuelves. Se guarda por navegador y dispositivo.',
			'**{app:sidebar.exportProject}** descarga el proyecto como archivo JSON: úsalo para tener una copia, pasar a otro ordenador o entregar un ejercicio.',
			'**{app:sidebar.importProject}** abre un archivo de proyecto. El archivo se comprueba antes de sustituir al proyecto actual.',
			'**{app:sidebar.resetProject}** vuelve al diseño de referencia tras pedir confirmación. Si lo hiciste por error, deshazlo.',
		],
		image: 'Para incluir un diagrama en una memoria, usa el botón de imagen de la barra de herramientas del lienzo: descarga el diagrama completo, cables incluidos, como imagen PNG.',
	},
	settings: {
		title: 'Idioma y tema',
		items: [
			'**{app:topBar.language}**: el menú con el globo de la barra superior ofrece inglés de Estados Unidos, español de España, catalán, alemán de Alemania, griego, francés de Francia, italiano, polaco, portugués de Portugal, ruso y chino en caracteres simplificados y tradicionales. El español usa los nombres de la edición española del libro; los demás idiomas mantienen los nombres de las señales de la edición en inglés.',
			'Un robot marca los idiomas traducidos automáticamente: todos salvo el inglés y el español.',
			'**Tema**: el botón junto al idioma alterna entre el tema del sistema, claro y oscuro.',
			'Los ajustes del lienzo se explican con las demás herramientas del panel lateral.',
		],
	},
	shortcuts: {
		title: 'Teclado y ratón',
		keysHeader: 'Teclas',
		actionHeader: 'Acción',
		mac: 'En un Mac, usa [[cmd]] en lugar de [[ctrl]] y [[option]] en lugar de [[alt]].',
	},
};
