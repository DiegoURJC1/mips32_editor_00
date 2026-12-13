import type { GuideContent } from './types';

/**
 * French (France) user guide, machine translated from `en-US.ts` (its cover says so, because the
 * language is marked `machineTranslated` in `src/i18n/types.ts`). French typography puts a no-break
 * space before `:` and `;` and inside the guillemets.
 */
export const frFR: GuideContent = {
	meta: {
		title: 'Guide d’utilisation de Multiedit32',
		kind: 'Guide d’utilisation',
	},
	samples: {
		newSignal: 'BranchNe',
	},
	cover: {
		goal: 'Un éditeur du processeur MIPS32 multicycle de Patterson et Hennessy : son chemin de données, la machine à états de son unité de contrôle et la table de vérité des signaux de contrôle. Ce guide explique à quoi sert l’application et comment y réaliser chaque tâche.',
		figureAlt: 'Le chemin de données multicycle de référence dans Multiedit32',
		credits:
			'Projet de fin d’études de Diego Gil Luengo. Licence en ingénierie des ordinateurs, Universidad Rey Juan Carlos, 2024–2025. En ligne sur diegourjc1.github.io/mips32_editor_00',
		machineTranslation:
			'Ce guide et l’interface dans cette langue ont été traduits automatiquement. En cas de doute, le guide en anglais fait référence.',
	},
	purpose: {
		title: 'À quoi sert Multiedit32',
		intro: 'Multiedit32 aide les étudiants en architecture des ordinateurs à comprendre et à étendre le processeur MIPS32 multicycle. L’exercice habituel consiste à ajouter une nouvelle instruction. Cela demande de nouveaux chemins dans le chemin de données, de nouveaux signaux de contrôle, de nouveaux états dans l’unité de contrôle et de nouvelles lignes dans sa table de vérité. Sur papier, c’est lent, et il est facile de se retrouver avec un bus de mauvaise largeur ou une table qui ne correspond plus au diagramme.',
		views: 'L’application part de la conception de référence du livre et garde ses trois vues cohérentes pendant que vous la modifiez :',
		viewList: [
			'Le **chemin de données** montre les composants et les fils qui les relient. Chaque entrée vérifie le nombre de bits qu’elle reçoit.',
			'Le **diagramme d’états** est la machine de Moore de l’unité de contrôle. Chaque état montre les sorties de contrôle qu’il modifie.',
			'La **table de vérité** donne, pour chaque état, la valeur de chaque bit de chaque signal de contrôle.',
		],
		consistency:
			'Une modification dans une vue se répercute sur les autres. Donner une troisième entrée à un multiplexeur élargit son signal de sélection de 1 à 2 bits, ce qui ajoute une colonne à la table de vérité. Un nouvel état ajoute une ligne. Un nouveau signal de contrôle ajoute une sortie à l’unité de contrôle et ses colonnes à la table.',
		note: 'Multiedit32 décrit une conception ; il ne simule pas d’instructions. Il vérifie que les bus s’accordent et que les vues concordent, et vous laisse le raisonnement sur le processeur.',
		exerciseTitle: 'Un exercice type',
		exerciseIntro: 'Pour ajouter une instruction au processeur, on procède généralement ainsi :',
		exerciseSteps: [
			'Déterminer les chemins dont l’instruction a besoin et ajouter les composants et les fils au **chemin de données**, en vérifiant qu’aucune entrée ne devient rouge.',
			'Ajouter à l’**unité de contrôle** les signaux dont les nouveaux composants ont besoin, et les connecter.',
			'Ajouter les nouveaux **états** et leurs transitions au diagramme d’états.',
			'Remplir les nouvelles lignes et colonnes de la **table de vérité**.',
			'**{app:sidebar.exportProject}** le projet pour le conserver ou le rendre.',
		],
	},
	interface: {
		title: 'L’interface',
		intro: 'La fenêtre comporte une barre supérieure, un panneau latéral avec des outils, le canevas avec le diagramme et, quand quelque chose est sélectionné, l’inspecteur à droite.',
		figureAlt: 'Multiedit32 avec un multiplexeur sélectionné',
		legend: [
			'Onglets des vues : chemin de données, diagramme d’états et table de vérité.',
			'Annuler et rétablir. L’info-bulle nomme la modification.',
			'Menu des langues, thème (système, clair ou sombre), aide et informations sur le projet.',
			'Composants du diagramme actuel.',
			'Réglages du canevas : grille, alignement, étiquettes, mini-carte et verrouillage.',
			'Vue : zoom, ajustement à la sélection et recherche.',
			'Vérification : problèmes du diagramme et, dans le chemin de données, l’état à mettre en évidence.',
			'Aligner et répartir les composants sélectionnés.',
			'Projet : exporter, importer et réinitialiser.',
			'Canevas. Faites glisser une zone vide pour vous déplacer et utilisez la molette de la souris pour zoomer.',
			'Zoom, ajustement du diagramme entier et téléchargement en image PNG.',
			'Mini-carte du diagramme, avec la forme de ses composants ; faites-la glisser pour vous déplacer.',
			'Inspecteur de la sélection.',
		],
		folding:
			'Cliquez sur le titre d’une section du panneau latéral pour la replier ou la déplier. L’application retient les sections repliées ; sur l’image, toutes sauf la première. Le repli est animé, ce qui permet de suivre ce qui bouge.',
		panels: 'Le bouton du coin supérieur gauche du canevas masque et affiche le panneau latéral. Celui situé sous la barre d’outils du canevas fait de même avec l’inspecteur, et n’apparaît que lorsque quelque chose est sélectionné. Quand un panneau est affiché, son bouton dépasse du bord du panneau comme un marque-page. Sur un écran étroit, comme celui d’un téléphone, les deux panneaux sont masqués au départ et s’ouvrent par-dessus le canevas, l’un après l’autre, et la mini-carte n’est pas affichée ; ajouter un composant ferme le panneau latéral pour que vous voyiez où il apparaît.',
	},
	datapath: {
		title: 'Chemin de données',
		intro: 'Le chemin de données s’ouvre avec la conception de référence : PC, mémoire, registres d’instruction et de données, banc de registres, extension de signe, décalages, ALU, contrôle de l’ALU, l’unité de contrôle et les fils qui les relient. Ces composants sont protégés et ne peuvent pas être supprimés, mais ils peuvent être déplacés et leurs fils redessinés.',
		add: {
			title: 'Ajouter des composants',
			intro: 'Faites glisser un composant du panneau **{app:sidebar.components}** vers le canevas, ou cliquez dessus pour le placer au centre de la vue. Vous pouvez ajouter :',
			items: [
				'des multiplexeurs, de 2 à 16 entrées ;',
				'des constantes, de valeur et de largeur quelconques ;',
				'les portes logiques ET, OU, NON, NON-ET, NON-OU, OU exclusif et NON-OU exclusif, qui travaillent sur des signaux de 1 bit.',
			],
			after: 'Un nouveau composant est sélectionné dès qu’il apparaît, de sorte que son inspecteur s’ouvre aussitôt.',
			figureAlt: 'Panneau des composants',
			caption: 'Composants du chemin de données.',
		},
		select: {
			title: 'Sélectionner, déplacer et supprimer',
			items: [
				'Cliquez sur un composant ou un fil pour le sélectionner. Cliquez sur une zone vide pour effacer la sélection.',
				'Maintenez [[shift]] et faites glisser sur le canevas pour sélectionner plusieurs éléments avec un cadre, ou maintenez [[mod]] en cliquant pour ajouter des éléments à la sélection. Le cadre sélectionne aussi les coudes des fils qu’il contient.',
				'Faites glisser un composant pour le déplacer. Les composants sélectionnés se déplacent ensemble, avec les fils qui les relient et les coudes sélectionnés.',
				'Les positions s’alignent sur la grille tant que **{app:sidebar.snapToGrid}** est activé. Maintenez [[alt]] pendant le glisser pour placer librement un composant ou un coude.',
				'Appuyez sur [[delete]] ou [[backspace]], ou utilisez le bouton **{app:common.delete}** de l’inspecteur, pour supprimer la sélection. Supprimer un composant supprime aussi ses fils.',
			],
		},
		wires: {
			title: 'Tracer des fils',
			text: 'Les ports sont les points situés sur les bords de chaque composant. Faites glisser d’un port de sortie vers un port d’entrée pour tracer un fil. Pendant le tracé, appuyez sur [[space]] pour fixer un coude sous le pointeur et continuer dans une autre direction. Les connexions qui n’ont pas de sens sont refusées : une sortie ne peut pas être reliée à une sortie, et la plupart des entrées n’acceptent qu’un seul fil. Les entrées des multiplexeurs en acceptent deux, de sorte qu’une entrée peut être formée en réunissant des bus, comme les bits de poids fort du PC et le champ de saut.',
			hover: 'Survolez un port pour voir son nom, sa largeur et s’il est correctement connecté.',
		},
		bends: {
			title: 'Modifier les coudes',
			intro: 'Sélectionnez un fil pour afficher ses coudes :',
			items: [
				'faites glisser un point plein pour déplacer un coude ;',
				'faites glisser l’un des points creux au milieu d’un segment pour créer un nouveau coude ;',
				'faites un clic droit sur un coude pour le supprimer ;',
				'[[mod]] + clic sur un coude l’ajoute à la sélection ou l’en retire. Faire glisser un coude sélectionné les déplace tous.',
			],
			after: 'Les coudes d’un fil apparaissent aussi lorsque l’un de ses composants est sélectionné.',
			figureAlt: 'Fil sélectionné avec ses coudes',
			caption: 'Fil sélectionné, du registre B vers un multiplexeur.',
		},
		widths: {
			title: 'Largeurs de bus',
			text: 'Chaque port affiche sa largeur entre crochets, par exemple `[32]`. Un fil transporte la largeur de la sortie dont il part, sauf si vous en fixez une plus petite : sélectionnez le fil et changez sa largeur dans l’inspecteur, ou utilisez la section **{app:inspector.outgoingWires}** du composant.',
			errors: 'Une entrée qui reçoit un nombre de bits différent de celui qu’elle attend, ou qui n’est pas connectée, est dessinée en rouge. La section **{app:inspector.inputs}** de l’inspecteur explique chaque cas, par exemple « Reçoit 16 bits sur 32 ».',
			figureAlt: 'Un fil de 16 bits vers une entrée de 32 bits, en rouge',
			caption: 'Un fil réduit à 16 bits vers une entrée qui en attend 32.',
		},
		parts: {
			title: 'Constantes, portes et registres',
			items: [
				'Les **constantes** ont une valeur et une largeur. L’inspecteur avertit quand la valeur ne tient pas dans la largeur.',
				'Les **portes logiques** ont des entrées et une sortie de 1 bit. **{app:inspector.flip}** place les entrées à droite, ce qui aide pour les fils qui vont de droite à gauche.',
				'**{app:inspector.rotate}** fait pivoter un multiplexeur, une porte ou une constante d’un quart de tour vers la droite autour de son centre. Les ports tournent avec le composant et les fils restent connectés.',
				'Le registre de données mémoire et les registres A, B et ALUOut peuvent recevoir une **entrée de validation d’écriture** : une entrée de contrôle qui décide quand le registre est écrit.',
			],
		},
		muxes: {
			title: 'Multiplexeurs',
			text: 'Utilisez les boutons **−** et **+** de l’inspecteur pour changer le nombre d’entrées. L’entrée de sélection grandit avec elles : 2 entrées demandent 1 bit, 3 ou 4 entrées demandent 2 bits, jusqu’à 4 bits pour 16 entrées.',
			note: 'Si un signal de contrôle pilote l’entrée de sélection, il est élargi lui aussi, et ses nouveaux bits apparaissent comme colonnes de la table de vérité. Les entrées retirées d’un multiplexeur perdent leurs fils.',
			after: 'Les entrées d’un nouveau multiplexeur prennent la largeur des fils qui leur sont connectés, et sa sortie prend la largeur qu’elles partagent.',
			figureAlt: 'Inspecteur d’un multiplexeur',
			caption: 'Inspecteur d’un multiplexeur à trois entrées.',
		},
		signals: {
			title: 'Signaux de contrôle',
			text: 'Sélectionnez l’unité de contrôle pour voir ses signaux de sortie. Pour en ajouter un, saisissez son nom et sa largeur (de 1 à 32 bits) à la fin de la liste et appuyez sur **{app:common.add}**. Les noms peuvent contenir des lettres, des chiffres, des espaces, des tirets et des traits de soulignement, et doivent être uniques.',
			after: 'Un nouveau signal devient une sortie orange de l’unité de contrôle, prête à être connectée, et ajoute une colonne par bit à la table de vérité. Les signaux que vous ajoutez peuvent être renommés, redimensionnés ou supprimés depuis la même liste. Les signaux de référence gardent leur nom ; leur largeur suit les multiplexeurs qu’ils pilotent.',
			figureAlt: 'Signaux de sortie de l’unité de contrôle',
			caption: 'Signaux de sortie de l’unité de contrôle, avec un nouveau signal `{{newSignal}}`.',
		},
	},
	states: {
		title: 'Diagramme d’états',
		intro: 'Le diagramme d’états est la machine de Moore de l’unité de contrôle. Il s’ouvre avec les 10 états de la conception de référence : recherche de l’instruction, décodage, calcul de l’adresse mémoire, accès à la mémoire, écriture du résultat, exécution et fin des instructions de type R, branchement et saut.',
		figureAlt: 'Diagramme d’états de l’unité de contrôle',
		caption: 'Chaque état indique les sorties qui changent par rapport aux états qui y mènent.',
		edit: {
			title: 'États et transitions',
			items: [
				'Ajoutez un état depuis le panneau **{app:sidebar.components}**. Il reçoit le numéro suivant et une nouvelle ligne dans la table de vérité.',
				'Tracez une transition depuis le port inférieur d’un état jusqu’au port supérieur d’un autre. Ses coudes se modifient comme ceux des fils du chemin de données.',
				'Les états que vous ajoutez peuvent être supprimés. Leur ligne est retirée et les états suivants sont renumérotés. Les états de référence sont protégés.',
			],
		},
		outputs: {
			title: 'Sorties d’un état',
			text: 'Dans chaque état, et dans son inspecteur, vous voyez les sorties de contrôle dont la valeur change par rapport aux états qui y mènent. Quand certaines de ses sorties ne sont pas encore définies dans la table de vérité, l’inspecteur le signale. **{app:inspector.openInTable}** ouvre la table sur cette ligne, et **{app:inspector.showInDatapath}** montre ce que fait le chemin de données dans cet état.',
		},
		inspectorAlt: 'Inspecteur de l’état 2',
		inspectorCaption: 'Inspecteur de l’état 2.',
	},
	tools: {
		title: 'Outils du panneau latéral',
		intro: 'Sous les composants, le panneau latéral des deux diagrammes comporte des sections pour régler le canevas, trouver des éléments, vérifier la conception et la mettre en ordre.',
		canvas: {
			title: '{app:sidebar.canvas}',
			items: [
				'**{app:sidebar.gridStyle}** : des points, des lignes ou rien derrière le diagramme. **{app:sidebar.gridSize}** : 5 ou 10 pixels.',
				'**{app:sidebar.snapToGrid}** garde les composants et les coudes sur la grille. Maintenez [[alt]] pendant le glisser pour en placer un librement.',
				'**{app:sidebar.busWidths}** affiche ou masque les largeurs entre crochets. **{app:sidebar.portNames}** affiche les noms des ports toujours, seulement sous le pointeur ou jamais. Ces deux réglages n’existent que dans le chemin de données.',
				'**{app:sidebar.minimap}** affiche ou masque la carte d’ensemble.',
				'**{app:sidebar.lockCanvas}** protège le diagramme pendant que vous l’étudiez ou le présentez : rien ne peut être déplacé, connecté, ajouté ni supprimé tant que vous ne le déverrouillez pas, ici ou avec le cadenas du canevas.',
				'**{app:sidebar.resetSettings}** rétablit les valeurs par défaut de cette section.',
			],
			figureAlt: 'Section Canevas du panneau latéral',
			caption: 'Réglages du canevas du chemin de données.',
		},
		view: {
			title: '{app:sidebar.view}',
			items: [
				'**{app:sidebar.zoom}** indique le zoom actuel, et **100 %** revient à la taille réelle. La barre d’outils en haut à droite du canevas a les mêmes boutons, ajuste le diagramme entier et le télécharge en image.',
				'**{app:sidebar.fitSelection}** zoome sur les éléments sélectionnés.',
				'**{app:sidebar.search}** trouve les composants, les signaux de contrôle et les états par leur nom ; dans le diagramme d’états, elle trouve aussi les sorties de chaque état. Choisissez un résultat à la souris, ou avec les [[arrows]] et [[enter]], pour le sélectionner et l’amener dans la vue.',
			],
		},
		check: {
			title: '{app:sidebar.check}',
			text: 'Cette section liste les problèmes du diagramme, et son titre en indique le nombre même quand elle est repliée. Dans le chemin de données, ce sont des entrées non connectées ou qui reçoivent un nombre de bits différent de celui attendu. Dans le diagramme d’états, ce sont des états aux sorties non définies, sans transition sortante, ou inaccessibles depuis l’état 0. Cliquez sur un problème, ou sur **{app:sidebar.nextProblem}**, pour le sélectionner et l’amener dans la vue.',
			figureAlt: 'Problèmes d’un nouveau multiplexeur dans la section Vérification',
			caption: 'Un nouveau multiplexeur dont les entrées ne sont pas encore connectées.',
			highlight:
				'Dans le chemin de données, **{app:sidebar.highlight}** montre ce que fait le chemin de données dans un état de l’unité de contrôle. La valeur de chaque signal de contrôle apparaît à côté de sa sortie, et les fils des signaux actifs ressortent, tout comme les entrées que choisit chaque multiplexeur. Tout le reste s’estompe. L’inspecteur d’un état ouvre cette vue avec **{app:inspector.showInDatapath}**.',
			highlightAlt: 'Chemin de données avec l’état 0 mis en évidence',
			highlightCaption:
				'État 0, recherche de l’instruction : lecture de la mémoire, écriture de l’IR et chemin qui calcule PC + 4.',
		},
		align: {
			title: '{app:sidebar.align}',
			text: 'Sélectionnez au moins deux composants pour aligner leurs bords gauches, leurs centres ou leurs bords droits, ou leurs hauts, leurs milieux ou leurs bas. À partir de trois, les boutons de répartition les espacent régulièrement. Aligner compte comme une étape de l’historique, comme tout autre déplacement.',
		},
	},
	table: {
		title: 'Table de vérité',
		intro: 'La table de vérité a une ligne par état et une colonne par bit de chaque signal de contrôle. Les signaux de plus d’un bit sont regroupés sous leur nom, avec le numéro de chaque bit.',
		figureAlt: 'Premières lignes de la table de vérité',
		caption:
			'Les lignes montrent l’état en binaire et en décimal. Les cellules grisées contiennent des valeurs de référence et sont verrouillées.',
		items: [
			'Cliquez sur une cellule et tapez [[zero]], [[one]] ou [[x]] (indifférent). Le focus passe à la cellule suivante, ce qui permet de remplir une ligne d’une traite.',
			'Passez d’une cellule à l’autre avec les [[arrows]]. Effacez la valeur d’une cellule pour la laisser non définie.',
			'Les valeurs de la conception de référence sont verrouillées. Ses indifférents peuvent être modifiés, de même que toutes les cellules des lignes et colonnes que vous ajoutez.',
			'**{app:table.exportCsv}** télécharge la table pour l’utiliser dans un tableur ou un autre outil.',
		],
	},
	history: {
		title: 'Annuler et rétablir',
		intro: 'Toute modification du projet peut être annulée : composants, fils, coudes, propriétés, signaux, états, cellules de la table, et même l’importation ou la réinitialisation d’un projet. Utilisez les boutons fléchés de la barre supérieure ou le clavier :',
		keys: [
			'[[mod]] + [[z]] annule la dernière modification.',
			'[[mod]] + [[y]] ou [[mod]] + [[shift]] + [[z]] la rétablit.',
		],
		scope: 'L’historique couvre les trois vues à la fois, car une modification dans l’une peut affecter les autres. L’info-bulle de chaque bouton indique quelle modification il annulera ou rétablira. Faire glisser un composant ou un coude compte comme une seule étape, tout comme saisir un nom ou une valeur dans l’inspecteur. Sélectionner des éléments n’est pas une modification.',
		note: 'L’historique conserve les 100 dernières modifications tant que la page est ouverte. Il repart à zéro quand vous rechargez la page ; le projet lui-même est conservé.',
		fields: 'Pendant la saisie dans un champ de l’inspecteur, ces touches agissent sur le texte du champ. Dans la table de vérité, elles agissent sur le projet.',
	},
	saving: {
		title: 'Enregistrer et partager des projets',
		items: [
			'Votre travail est **enregistré automatiquement** dans le navigateur, et il est toujours là quand vous revenez. Il est stocké par navigateur et par appareil.',
			'**{app:sidebar.exportProject}** télécharge le projet sous forme de fichier JSON : utilisez-le pour en garder une copie, changer d’ordinateur ou rendre un exercice.',
			'**{app:sidebar.importProject}** ouvre un fichier de projet. Le fichier est vérifié avant de remplacer le projet actuel.',
			'**{app:sidebar.resetProject}** revient à la conception de référence après confirmation. Si vous l’avez fait par erreur, annulez-le.',
		],
		image: 'Pour inclure un diagramme dans un rapport, utilisez le bouton image de la barre d’outils du canevas : il télécharge le diagramme entier, fils compris, en image PNG.',
	},
	settings: {
		title: 'Langue et thème',
		items: [
			'**{app:topBar.language}** : le menu au globe de la barre supérieure propose l’anglais des États-Unis, l’espagnol d’Espagne, le catalan, l’allemand d’Allemagne, le grec, le français de France, l’italien, le polonais, le portugais du Portugal, le russe et le chinois en caractères simplifiés et traditionnels. L’espagnol utilise les noms de l’édition espagnole du livre ; les autres langues gardent les noms des signaux de l’édition anglaise.',
			'Un robot signale les langues traduites automatiquement : toutes sauf l’anglais et l’espagnol.',
			'**Thème** : le bouton à côté de la langue passe du thème du système au thème clair, puis au sombre.',
			'Les réglages du canevas sont expliqués avec les autres outils du panneau latéral.',
		],
	},
	shortcuts: {
		title: 'Clavier et souris',
		keysHeader: 'Touches',
		actionHeader: 'Action',
		mac: 'Sur Mac, utilisez [[cmd]] au lieu de [[ctrl]] et [[option]] au lieu de [[alt]].',
	},
};
