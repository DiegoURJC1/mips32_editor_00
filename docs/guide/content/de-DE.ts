import type { GuideContent } from './types';

/**
 * German (Germany) user guide, machine translated from `en-US.ts` (its cover says so, because the
 * language is marked `machineTranslated` in `src/i18n/types.ts`).
 */
export const deDE: GuideContent = {
	meta: {
		title: 'Multiedit32-Benutzerhandbuch',
		kind: 'Benutzerhandbuch',
	},
	samples: {
		newSignal: 'BranchNe',
	},
	cover: {
		goal: 'Ein Editor für den Mehrzyklus-MIPS32-Prozessor von Patterson und Hennessy: seinen Datenpfad, den Zustandsautomaten seines Steuerwerks und die Wahrheitstabelle der Steuersignale. Dieses Handbuch erklärt, wofür die Anwendung gedacht ist und wie man jede Aufgabe darin erledigt.',
		figureAlt: 'Der Mehrzyklus-Referenzdatenpfad in Multiedit32',
		credits:
			'Abschlussarbeit von Diego Gil Luengo. Studiengang Technische Informatik, Universidad Rey Juan Carlos, 2024–2025. Online unter diegourjc1.github.io/mips32_editor_00',
		machineTranslation:
			'Dieses Handbuch und die Oberfläche in dieser Sprache wurden maschinell übersetzt. Im Zweifel gilt das englische Handbuch.',
	},
	purpose: {
		title: 'Wofür Multiedit32 gedacht ist',
		intro: 'Multiedit32 hilft Studierenden der Rechnerarchitektur, den Mehrzyklus-MIPS32-Prozessor zu verstehen und zu erweitern. Die übliche Übung besteht darin, einen neuen Befehl hinzuzufügen. Dafür braucht es neue Wege im Datenpfad, neue Steuersignale, neue Zustände im Steuerwerk und neue Zeilen in seiner Wahrheitstabelle. Auf Papier ist das mühsam, und schnell hat man einen Bus mit falscher Breite oder eine Tabelle, die nicht mehr zum Diagramm passt.',
		views: 'Die Anwendung geht vom Referenzentwurf des Buches aus und hält seine drei Ansichten konsistent, während Sie ihn ändern:',
		viewList: [
			'Der **Datenpfad** zeigt die Komponenten und die Leitungen zwischen ihnen. Jeder Eingang prüft die Anzahl der Bits, die er erhält.',
			'Das **Zustandsdiagramm** ist der Moore-Automat des Steuerwerks. Jeder Zustand zeigt die Steuerausgänge, die er ändert.',
			'Die **Wahrheitstabelle** führt für jeden Zustand den Wert jedes Bits jedes Steuersignals auf.',
		],
		consistency:
			'Eine Änderung in einer Ansicht wirkt sich auf die anderen aus. Bekommt ein Multiplexer einen dritten Eingang, wird sein Auswahlsignal von 1 auf 2 Bit verbreitert, was der Wahrheitstabelle eine Spalte hinzufügt. Ein neuer Zustand fügt eine Zeile hinzu. Ein neues Steuersignal fügt dem Steuerwerk einen Ausgang und der Tabelle seine Spalten hinzu.',
		note: 'Multiedit32 beschreibt einen Entwurf; es simuliert keine Befehle. Es prüft, dass die Busse passen und die Ansichten übereinstimmen, und überlässt das Nachdenken über den Prozessor Ihnen.',
		exerciseTitle: 'Eine typische Übung',
		exerciseIntro: 'Um dem Prozessor einen Befehl hinzuzufügen, gehen Sie üblicherweise so vor:',
		exerciseSteps: [
			'Ermitteln Sie, welche Wege der Befehl braucht, und fügen Sie dem **Datenpfad** die Komponenten und Leitungen hinzu; achten Sie darauf, dass kein Eingang rot wird.',
			'Fügen Sie dem **Steuerwerk** die Signale hinzu, die die neuen Komponenten brauchen, und verdrahten Sie sie.',
			'Fügen Sie dem Zustandsdiagramm die neuen **Zustände** und ihre Übergänge hinzu.',
			'Füllen Sie die neuen Zeilen und Spalten der **Wahrheitstabelle** aus.',
			'**{app:sidebar.exportProject}** Sie das Projekt, um es aufzubewahren oder abzugeben.',
		],
	},
	interface: {
		title: 'Die Oberfläche',
		intro: 'Das Fenster hat eine obere Leiste, eine Seitenleiste mit Werkzeugen, die Zeichenfläche mit dem Diagramm und, wenn etwas ausgewählt ist, rechts den Inspektor.',
		figureAlt: 'Multiedit32 mit einem ausgewählten Multiplexer',
		legend: [
			'Ansichts-Reiter: Datenpfad, Zustandsdiagramm und Wahrheitstabelle.',
			'Rückgängig und Wiederholen. Der Tooltip nennt die Änderung.',
			'Sprachmenü, Design (System, hell oder dunkel), Hilfe und Informationen zum Projekt.',
			'Komponenten des aktuellen Diagramms.',
			'Einstellungen der Zeichenfläche: Raster, Einrasten, Beschriftungen, Minikarte und Sperre.',
			'Ansicht: Zoom, Auswahl einpassen und Suche.',
			'Prüfung: Probleme des Diagramms und, im Datenpfad, der hervorzuhebende Zustand.',
			'Ausgewählte Komponenten ausrichten und verteilen.',
			'Projekt: exportieren, importieren und zurücksetzen.',
			'Zeichenfläche. Ziehen Sie eine leere Stelle, um zu verschieben, und zoomen Sie mit dem Mausrad.',
			'Zoom, ganzes Diagramm einpassen und als PNG-Bild herunterladen.',
			'Minikarte des Diagramms mit den Umrissen seiner Komponenten; ziehen Sie darin, um sich zu bewegen.',
			'Inspektor der Auswahl.',
		],
		folding:
			'Klicken Sie auf den Titel eines Abschnitts der Seitenleiste, um ihn ein- oder auszuklappen. Die Anwendung merkt sich, welche Abschnitte eingeklappt sind; im Bild alle außer dem ersten. Das Ein- und Ausklappen ist animiert, sodass man sieht, was sich bewegt.',
		panels: 'Die Schaltfläche in der linken oberen Ecke der Zeichenfläche blendet die Seitenleiste aus und ein. Die Schaltfläche unter der Werkzeugleiste der Zeichenfläche tut dasselbe mit dem Inspektor und erscheint nur, solange etwas ausgewählt ist. Ist eine Leiste eingeblendet, ragt ihre Schaltfläche wie ein Lesezeichen über den Rand der Leiste hinaus. Auf einem schmalen Bildschirm, etwa einem Handy, sind beide Leisten zunächst ausgeblendet und öffnen sich einzeln über der Zeichenfläche, und die Minikarte wird nicht angezeigt; beim Hinzufügen einer Komponente schließt sich die Seitenleiste, damit Sie sehen, wo sie landet.',
	},
	datapath: {
		title: 'Datenpfad',
		intro: 'Der Datenpfad öffnet sich mit dem Referenzentwurf: PC, Speicher, Befehls- und Datenregister, Registersatz, Vorzeichenerweiterung, Schiebeeinheiten, ALU, ALU-Steuerung, das Steuerwerk und die Leitungen zwischen ihnen. Diese Komponenten sind geschützt und lassen sich nicht löschen, aber verschieben, und ihre Leitungen lassen sich neu zeichnen.',
		add: {
			title: 'Komponenten hinzufügen',
			intro: 'Ziehen Sie eine Komponente aus dem Abschnitt **{app:sidebar.components}** auf die Zeichenfläche, oder klicken Sie darauf, um sie in die Mitte der Ansicht zu setzen. Sie können hinzufügen:',
			items: [
				'Multiplexer mit 2 bis 16 Eingängen;',
				'Konstanten mit beliebigem Wert und beliebiger Breite;',
				'die Logikgatter AND, OR, NOT, NAND, NOR, XOR und XNOR, die mit 1-Bit-Signalen arbeiten.',
			],
			after: 'Eine neue Komponente wird ausgewählt, sobald sie erscheint, sodass sich ihr Inspektor sofort öffnet.',
			figureAlt: 'Komponentenabschnitt',
			caption: 'Komponenten des Datenpfads.',
		},
		select: {
			title: 'Auswählen, verschieben und löschen',
			items: [
				'Klicken Sie auf eine Komponente oder Leitung, um sie auszuwählen. Ein Klick auf eine leere Stelle hebt die Auswahl auf.',
				'Halten Sie [[shift]] gedrückt und ziehen Sie auf der Zeichenfläche, um mehrere Elemente mit einem Rahmen auszuwählen, oder halten Sie [[mod]] beim Klicken, um Elemente zur Auswahl hinzuzufügen. Der Rahmen wählt auch die Knickpunkte der Leitungen darin aus.',
				'Ziehen Sie eine Komponente, um sie zu verschieben. Ausgewählte Komponenten bewegen sich gemeinsam, zusammen mit den Leitungen zwischen ihnen und den ausgewählten Knickpunkten.',
				'Positionen rasten am Raster ein, solange **{app:sidebar.snapToGrid}** aktiv ist. Halten Sie beim Ziehen [[alt]], um eine Komponente oder einen Knickpunkt frei zu platzieren.',
				'Drücken Sie [[delete]] oder [[backspace]] oder verwenden Sie die Schaltfläche **{app:common.delete}** des Inspektors, um die Auswahl zu entfernen. Beim Löschen einer Komponente werden auch ihre Leitungen gelöscht.',
			],
		},
		wires: {
			title: 'Leitungen zeichnen',
			text: 'Anschlüsse sind die Punkte an den Rändern jeder Komponente. Ziehen Sie von einem Ausgang zu einem Eingang, um eine Leitung zu zeichnen. Drücken Sie während des Zeichnens [[space]], um am Zeiger einen Knickpunkt zu setzen und in eine andere Richtung weiterzuzeichnen. Sinnlose Verbindungen werden abgelehnt: Ein Ausgang kann nicht mit einem Ausgang verbunden werden, und die meisten Eingänge nehmen nur eine Leitung an. Multiplexer-Eingänge nehmen zwei an, sodass sich ein Eingang aus zusammengefügten Bussen bilden lässt, etwa aus den oberen Bits des PC und dem Sprungfeld.',
			hover: 'Bewegen Sie den Zeiger über einen Anschluss, um seinen Namen, seine Breite und seinen Anschlussstatus zu sehen.',
		},
		bends: {
			title: 'Knickpunkte bearbeiten',
			intro: 'Wählen Sie eine Leitung aus, um ihre Knickpunkte anzuzeigen:',
			items: [
				'Ziehen Sie einen gefüllten Punkt, um einen Knickpunkt zu verschieben;',
				'ziehen Sie einen der hohlen Punkte in der Mitte eines Abschnitts, um einen neuen Knickpunkt zu erzeugen;',
				'klicken Sie mit der rechten Maustaste auf einen Knickpunkt, um ihn zu entfernen;',
				'[[mod]] + Klick auf einen Knickpunkt nimmt ihn in die Auswahl auf oder entfernt ihn daraus. Das Ziehen eines ausgewählten Knickpunkts bewegt alle.',
			],
			after: 'Die Knickpunkte einer Leitung erscheinen auch, wenn eine ihrer Komponenten ausgewählt ist.',
			figureAlt: 'Ausgewählte Leitung mit ihren Knickpunkten',
			caption: 'Ausgewählte Leitung von Register B zu einem Multiplexer.',
		},
		widths: {
			title: 'Busbreiten',
			text: 'Jeder Anschluss zeigt seine Breite in eckigen Klammern, zum Beispiel `[32]`. Eine Leitung führt die Breite des Ausgangs, von dem sie ausgeht, es sei denn, Sie legen eine kleinere fest: Wählen Sie die Leitung aus und ändern Sie ihre Breite im Inspektor, oder verwenden Sie den Abschnitt **{app:inspector.outgoingWires}** der Komponente.',
			errors: 'Ein Eingang, der eine andere Anzahl Bits erhält als erwartet oder nicht angeschlossen ist, wird rot gezeichnet. Der Abschnitt **{app:inspector.inputs}** des Inspektors erklärt jeden Fall, zum Beispiel „Erhält 16 von 32 Bit“.',
			figureAlt: 'Eine 16-Bit-Leitung an einem 32-Bit-Eingang, rot',
			caption: 'Eine auf 16 Bit verengte Leitung an einem Eingang, der 32 erwartet.',
		},
		parts: {
			title: 'Konstanten, Gatter und Register',
			items: [
				'**Konstanten** haben einen Wert und eine Breite. Der Inspektor warnt, wenn der Wert nicht in die Breite passt.',
				'**Logikgatter** haben 1-Bit-Eingänge und einen 1-Bit-Ausgang. **{app:inspector.flip}** setzt die Eingänge nach rechts, was bei Leitungen hilft, die von rechts nach links verlaufen.',
				'**{app:inspector.rotate}** dreht einen Multiplexer, ein Gatter oder eine Konstante um eine Vierteldrehung nach rechts um ihren Mittelpunkt. Die Anschlüsse drehen sich mit der Komponente, und die Leitungen bleiben verbunden.',
				'Das Speicherdatenregister und die Register A, B und ALUOut können einen **Schreibfreigabe-Eingang** erhalten: einen Steuereingang, der entscheidet, wann das Register beschrieben wird.',
			],
		},
		muxes: {
			title: 'Multiplexer',
			text: 'Mit den Schaltflächen **−** und **+** des Inspektors ändern Sie die Anzahl der Eingänge. Der Auswahleingang wächst mit: 2 Eingänge brauchen 1 Bit, 3 oder 4 Eingänge 2 Bit, bis zu 4 Bit für 16 Eingänge.',
			note: 'Steuert ein Steuersignal den Auswahleingang, wird es ebenfalls verbreitert, und seine neuen Bits erscheinen als Spalten der Wahrheitstabelle. Von einem Multiplexer entfernte Eingänge verlieren ihre Leitungen.',
			after: 'Die Eingänge eines neuen Multiplexers übernehmen die Breite der an sie angeschlossenen Leitungen, und sein Ausgang die Breite, die sie gemeinsam haben.',
			figureAlt: 'Inspektor eines Multiplexers',
			caption: 'Inspektor eines Multiplexers mit drei Eingängen.',
		},
		signals: {
			title: 'Steuersignale',
			text: 'Wählen Sie das Steuerwerk aus, um seine Ausgangssignale zu sehen. Um eines hinzuzufügen, geben Sie am Ende der Liste Namen und Breite (1 bis 32 Bit) ein und drücken Sie **{app:common.add}**. Namen dürfen Buchstaben, Ziffern, Leerzeichen, Bindestriche und Unterstriche enthalten und müssen eindeutig sein.',
			after: 'Ein neues Signal wird zu einem orangefarbenen Ausgang des Steuerwerks, bereit zum Verdrahten, und fügt der Wahrheitstabelle eine Spalte pro Bit hinzu. Hinzugefügte Signale lassen sich in derselben Liste umbenennen, in der Breite ändern oder löschen. Eingebaute Signale behalten ihre Namen; ihre Breite folgt den Multiplexern, die sie steuern.',
			figureAlt: 'Ausgangssignale des Steuerwerks',
			caption: 'Ausgangssignale des Steuerwerks mit einem neuen Signal `{{newSignal}}`.',
		},
	},
	states: {
		title: 'Zustandsdiagramm',
		intro: 'Das Zustandsdiagramm ist der Moore-Automat des Steuerwerks. Es öffnet sich mit den 10 Zuständen des Referenzentwurfs: Befehl holen, Dekodieren, Berechnung der Speicheradresse, Speicherzugriff, Zurückschreiben, Ausführung und Abschluss von R-Typ-Befehlen, Verzweigung und Sprung.',
		figureAlt: 'Zustandsdiagramm des Steuerwerks',
		caption: 'Jeder Zustand führt die Ausgänge auf, die sich gegenüber den Zuständen ändern, die zu ihm führen.',
		edit: {
			title: 'Zustände und Übergänge',
			items: [
				'Fügen Sie einen Zustand aus dem Abschnitt **{app:sidebar.components}** hinzu. Er erhält die nächste Nummer und eine neue Zeile in der Wahrheitstabelle.',
				'Zeichnen Sie einen Übergang vom unteren Anschluss eines Zustands zum oberen Anschluss eines anderen. Seine Knickpunkte werden wie die der Datenpfad-Leitungen bearbeitet.',
				'Hinzugefügte Zustände lassen sich löschen. Ihre Zeile wird entfernt und die folgenden Zustände werden neu nummeriert. Die Referenzzustände sind geschützt.',
			],
		},
		outputs: {
			title: 'Ausgänge eines Zustands',
			text: 'In jedem Zustand und in seinem Inspektor sehen Sie die Steuerausgänge, deren Wert sich gegenüber den Zuständen ändert, die zu ihm führen. Sind einige seiner Ausgänge in der Wahrheitstabelle noch nicht festgelegt, weist der Inspektor darauf hin. **{app:inspector.openInTable}** öffnet die Tabelle in dieser Zeile, und **{app:inspector.showInDatapath}** zeigt, was der Datenpfad in diesem Zustand tut.',
		},
		inspectorAlt: 'Inspektor von Zustand 2',
		inspectorCaption: 'Inspektor von Zustand 2.',
	},
	tools: {
		title: 'Werkzeuge der Seitenleiste',
		intro: 'Unter den Komponenten hat die Seitenleiste beider Diagramme Abschnitte, um die Zeichenfläche einzustellen, Dinge zu finden, den Entwurf zu prüfen und ihn aufzuräumen.',
		canvas: {
			title: '{app:sidebar.canvas}',
			items: [
				'**{app:sidebar.gridStyle}**: Punkte, Linien oder nichts hinter dem Diagramm. **{app:sidebar.gridSize}**: 5 oder 10 Pixel.',
				'**{app:sidebar.snapToGrid}** hält Komponenten und Knickpunkte auf dem Raster. Halten Sie beim Ziehen [[alt]], um sie frei zu platzieren.',
				'**{app:sidebar.busWidths}** blendet die Breiten in Klammern ein oder aus. **{app:sidebar.portNames}** zeigt die Namen der Anschlüsse immer, nur unter dem Zeiger oder nie. Beides gibt es nur im Datenpfad.',
				'**{app:sidebar.minimap}** blendet die Übersichtskarte ein oder aus.',
				'**{app:sidebar.lockCanvas}** schützt das Diagramm, während Sie es studieren oder präsentieren: Nichts lässt sich verschieben, verbinden, hinzufügen oder löschen, bis Sie es entsperren, hier oder mit dem Schloss auf der Zeichenfläche.',
				'**{app:sidebar.resetSettings}** stellt die Standardwerte dieses Abschnitts wieder her.',
			],
			figureAlt: 'Abschnitt Zeichenfläche der Seitenleiste',
			caption: 'Einstellungen der Zeichenfläche im Datenpfad.',
		},
		view: {
			title: '{app:sidebar.view}',
			items: [
				'**{app:sidebar.zoom}** zeigt den aktuellen Zoom, und **100 %** kehrt zur tatsächlichen Größe zurück. Die Werkzeugleiste oben rechts auf der Zeichenfläche hat dieselben Schaltflächen, passt das ganze Diagramm ein und lädt es als Bild herunter.',
				'**{app:sidebar.fitSelection}** zoomt auf die ausgewählten Elemente.',
				'**{app:sidebar.search}** findet Komponenten, Steuersignale und Zustände nach Namen; im Zustandsdiagramm findet sie auch die Ausgänge jedes Zustands. Wählen Sie ein Ergebnis mit der Maus oder mit [[arrows]] und [[enter]], um es auszuwählen und in den Blick zu holen.',
			],
		},
		check: {
			title: '{app:sidebar.check}',
			text: 'Dieser Abschnitt listet die Probleme des Diagramms auf, und sein Titel zeigt ihre Anzahl auch im eingeklappten Zustand. Im Datenpfad sind das Eingänge, die nicht angeschlossen sind oder eine andere Anzahl Bits erhalten als erwartet. Im Zustandsdiagramm sind es Zustände mit nicht festgelegten Ausgängen, ohne ausgehenden Übergang oder solche, die von Zustand 0 aus nicht erreichbar sind. Klicken Sie auf ein Problem oder auf **{app:sidebar.nextProblem}**, um es auszuwählen und in den Blick zu holen.',
			figureAlt: 'Probleme eines neuen Multiplexers im Abschnitt Prüfung',
			caption: 'Ein neuer Multiplexer, dessen Eingänge noch nicht angeschlossen sind.',
			highlight:
				'Im Datenpfad zeigt **{app:sidebar.highlight}**, was der Datenpfad in einem Zustand des Steuerwerks tut. Der Wert jedes Steuersignals erscheint neben seinem Ausgang, und die Leitungen der aktiven Signale treten hervor, ebenso wie die Eingänge, die jeder Multiplexer auswählt. Alles andere wird blass. Der Inspektor eines Zustands öffnet diese Ansicht mit **{app:inspector.showInDatapath}**.',
			highlightAlt: 'Datenpfad mit hervorgehobenem Zustand 0',
			highlightCaption:
				'Zustand 0, Befehl holen: Speicher lesen, IR schreiben und der Weg, der PC + 4 berechnet.',
		},
		align: {
			title: '{app:sidebar.align}',
			text: 'Wählen Sie zwei oder mehr Komponenten aus, um ihre linken Seiten, Mitten oder rechten Seiten bzw. ihre Oberkanten, Mitten oder Unterkanten auszurichten. Ab drei Komponenten verteilen die Verteilen-Schaltflächen sie gleichmäßig. Das Ausrichten ist wie jede andere Verschiebung ein Schritt des Verlaufs.',
		},
	},
	table: {
		title: 'Wahrheitstabelle',
		intro: 'Die Wahrheitstabelle hat eine Zeile pro Zustand und eine Spalte pro Bit jedes Steuersignals. Signale, die breiter als ein Bit sind, werden unter ihrem Namen gruppiert, mit der Nummer jedes Bits.',
		figureAlt: 'Erste Zeilen der Wahrheitstabelle',
		caption:
			'Die Zeilen zeigen den Zustand binär und dezimal. Schattierte Zellen enthalten Referenzwerte und sind gesperrt.',
		items: [
			'Klicken Sie auf eine Zelle und tippen Sie [[zero]], [[one]] oder [[x]] (beliebig). Der Fokus springt zur nächsten Zelle, sodass Sie eine Zeile durch Tippen ausfüllen können.',
			'Wechseln Sie mit den [[arrows]] zwischen den Zellen. Löschen Sie den Wert einer Zelle, um sie unbestimmt zu lassen.',
			'Werte des Referenzentwurfs sind gesperrt. Seine beliebigen Werte lassen sich ändern, ebenso jede Zelle der Zeilen und Spalten, die Sie hinzufügen.',
			'**{app:table.exportCsv}** lädt die Tabelle zur Verwendung in einer Tabellenkalkulation oder einem anderen Werkzeug herunter.',
		],
	},
	history: {
		title: 'Rückgängig und Wiederholen',
		intro: 'Jede Änderung am Projekt lässt sich rückgängig machen: Komponenten, Leitungen, Knickpunkte, Eigenschaften, Signale, Zustände, Tabellenzellen und sogar das Importieren oder Zurücksetzen eines Projekts. Verwenden Sie die Pfeilschaltflächen der oberen Leiste oder die Tastatur:',
		keys: [
			'[[mod]] + [[z]] macht die letzte Änderung rückgängig.',
			'[[mod]] + [[y]] oder [[mod]] + [[shift]] + [[z]] stellt sie wieder her.',
		],
		scope: 'Der Verlauf umfasst die drei Ansichten gemeinsam, weil eine Änderung in einer die anderen betreffen kann. Der Tooltip jeder Schaltfläche sagt, welche Änderung sie rückgängig macht oder wiederholt. Das Ziehen einer Komponente oder eines Knickpunkts zählt als ein Schritt, ebenso das Eintippen eines Namens oder Werts im Inspektor. Das Auswählen von Elementen ist keine Änderung.',
		note: 'Der Verlauf behält die letzten 100 Änderungen, solange die Seite geöffnet ist. Nach dem Neuladen der Seite beginnt er leer; das Projekt selbst bleibt erhalten.',
		fields: 'Während Sie in einem Feld des Inspektors tippen, wirken diese Tasten auf den Text des Feldes. In der Wahrheitstabelle wirken sie auf das Projekt.',
	},
	saving: {
		title: 'Projekte speichern und weitergeben',
		items: [
			'Ihre Arbeit wird **automatisch im Browser gespeichert**, sodass sie noch da ist, wenn Sie zurückkommen. Sie wird pro Browser und Gerät gespeichert.',
			'**{app:sidebar.exportProject}** lädt das Projekt als JSON-Datei herunter: Damit behalten Sie eine Kopie, wechseln den Computer oder geben eine Übung ab.',
			'**{app:sidebar.importProject}** öffnet eine Projektdatei. Die Datei wird geprüft, bevor sie das aktuelle Projekt ersetzt.',
			'**{app:sidebar.resetProject}** kehrt nach einer Rückfrage zum Referenzentwurf zurück. Falls versehentlich geschehen, machen Sie es rückgängig.',
		],
		image: 'Um ein Diagramm in einen Bericht aufzunehmen, verwenden Sie die Bild-Schaltfläche der Werkzeugleiste der Zeichenfläche: Sie lädt das ganze Diagramm, mit Leitungen, als PNG-Bild herunter.',
	},
	settings: {
		title: 'Sprache und Design',
		items: [
			'**{app:topBar.language}**: Das Menü mit dem Globus in der oberen Leiste bietet amerikanisches Englisch, Spanisch aus Spanien, Katalanisch, Deutsch aus Deutschland, Griechisch, Französisch aus Frankreich, Italienisch, Polnisch, Portugiesisch aus Portugal, Russisch sowie Chinesisch in vereinfachten und traditionellen Schriftzeichen. Spanisch verwendet die Namen der spanischen Ausgabe des Buches; die anderen Sprachen behalten die Signalnamen der englischen Ausgabe.',
			'Ein Roboter kennzeichnet die maschinell übersetzten Sprachen: alle außer Englisch und Spanisch.',
			'**Design**: Die Schaltfläche neben der Sprache wechselt zwischen Systemdesign, hell und dunkel.',
			'Die Einstellungen der Zeichenfläche werden bei den anderen Werkzeugen der Seitenleiste erklärt.',
		],
	},
	shortcuts: {
		title: 'Tastatur und Maus',
		keysHeader: 'Tasten',
		actionHeader: 'Aktion',
		mac: 'Verwenden Sie auf einem Mac [[cmd]] statt [[ctrl]] und [[option]] statt [[alt]].',
	},
};
