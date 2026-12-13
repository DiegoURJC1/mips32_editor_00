import type { GuideContent } from './types';

/**
 * Catalan (Spain) user guide, machine translated from `en-US.ts` (its cover says so, because the
 * language is marked `machineTranslated` in `src/i18n/types.ts`).
 */
export const caES: GuideContent = {
	meta: {
		title: 'Guia d’ús de Multiedit32',
		kind: 'Guia d’ús',
	},
	samples: {
		newSignal: 'BranchNe',
	},
	cover: {
		goal: 'Un editor del processador MIPS32 multicicle de Patterson i Hennessy: el seu camí de dades, la màquina d’estats de la seva unitat de control i la taula de veritat dels senyals de control. Aquesta guia explica per a què serveix l’aplicació i com fer-hi cada tasca.',
		figureAlt: 'El camí de dades multicicle de referència a Multiedit32',
		credits:
			'Treball de fi de grau de Diego Gil Luengo. Grau en Enginyeria de Computadors, Universidad Rey Juan Carlos, 2024–2025. En línia a diegourjc1.github.io/mips32_editor_00',
		machineTranslation:
			'Aquesta guia i la interfície en aquesta llengua s’han traduït automàticament. En cas de dubte, la guia en anglès és la de referència.',
	},
	purpose: {
		title: 'Per a què serveix Multiedit32',
		intro: 'Multiedit32 ajuda els estudiants d’arquitectura de computadors a entendre i ampliar el processador MIPS32 multicicle. L’exercici habitual és afegir una instrucció nova. Això vol dir camins nous al camí de dades, senyals de control nous, estats nous a la unitat de control i files noves a la seva taula de veritat. Sobre paper és lent, i és fàcil acabar amb un bus d’amplada incorrecta o amb una taula que ja no coincideix amb el diagrama.',
		views: 'L’aplicació parteix del disseny de referència del llibre i en manté coherents les tres vistes mentre el modifiqueu:',
		viewList: [
			'El **camí de dades** mostra els components i els cables que els uneixen. Cada entrada comprova el nombre de bits que rep.',
			'El **diagrama d’estats** és la màquina de Moore de la unitat de control. Cada estat mostra les sortides de control que canvia.',
			'La **taula de veritat** recull, per a cada estat, el valor de cada bit de cada senyal de control.',
		],
		consistency:
			'Un canvi en una vista arriba a les altres. Donar a un multiplexor una tercera entrada amplia el seu senyal de selecció d’1 a 2 bits, cosa que afegeix una columna a la taula de veritat. Un estat nou afegeix una fila. Un senyal de control nou afegeix una sortida a la unitat de control i les seves columnes a la taula.',
		note: 'Multiedit32 descriu un disseny; no simula instruccions. Comprova que els busos encaixin i que les vistes concordin, i us deixa a vosaltres el raonament sobre el processador.',
		exerciseTitle: 'Un exercici típic',
		exerciseIntro: 'Per afegir una instrucció al processador, normalment:',
		exerciseSteps: [
			'Determineu quins camins necessita la instrucció i afegiu els components i els cables al **camí de dades**, comprovant que cap entrada no es torna vermella.',
			'Afegiu a la **unitat de control** els senyals que necessiten els components nous, i connecteu-los.',
			'Afegiu els **estats** nous i les seves transicions al diagrama d’estats.',
			'Ompliu les files i columnes noves de la **taula de veritat**.',
			'Feu servir **{app:sidebar.exportProject}** per conservar el projecte o lliurar-lo.',
		],
	},
	interface: {
		title: 'La interfície',
		intro: 'La finestra té una barra superior, un tauler lateral amb eines, el llenç amb el diagrama i, quan hi ha alguna cosa seleccionada, l’inspector a la dreta.',
		figureAlt: 'Multiedit32 amb un multiplexor seleccionat',
		legend: [
			'Pestanyes de les vistes: camí de dades, diagrama d’estats i taula de veritat.',
			'Desfer i refer. El rètol indica el canvi.',
			'Menú de llengua, tema (sistema, clar o fosc), ajuda i informació sobre el projecte.',
			'Components del diagrama actual.',
			'Configuració del llenç: quadrícula, ajust, etiquetes, minimapa i bloqueig.',
			'Vista: zoom, ajustar a la selecció i cerca.',
			'Comprovació: problemes del diagrama i, al camí de dades, l’estat que cal ressaltar.',
			'Alinear i distribuir els components seleccionats.',
			'Projecte: exportar, importar i restablir.',
			'Llenç. Arrossegueu una zona buida per desplaçar la vista i feu servir la roda del ratolí per al zoom.',
			'Zoom, ajustar tot el diagrama i baixar-lo com a imatge PNG.',
			'Minimapa del diagrama, amb la forma dels seus components; arrossegueu-hi per moure-us.',
			'Inspector de la selecció.',
		],
		folding:
			'Feu clic al títol d’una secció del tauler lateral per plegar-la o desplegar-la. L’aplicació recorda quines seccions estan plegades; a la imatge, totes menys la primera. El plegat està animat, de manera que es veu què es mou.',
		panels: 'El botó de l’angle superior esquerre del llenç amaga i mostra el tauler lateral. El que hi ha sota la barra d’eines del llenç fa el mateix amb l’inspector, i només apareix mentre hi ha alguna cosa seleccionada. Quan un tauler és visible, el seu botó sobresurt de la vora del tauler com un punt de llibre. En una pantalla estreta, com la d’un mòbil, els dos taulers comencen amagats i s’obren damunt del llenç d’un en un, i el minimapa no es mostra; en afegir un component, el tauler lateral es tanca perquè vegeu on apareix.',
	},
	datapath: {
		title: 'Camí de dades',
		intro: 'El camí de dades s’obre amb el disseny de referència: PC, memòria, registres d’instrucció i de dades, banc de registres, extensió de signe, desplaçaments, ALU, control de l’ALU, la unitat de control i els cables que els uneixen. Aquests components estan protegits i no es poden eliminar, però es poden moure, i els seus cables es poden tornar a dibuixar.',
		add: {
			title: 'Afegir components',
			intro: 'Arrossegueu un component de la secció **{app:sidebar.components}** al llenç, o feu-hi clic per col·locar-lo al centre de la vista. Podeu afegir:',
			items: [
				'multiplexors, de 2 a 16 entrades;',
				'constants, amb qualsevol valor i amplada;',
				'les portes lògiques AND, OR, NOT, NAND, NOR, XOR i XNOR, que treballen amb senyals d’1 bit.',
			],
			after: 'Un component nou queda seleccionat tan bon punt apareix, de manera que el seu inspector s’obre de seguida.',
			figureAlt: 'Secció de components',
			caption: 'Components del camí de dades.',
		},
		select: {
			title: 'Seleccionar, moure i eliminar',
			items: [
				'Feu clic en un component o un cable per seleccionar-lo. Feu clic en una zona buida per desfer la selecció.',
				'Mantingueu [[shift]] i arrossegueu pel llenç per seleccionar diversos elements amb un requadre, o mantingueu [[mod]] mentre feu clic per afegir elements a la selecció. El requadre també selecciona els colzes dels cables que hi ha a dins.',
				'Arrossegueu un component per moure’l. Els components seleccionats es mouen junts, amb els cables que els uneixen i els colzes seleccionats.',
				'Les posicions s’ajusten a la quadrícula mentre **{app:sidebar.snapToGrid}** està activat. Mantingueu [[alt]] mentre arrossegueu per col·locar lliurement un component o un colze.',
				'Premeu [[delete]] o [[backspace]], o feu servir el botó **{app:common.delete}** de l’inspector, per eliminar la selecció. Eliminar un component també n’elimina els cables.',
			],
		},
		wires: {
			title: 'Dibuixar cables',
			text: 'Els ports són els punts a les vores de cada component. Arrossegueu d’un port de sortida a un port d’entrada per dibuixar un cable. Mentre dibuixeu, premeu [[space]] per fixar un colze sota el punter i continuar en una altra direcció. Les connexions sense sentit es rebutgen: una sortida no es pot connectar a una sortida, i la majoria d’entrades accepten un sol cable. Les entrades dels multiplexors n’accepten dos, de manera que una entrada es pot formar unint busos, com els bits alts del PC i el camp de salt.',
			hover: 'Passeu el punter per sobre d’un port per veure’n el nom, l’amplada i si està ben connectat.',
		},
		bends: {
			title: 'Editar els colzes',
			intro: 'Seleccioneu un cable per mostrar-ne els colzes:',
			items: [
				'arrossegueu un punt ple per moure un colze;',
				'arrossegueu un dels punts buits del mig d’un tram per crear un colze nou;',
				'feu clic dret en un colze per eliminar-lo;',
				'[[mod]] + clic en un colze l’afegeix a la selecció o l’en treu. Arrossegar un colze seleccionat els mou tots.',
			],
			after: 'Els colzes d’un cable també apareixen quan hi ha seleccionat algun dels seus components.',
			figureAlt: 'Cable seleccionat amb els seus colzes',
			caption: 'Cable seleccionat del registre B a un multiplexor.',
		},
		widths: {
			title: 'Amplades de bus',
			text: 'Cada port mostra la seva amplada entre claudàtors, per exemple `[32]`. Un cable porta l’amplada de la sortida d’on surt, tret que n’hi poseu una de més petita: seleccioneu el cable i canvieu-ne l’amplada a l’inspector, o feu servir la secció **{app:inspector.outgoingWires}** del component.',
			errors: 'Una entrada que rep un nombre de bits diferent de l’esperat, o que no està connectada, es dibuixa en vermell. La secció **{app:inspector.inputs}** de l’inspector explica cada cas, per exemple «Rep 16 de 32 bits».',
			figureAlt: 'Un cable de 16 bits a una entrada de 32 bits, en vermell',
			caption: 'Un cable reduït a 16 bits a una entrada que n’espera 32.',
		},
		parts: {
			title: 'Constants, portes i registres',
			items: [
				'Les **constants** tenen un valor i una amplada. L’inspector avisa quan el valor no hi cap.',
				'Les **portes lògiques** tenen entrades i sortida d’1 bit. **{app:inspector.flip}** posa les entrades a la dreta, cosa que ajuda amb cables que van de dreta a esquerra.',
				'**{app:inspector.rotate}** fa girar un multiplexor, una porta o una constant un quart de volta cap a la dreta al voltant del seu centre. Els ports giren amb el component i els cables continuen connectats.',
				'El registre de dades de memòria i els registres A, B i ALUOut poden tenir una **entrada d’habilitació d’escriptura**: una entrada de control que decideix quan s’escriu el registre.',
			],
		},
		muxes: {
			title: 'Multiplexors',
			text: 'Feu servir els botons **−** i **+** de l’inspector per canviar el nombre d’entrades. L’entrada de selecció creix amb elles: 2 entrades necessiten 1 bit, 3 o 4 entrades en necessiten 2, fins a 4 bits per a 16 entrades.',
			note: 'Si un senyal de control governa l’entrada de selecció, també s’amplia, i els seus bits nous apareixen com a columnes de la taula de veritat. Les entrades que es treuen d’un multiplexor perden els seus cables.',
			after: 'Les entrades d’un multiplexor nou prenen l’amplada dels cables que s’hi connecten, i la seva sortida, l’amplada que comparteixen.',
			figureAlt: 'Inspector d’un multiplexor',
			caption: 'Inspector d’un multiplexor de tres entrades.',
		},
		signals: {
			title: 'Senyals de control',
			text: 'Seleccioneu la unitat de control per veure’n els senyals de sortida. Per afegir-ne un, escriviu-ne el nom i l’amplada (d’1 a 32 bits) al final de la llista i premeu **{app:common.add}**. Els noms poden contenir lletres, xifres, espais, guions i guions baixos, i han de ser únics.',
			after: 'Un senyal nou es converteix en una sortida taronja de la unitat de control, a punt per connectar, i afegeix una columna per bit a la taula de veritat. Els senyals que afegiu es poden reanomenar, redimensionar o eliminar des de la mateixa llista. Els senyals de referència mantenen el seu nom; la seva amplada segueix la dels multiplexors que governen.',
			figureAlt: 'Senyals de sortida de la unitat de control',
			caption: 'Senyals de sortida de la unitat de control, amb un senyal nou `{{newSignal}}`.',
		},
	},
	states: {
		title: 'Diagrama d’estats',
		intro: 'El diagrama d’estats és la màquina de Moore de la unitat de control. S’obre amb els 10 estats del disseny de referència: cerca de la instrucció, descodificació, càlcul de l’adreça de memòria, accés a memòria, escriptura del resultat, execució i finalització de les instruccions de tipus R, salt condicional i salt.',
		figureAlt: 'Diagrama d’estats de la unitat de control',
		caption: 'Cada estat mostra les sortides que canvien respecte als estats que hi porten.',
		edit: {
			title: 'Estats i transicions',
			items: [
				'Afegiu un estat des de la secció **{app:sidebar.components}**. Rep el número següent i una fila nova a la taula de veritat.',
				'Dibuixeu una transició del port inferior d’un estat al port superior d’un altre. Els seus colzes s’editen com els dels cables del camí de dades.',
				'Els estats que afegiu es poden eliminar. La seva fila desapareix i els estats següents es renumeren. Els estats de referència estan protegits.',
			],
		},
		outputs: {
			title: 'Sortides d’un estat',
			text: 'Dins de cada estat, i al seu inspector, veieu les sortides de control el valor de les quals canvia respecte als estats que hi porten. Quan algunes de les seves sortides encara no estan definides a la taula de veritat, l’inspector ho indica. **{app:inspector.openInTable}** obre la taula en aquesta fila, i **{app:inspector.showInDatapath}** mostra què fa el camí de dades en aquest estat.',
		},
		inspectorAlt: 'Inspector de l’estat 2',
		inspectorCaption: 'Inspector de l’estat 2.',
	},
	tools: {
		title: 'Eines del tauler lateral',
		intro: 'Sota els components, el tauler lateral de tots dos diagrames té seccions per ajustar el llenç, trobar elements, comprovar el disseny i endreçar-lo.',
		canvas: {
			title: '{app:sidebar.canvas}',
			items: [
				'**{app:sidebar.gridStyle}**: punts, línies o res darrere del diagrama. **{app:sidebar.gridSize}**: 5 o 10 píxels.',
				'**{app:sidebar.snapToGrid}** manté components i colzes a la quadrícula. Mantingueu [[alt]] mentre arrossegueu per col·locar-ne un lliurement.',
				'**{app:sidebar.busWidths}** mostra o amaga les amplades entre claudàtors. **{app:sidebar.portNames}** mostra els noms dels ports sempre, només sota el punter o mai. Totes dues opcions són només al camí de dades.',
				'**{app:sidebar.minimap}** mostra o amaga el mapa general.',
				'**{app:sidebar.lockCanvas}** protegeix el diagrama mentre l’estudieu o el presenteu: no es pot moure, connectar, afegir ni eliminar res fins que el desbloquegeu, aquí o amb el cadenat del llenç.',
				'**{app:sidebar.resetSettings}** restaura els valors per defecte d’aquesta secció.',
			],
			figureAlt: 'Secció Llenç del tauler lateral',
			caption: 'Configuració del llenç del camí de dades.',
		},
		view: {
			title: '{app:sidebar.view}',
			items: [
				'**{app:sidebar.zoom}** mostra el zoom actual, i **100 %** torna a la mida real. La barra d’eines de la part superior dreta del llenç té els mateixos botons, ajusta tot el diagrama i el baixa com a imatge.',
				'**{app:sidebar.fitSelection}** amplia els elements seleccionats.',
				'**{app:sidebar.search}** troba components, senyals de control i estats pel nom; al diagrama d’estats també troba les sortides de cada estat. Trieu un resultat amb el ratolí, o amb [[arrows]] i [[enter]], per seleccionar-lo i portar-lo a la vista.',
			],
		},
		check: {
			title: '{app:sidebar.check}',
			text: 'Aquesta secció llista els problemes del diagrama, i el seu títol indica quants n’hi ha fins i tot quan està plegada. Al camí de dades són entrades sense connectar o que reben un nombre de bits diferent de l’esperat. Al diagrama d’estats són estats amb sortides sense definir, sense cap transició de sortida o als quals no s’arriba des de l’estat 0. Feu clic en un problema, o a **{app:sidebar.nextProblem}**, per seleccionar-lo i portar-lo a la vista.',
			figureAlt: 'Problemes d’un multiplexor nou a la secció Comprovació',
			caption: 'Un multiplexor nou amb les entrades encara sense connectar.',
			highlight:
				'Al camí de dades, **{app:sidebar.highlight}** mostra què fa el camí de dades en un estat de la unitat de control. El valor de cada senyal de control apareix al costat de la seva sortida, i els cables dels senyals actius destaquen, igual que les entrades que tria cada multiplexor. Tota la resta s’esvaeix. L’inspector d’un estat obre aquesta vista amb **{app:inspector.showInDatapath}**.',
			highlightAlt: 'Camí de dades amb l’estat 0 ressaltat',
			highlightCaption:
				'Estat 0, cerca de la instrucció: lectura de memòria, escriptura de l’IR i el camí que calcula PC + 4.',
		},
		align: {
			title: '{app:sidebar.align}',
			text: 'Seleccioneu dos components o més per alinear-ne els costats esquerres, els centres o els costats drets, o bé les vores superiors, els centres o les vores inferiors. Amb tres o més, els botons de distribuir els espaien de manera uniforme. Alinear és un pas de l’historial, com qualsevol altre moviment.',
		},
	},
	table: {
		title: 'Taula de veritat',
		intro: 'La taula de veritat té una fila per estat i una columna per cada bit de cada senyal de control. Els senyals de més d’un bit s’agrupen sota el seu nom, amb el número de cada bit.',
		figureAlt: 'Primeres files de la taula de veritat',
		caption:
			'Les files mostren l’estat en binari i en decimal. Les cel·les ombrejades contenen valors de referència i estan bloquejades.',
		items: [
			'Feu clic en una cel·la i escriviu [[zero]], [[one]] o [[x]] (indiferent). El focus passa a la cel·la següent, de manera que podeu omplir una fila escrivint.',
			'Moveu-vos entre cel·les amb les [[arrows]]. Esborreu el valor d’una cel·la per deixar-la sense definir.',
			'Els valors del disseny de referència estan bloquejats. Els seus indiferents es poden canviar, igual que totes les cel·les de les files i columnes que afegiu.',
			'**{app:table.exportCsv}** baixa la taula per fer-la servir en un full de càlcul o en una altra eina.',
		],
	},
	history: {
		title: 'Desfer i refer',
		intro: 'Tots els canvis del projecte es poden desfer: components, cables, colzes, propietats, senyals, estats, cel·les de la taula, i fins i tot importar o restablir un projecte. Feu servir els botons de fletxa de la barra superior o el teclat:',
		keys: ['[[mod]] + [[z]] desfà l’últim canvi.', '[[mod]] + [[y]] o [[mod]] + [[shift]] + [[z]] el refà.'],
		scope: 'L’historial abasta les tres vistes alhora, perquè un canvi en una pot afectar les altres. El rètol de cada botó indica quin canvi desfarà o refarà. Arrossegar un component o un colze compta com un pas, i també escriure un nom o un valor a l’inspector. Seleccionar elements no és un canvi.',
		note: 'L’historial conserva els últims 100 canvis mentre la pàgina està oberta. Comença buit quan es recarrega la pàgina; el projecte, en canvi, es conserva.',
		fields: 'Mentre escriviu en un camp de l’inspector, aquestes tecles actuen sobre el text del camp. A la taula de veritat actuen sobre el projecte.',
	},
	saving: {
		title: 'Desar i compartir projectes',
		items: [
			'La vostra feina es **desa automàticament** al navegador, de manera que encara hi és quan hi torneu. Es guarda per navegador i dispositiu.',
			'**{app:sidebar.exportProject}** baixa el projecte com a fitxer JSON: feu-lo servir per guardar-ne una còpia, canviar d’ordinador o lliurar un exercici.',
			'**{app:sidebar.importProject}** obre un fitxer de projecte. El fitxer es comprova abans de substituir el projecte actual.',
			'**{app:sidebar.resetProject}** torna al disseny de referència després de demanar confirmació. Si ho heu fet per error, desfeu-ho.',
		],
		image: 'Per incloure un diagrama en un informe, feu servir el botó d’imatge de la barra d’eines del llenç: baixa tot el diagrama, cables inclosos, com a imatge PNG.',
	},
	settings: {
		title: 'Llengua i tema',
		items: [
			'**{app:topBar.language}**: el menú amb el globus de la barra superior ofereix anglès dels Estats Units, castellà d’Espanya, català, alemany d’Alemanya, grec, francès de França, italià, polonès, portuguès de Portugal, rus i xinès en caràcters simplificats i tradicionals. El castellà fa servir els noms de l’edició espanyola del llibre; les altres llengües mantenen els noms dels senyals de l’edició anglesa.',
			'Un robot marca les llengües traduïdes automàticament: totes menys l’anglès i el castellà.',
			'**Tema**: el botó al costat de la llengua alterna entre el tema del sistema, el clar i el fosc.',
			'La configuració del llenç s’explica amb les altres eines del tauler lateral.',
		],
	},
	shortcuts: {
		title: 'Teclat i ratolí',
		keysHeader: 'Tecles',
		actionHeader: 'Acció',
		mac: 'En un Mac, feu servir [[cmd]] en lloc de [[ctrl]] i [[option]] en lloc d’[[alt]].',
	},
};
