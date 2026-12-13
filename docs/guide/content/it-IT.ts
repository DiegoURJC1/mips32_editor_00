import type { GuideContent } from './types';

/**
 * Italian (Italy) user guide, machine translated from `en-US.ts` (its cover says so, because the
 * language is marked `machineTranslated` in `src/i18n/types.ts`).
 */
export const itIT: GuideContent = {
	meta: {
		title: 'Guida per l’utente di Multiedit32',
		kind: 'Guida per l’utente',
	},
	samples: {
		newSignal: 'BranchNe',
	},
	cover: {
		goal: 'Un editor del processore MIPS32 multiciclo di Patterson e Hennessy: il suo datapath, la macchina a stati della sua unità di controllo e la tabella di verità dei segnali di controllo. Questa guida spiega a cosa serve l’applicazione e come svolgervi ogni operazione.',
		figureAlt: 'Il datapath multiciclo di riferimento in Multiedit32',
		credits:
			'Tesi di laurea di Diego Gil Luengo. Corso di laurea in Ingegneria dei Calcolatori, Universidad Rey Juan Carlos, 2024–2025. Online su diegourjc1.github.io/mips32_editor_00',
		machineTranslation:
			'Questa guida e l’interfaccia in questa lingua sono state tradotte automaticamente. In caso di dubbio, fa fede la guida in inglese.',
	},
	purpose: {
		title: 'A cosa serve Multiedit32',
		intro: 'Multiedit32 aiuta gli studenti di architettura dei calcolatori a capire ed estendere il processore MIPS32 multiciclo. L’esercizio tipico consiste nell’aggiungere una nuova istruzione. Servono nuovi percorsi nel datapath, nuovi segnali di controllo, nuovi stati nell’unità di controllo e nuove righe nella sua tabella di verità. Su carta è un lavoro lento, ed è facile ritrovarsi con un bus della larghezza sbagliata o con una tabella che non corrisponde più al diagramma.',
		views: 'L’applicazione parte dal progetto di riferimento del libro e mantiene coerenti le sue tre viste mentre lo modifichi:',
		viewList: [
			'Il **datapath** mostra i componenti e i fili che li collegano. Ogni ingresso controlla il numero di bit che riceve.',
			'Il **diagramma degli stati** è la macchina di Moore dell’unità di controllo. Ogni stato mostra le uscite di controllo che cambia.',
			'La **tabella di verità** elenca, per ogni stato, il valore di ogni bit di ogni segnale di controllo.',
		],
		consistency:
			'Una modifica in una vista si riflette nelle altre. Dare a un multiplexer un terzo ingresso allarga il suo segnale di selezione da 1 a 2 bit, il che aggiunge una colonna alla tabella di verità. Un nuovo stato aggiunge una riga. Un nuovo segnale di controllo aggiunge un’uscita all’unità di controllo e le sue colonne alla tabella.',
		note: 'Multiedit32 descrive un progetto; non simula istruzioni. Controlla che i bus combacino e che le viste siano coerenti, e lascia a te il ragionamento sul processore.',
		exerciseTitle: 'Un esercizio tipico',
		exerciseIntro: 'Per aggiungere un’istruzione al processore, di solito:',
		exerciseSteps: [
			'Individua i percorsi di cui l’istruzione ha bisogno e aggiungi i componenti e i fili al **datapath**, controllando che nessun ingresso diventi rosso.',
			'Aggiungi all’**unità di controllo** i segnali di cui hanno bisogno i nuovi componenti, e collegali.',
			'Aggiungi i nuovi **stati** e le loro transizioni al diagramma degli stati.',
			'Compila le nuove righe e colonne della **tabella di verità**.',
			'**{app:sidebar.exportProject}** il progetto per conservarlo o consegnarlo.',
		],
	},
	interface: {
		title: 'L’interfaccia',
		intro: 'La finestra ha una barra superiore, un pannello laterale con gli strumenti, la tela con il diagramma e, quando qualcosa è selezionato, l’ispettore a destra.',
		figureAlt: 'Multiedit32 con un multiplexer selezionato',
		legend: [
			'Schede delle viste: datapath, diagramma degli stati e tabella di verità.',
			'Annulla e ripeti. Il suggerimento indica la modifica.',
			'Menu della lingua, tema (sistema, chiaro o scuro), aiuto e informazioni sul progetto.',
			'Componenti del diagramma corrente.',
			'Impostazioni della tela: griglia, aggancio, etichette, minimappa e blocco.',
			'Vista: zoom, adattamento alla selezione e ricerca.',
			'Verifica: problemi del diagramma e, nel datapath, lo stato da evidenziare.',
			'Allineare e distribuire i componenti selezionati.',
			'Progetto: esportare, importare e ripristinare.',
			'Tela. Trascina una zona vuota per spostare la vista e usa la rotellina per lo zoom.',
			'Zoom, adattamento dell’intero diagramma e download come immagine PNG.',
			'Minimappa del diagramma, con le forme dei suoi componenti; trascinala per spostarti.',
			'Ispettore della selezione.',
		],
		folding:
			'Fai clic sul titolo di una sezione del pannello laterale per comprimerla o espanderla. L’applicazione ricorda quali sezioni sono compresse; nell’immagine, tutte tranne la prima. La compressione e l’espansione sono animate, così si vede cosa si sposta.',
		panels: 'Il pulsante nell’angolo in alto a sinistra della tela nasconde e mostra il pannello laterale. Quello sotto la barra degli strumenti della tela fa lo stesso con l’ispettore, e compare solo quando qualcosa è selezionato. Quando un pannello è visibile, il suo pulsante sporge dal bordo del pannello come un segnalibro. Su uno schermo stretto, come quello di un telefono, entrambi i pannelli partono nascosti e si aprono sopra la tela uno alla volta, e la minimappa non viene mostrata; aggiungendo un componente il pannello laterale si chiude, così vedi dove compare.',
	},
	datapath: {
		title: 'Datapath',
		intro: 'Il datapath si apre con il progetto di riferimento: PC, memoria, registri di istruzione e di dati, banco dei registri, estensione del segno, shift, ALU, controllo dell’ALU, l’unità di controllo e i fili che li collegano. Questi componenti sono protetti e non si possono eliminare, ma si possono spostare, e i loro fili si possono ridisegnare.',
		add: {
			title: 'Aggiungere componenti',
			intro: 'Trascina un componente dalla sezione **{app:sidebar.components}** sulla tela, oppure fai clic su di esso per metterlo al centro della vista. Puoi aggiungere:',
			items: [
				'multiplexer, da 2 a 16 ingressi;',
				'costanti, con qualsiasi valore e larghezza;',
				'le porte logiche AND, OR, NOT, NAND, NOR, XOR e XNOR, che lavorano su segnali da 1 bit.',
			],
			after: 'Un nuovo componente viene selezionato appena compare, quindi il suo ispettore si apre subito.',
			figureAlt: 'Sezione dei componenti',
			caption: 'Componenti del datapath.',
		},
		select: {
			title: 'Selezionare, spostare ed eliminare',
			items: [
				'Fai clic su un componente o su un filo per selezionarlo. Fai clic su una zona vuota per annullare la selezione.',
				'Tieni premuto [[shift]] e trascina sulla tela per selezionare più elementi con un riquadro, oppure tieni premuto [[mod]] mentre fai clic per aggiungere elementi alla selezione. Il riquadro seleziona anche le pieghe dei fili al suo interno.',
				'Trascina un componente per spostarlo. I componenti selezionati si spostano insieme, con i fili tra di loro e le pieghe selezionate.',
				'Le posizioni si agganciano alla griglia finché **{app:sidebar.snapToGrid}** è attivo. Tieni premuto [[alt]] durante il trascinamento per posizionare liberamente un componente o una piega.',
				'Premi [[delete]] o [[backspace]], oppure usa il pulsante **{app:common.delete}** dell’ispettore, per rimuovere la selezione. Eliminare un componente elimina anche i suoi fili.',
			],
		},
		wires: {
			title: 'Tracciare fili',
			text: 'Le porte sono i punti sui bordi di ogni componente. Trascina da una porta di uscita a una porta di ingresso per tracciare un filo. Mentre tracci, premi [[space]] per fissare una piega sotto il puntatore e proseguire in un’altra direzione. I collegamenti privi di senso vengono rifiutati: un’uscita non si può collegare a un’uscita, e la maggior parte degli ingressi accetta un solo filo. Gli ingressi dei multiplexer ne accettano due, quindi un ingresso si può costruire unendo bus, come i bit alti del PC e il campo di salto.',
			hover: 'Passa il puntatore su una porta per vederne il nome, la larghezza e se è collegata correttamente.',
		},
		bends: {
			title: 'Modificare le pieghe',
			intro: 'Seleziona un filo per mostrarne le pieghe:',
			items: [
				'trascina un punto pieno per spostare una piega;',
				'trascina uno dei punti vuoti a metà di un segmento per creare una nuova piega;',
				'fai clic destro su una piega per eliminarla;',
				'[[mod]] + clic su una piega la aggiunge alla selezione o la toglie. Trascinare una piega selezionata le sposta tutte.',
			],
			after: 'Le pieghe di un filo compaiono anche quando è selezionato uno dei suoi componenti.',
			figureAlt: 'Filo selezionato con le sue pieghe',
			caption: 'Filo selezionato dal registro B a un multiplexer.',
		},
		widths: {
			title: 'Larghezze dei bus',
			text: 'Ogni porta mostra la sua larghezza tra parentesi quadre, per esempio `[32]`. Un filo porta la larghezza dell’uscita da cui parte, a meno che tu non ne imposti una minore: seleziona il filo e cambia la sua larghezza nell’ispettore, oppure usa la sezione **{app:inspector.outgoingWires}** del componente.',
			errors: 'Un ingresso che riceve un numero di bit diverso da quello atteso, o che non è collegato, viene disegnato in rosso. La sezione **{app:inspector.inputs}** dell’ispettore spiega ogni caso, per esempio «Riceve 16 di 32 bit».',
			figureAlt: 'Un filo da 16 bit su un ingresso da 32 bit, in rosso',
			caption: 'Un filo ristretto a 16 bit su un ingresso che ne attende 32.',
		},
		parts: {
			title: 'Costanti, porte e registri',
			items: [
				'Le **costanti** hanno un valore e una larghezza. L’ispettore avvisa quando il valore non sta nella larghezza.',
				'Le **porte logiche** hanno ingressi e uscita da 1 bit. **{app:inspector.flip}** mette gli ingressi a destra, il che aiuta con i fili che vanno da destra a sinistra.',
				'**{app:inspector.rotate}** fa girare un multiplexer, una porta o una costante di un quarto di giro verso destra attorno al suo centro. Le porte girano con il componente e i fili restano collegati.',
				'Il registro dei dati di memoria e i registri A, B e ALUOut possono avere un **ingresso di abilitazione scrittura**: un ingresso di controllo che decide quando il registro viene scritto.',
			],
		},
		muxes: {
			title: 'Multiplexer',
			text: 'Usa i pulsanti **−** e **+** dell’ispettore per cambiare il numero di ingressi. L’ingresso di selezione cresce con essi: 2 ingressi richiedono 1 bit, 3 o 4 ingressi 2 bit, fino a 4 bit per 16 ingressi.',
			note: 'Se un segnale di controllo pilota l’ingresso di selezione, viene allargato anch’esso, e i suoi nuovi bit compaiono come colonne della tabella di verità. Gli ingressi rimossi da un multiplexer perdono i loro fili.',
			after: 'Gli ingressi di un nuovo multiplexer prendono la larghezza dei fili collegati, e la sua uscita la larghezza che hanno in comune.',
			figureAlt: 'Ispettore di un multiplexer',
			caption: 'Ispettore di un multiplexer a tre ingressi.',
		},
		signals: {
			title: 'Segnali di controllo',
			text: 'Seleziona l’unità di controllo per vederne i segnali di uscita. Per aggiungerne uno, scrivi il nome e la larghezza (da 1 a 32 bit) in fondo all’elenco e premi **{app:common.add}**. I nomi possono contenere lettere, cifre, spazi, trattini e trattini bassi, e devono essere unici.',
			after: 'Un nuovo segnale diventa un’uscita arancione dell’unità di controllo, pronta da collegare, e aggiunge una colonna per bit alla tabella di verità. I segnali che aggiungi si possono rinominare, ridimensionare o eliminare dallo stesso elenco. I segnali predefiniti mantengono il loro nome; la loro larghezza segue i multiplexer che pilotano.',
			figureAlt: 'Segnali di uscita dell’unità di controllo',
			caption: 'Segnali di uscita dell’unità di controllo, con un nuovo segnale `{{newSignal}}`.',
		},
	},
	states: {
		title: 'Diagramma degli stati',
		intro: 'Il diagramma degli stati è la macchina di Moore dell’unità di controllo. Si apre con i 10 stati del progetto di riferimento: prelievo dell’istruzione, decodifica, calcolo dell’indirizzo di memoria, accesso alla memoria, scrittura del risultato, esecuzione e completamento delle istruzioni di tipo R, salto condizionato e salto.',
		figureAlt: 'Diagramma degli stati dell’unità di controllo',
		caption: 'Ogni stato elenca le uscite che cambiano rispetto agli stati che vi portano.',
		edit: {
			title: 'Stati e transizioni',
			items: [
				'Aggiungi uno stato dalla sezione **{app:sidebar.components}**. Riceve il numero successivo e una nuova riga nella tabella di verità.',
				'Traccia una transizione dalla porta inferiore di uno stato alla porta superiore di un altro. Le sue pieghe si modificano come quelle dei fili del datapath.',
				'Gli stati che aggiungi si possono eliminare. La loro riga viene rimossa e gli stati successivi vengono rinumerati. Gli stati di riferimento sono protetti.',
			],
		},
		outputs: {
			title: 'Uscite di uno stato',
			text: 'Dentro ogni stato, e nel suo ispettore, vedi le uscite di controllo il cui valore cambia rispetto agli stati che vi portano. Quando alcune delle sue uscite non sono ancora definite nella tabella di verità, l’ispettore lo segnala. **{app:inspector.openInTable}** apre la tabella su quella riga, e **{app:inspector.showInDatapath}** mostra cosa fa il datapath in quello stato.',
		},
		inspectorAlt: 'Ispettore dello stato 2',
		inspectorCaption: 'Ispettore dello stato 2.',
	},
	tools: {
		title: 'Strumenti del pannello laterale',
		intro: 'Sotto i componenti, il pannello laterale di entrambi i diagrammi ha sezioni per regolare la tela, trovare elementi, verificare il progetto e metterlo in ordine.',
		canvas: {
			title: '{app:sidebar.canvas}',
			items: [
				'**{app:sidebar.gridStyle}**: punti, linee o niente dietro il diagramma. **{app:sidebar.gridSize}**: 5 o 10 pixel.',
				'**{app:sidebar.snapToGrid}** tiene componenti e pieghe sulla griglia. Tieni premuto [[alt]] durante il trascinamento per posizionarli liberamente.',
				'**{app:sidebar.busWidths}** mostra o nasconde le larghezze tra parentesi. **{app:sidebar.portNames}** mostra i nomi delle porte sempre, solo sotto il puntatore o mai. Entrambe le opzioni esistono solo nel datapath.',
				'**{app:sidebar.minimap}** mostra o nasconde la mappa d’insieme.',
				'**{app:sidebar.lockCanvas}** protegge il diagramma mentre lo studi o lo presenti: niente si può spostare, collegare, aggiungere o eliminare finché non lo sblocchi, qui o con il lucchetto sulla tela.',
				'**{app:sidebar.resetSettings}** ripristina i valori predefiniti di questa sezione.',
			],
			figureAlt: 'Sezione Tela del pannello laterale',
			caption: 'Impostazioni della tela del datapath.',
		},
		view: {
			title: '{app:sidebar.view}',
			items: [
				'**{app:sidebar.zoom}** mostra lo zoom attuale, e **100 %** torna alla dimensione reale. La barra degli strumenti in alto a destra della tela ha gli stessi pulsanti, adatta l’intero diagramma e lo scarica come immagine.',
				'**{app:sidebar.fitSelection}** ingrandisce gli elementi selezionati.',
				'**{app:sidebar.search}** trova componenti, segnali di controllo e stati per nome; nel diagramma degli stati trova anche le uscite di ogni stato. Scegli un risultato con il mouse, oppure con [[arrows]] e [[enter]], per selezionarlo e portarlo in vista.',
			],
		},
		check: {
			title: '{app:sidebar.check}',
			text: 'Questa sezione elenca i problemi del diagramma, e il suo titolo ne indica il numero anche quando è compressa. Nel datapath si tratta di ingressi non collegati o che ricevono un numero di bit diverso da quello atteso. Nel diagramma degli stati sono stati con uscite non definite, senza transizioni in uscita o non raggiungibili dallo stato 0. Fai clic su un problema, o su **{app:sidebar.nextProblem}**, per selezionarlo e portarlo in vista.',
			figureAlt: 'Problemi di un nuovo multiplexer nella sezione Verifica',
			caption: 'Un nuovo multiplexer i cui ingressi non sono ancora collegati.',
			highlight:
				'Nel datapath, **{app:sidebar.highlight}** mostra cosa fa il datapath in uno stato dell’unità di controllo. Il valore di ogni segnale di controllo compare accanto alla sua uscita, e i fili dei segnali attivi risaltano, come gli ingressi che ogni multiplexer seleziona. Tutto il resto sbiadisce. L’ispettore di uno stato apre questa vista con **{app:inspector.showInDatapath}**.',
			highlightAlt: 'Datapath con lo stato 0 evidenziato',
			highlightCaption:
				'Stato 0, prelievo dell’istruzione: lettura della memoria, scrittura dell’IR e il percorso che calcola PC + 4.',
		},
		align: {
			title: '{app:sidebar.align}',
			text: 'Seleziona due o più componenti per allinearne i lati sinistri, i centri o i lati destri, oppure i bordi superiori, i centri o i bordi inferiori. Con tre o più, i pulsanti di distribuzione li spaziano in modo uniforme. Allineare è un passo della cronologia, come qualsiasi altro spostamento.',
		},
	},
	table: {
		title: 'Tabella di verità',
		intro: 'La tabella di verità ha una riga per stato e una colonna per ogni bit di ogni segnale di controllo. I segnali più larghi di un bit sono raggruppati sotto il loro nome, con il numero di ogni bit.',
		figureAlt: 'Prime righe della tabella di verità',
		caption:
			'Le righe mostrano lo stato in binario e in decimale. Le celle ombreggiate contengono valori di riferimento e sono bloccate.',
		items: [
			'Fai clic su una cella e digita [[zero]], [[one]] o [[x]] (indifferente). Il focus passa alla cella successiva, così puoi compilare una riga digitando.',
			'Spostati tra le celle con le [[arrows]]. Cancella il valore di una cella per lasciarla non definita.',
			'I valori del progetto di riferimento sono bloccati. I suoi valori indifferenti si possono cambiare, così come ogni cella delle righe e delle colonne che aggiungi.',
			'**{app:table.exportCsv}** scarica la tabella per usarla in un foglio di calcolo o in un altro strumento.',
		],
	},
	history: {
		title: 'Annullare e ripetere',
		intro: 'Ogni modifica al progetto si può annullare: componenti, fili, pieghe, proprietà, segnali, stati, celle della tabella, e perfino l’importazione o il ripristino di un progetto. Usa i pulsanti a freccia della barra superiore o la tastiera:',
		keys: [
			'[[mod]] + [[z]] annulla l’ultima modifica.',
			'[[mod]] + [[y]] o [[mod]] + [[shift]] + [[z]] la ripete.',
		],
		scope: 'La cronologia copre le tre viste insieme, perché una modifica in una può influire sulle altre. Il suggerimento di ogni pulsante dice quale modifica annullerà o ripeterà. Trascinare un componente o una piega conta come un passo, così come digitare un nome o un valore nell’ispettore. Selezionare elementi non è una modifica.',
		note: 'La cronologia conserva le ultime 100 modifiche finché la pagina è aperta. Riparte vuota quando ricarichi la pagina; il progetto invece rimane.',
		fields: 'Mentre scrivi in un campo dell’ispettore, questi tasti agiscono sul testo del campo. Nella tabella di verità agiscono sul progetto.',
	},
	saving: {
		title: 'Salvare e condividere i progetti',
		items: [
			'Il tuo lavoro viene **salvato automaticamente** nel browser, quindi lo ritrovi quando torni. Viene conservato per browser e dispositivo.',
			'**{app:sidebar.exportProject}** scarica il progetto come file JSON: usalo per conservarne una copia, passare a un altro computer o consegnare un esercizio.',
			'**{app:sidebar.importProject}** apre un file di progetto. Il file viene controllato prima di sostituire il progetto corrente.',
			'**{app:sidebar.resetProject}** torna al progetto di riferimento dopo aver chiesto conferma. Se l’hai fatto per errore, annullalo.',
		],
		image: 'Per includere un diagramma in una relazione, usa il pulsante immagine della barra degli strumenti della tela: scarica l’intero diagramma, fili compresi, come immagine PNG.',
	},
	settings: {
		title: 'Lingua e tema',
		items: [
			'**{app:topBar.language}**: il menu con il globo nella barra superiore offre inglese americano, spagnolo di Spagna, catalano, tedesco di Germania, greco, francese di Francia, italiano, polacco, portoghese del Portogallo, russo e cinese in caratteri semplificati e tradizionali. Lo spagnolo usa i nomi dell’edizione spagnola del libro; le altre lingue mantengono i nomi dei segnali dell’edizione inglese.',
			'Un robot contrassegna le lingue tradotte automaticamente: tutte tranne l’inglese e lo spagnolo.',
			'**Tema**: il pulsante accanto alla lingua passa dal tema di sistema al chiaro e allo scuro.',
			'Le impostazioni della tela sono spiegate con gli altri strumenti del pannello laterale.',
		],
	},
	shortcuts: {
		title: 'Tastiera e mouse',
		keysHeader: 'Tasti',
		actionHeader: 'Azione',
		mac: 'Su un Mac, usa [[cmd]] al posto di [[ctrl]] e [[option]] al posto di [[alt]].',
	},
};
