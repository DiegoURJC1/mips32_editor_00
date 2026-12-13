import type { GuideContent } from './types';

/**
 * Portuguese (Portugal) user guide, machine translated from `en-US.ts` (its cover says so, because
 * the language is marked `machineTranslated` in `src/i18n/types.ts`).
 */
export const ptPT: GuideContent = {
	meta: {
		title: 'Guia de utilização do Multiedit32',
		kind: 'Guia de utilização',
	},
	samples: {
		newSignal: 'BranchNe',
	},
	cover: {
		goal: 'Um editor do processador MIPS32 multiciclo de Patterson e Hennessy: o seu caminho de dados, a máquina de estados da sua unidade de controlo e a tabela de verdade dos sinais de controlo. Este guia explica para que serve a aplicação e como realizar cada tarefa.',
		figureAlt: 'O caminho de dados multiciclo de referência no Multiedit32',
		credits:
			'Trabalho de fim de curso de Diego Gil Luengo. Licenciatura em Engenharia de Computadores, Universidad Rey Juan Carlos, 2024–2025. Disponível em diegourjc1.github.io/mips32_editor_00',
		machineTranslation:
			'Este guia e a interface neste idioma foram traduzidos automaticamente. Em caso de dúvida, a referência é o guia em inglês.',
	},
	purpose: {
		title: 'Para que serve o Multiedit32',
		intro: 'O Multiedit32 ajuda os estudantes de arquitetura de computadores a compreender e a expandir o processador MIPS32 multiciclo. O exercício habitual é acrescentar uma nova instrução. Isso implica novos caminhos no caminho de dados, novos sinais de controlo, novos estados na unidade de controlo e novas linhas na sua tabela de verdade. Em papel, o processo é lento e é fácil acabar com um barramento de largura errada ou com uma tabela que já não corresponde ao diagrama.',
		views: 'A aplicação parte do design de referência do livro e mantém as suas três vistas coerentes enquanto o altera:',
		viewList: [
			'O **caminho de dados** mostra os componentes e os fios que os ligam. Cada entrada verifica o número de bits que recebe.',
			'O **diagrama de estados** é a máquina de Moore da unidade de controlo. Cada estado mostra as saídas de controlo que altera.',
			'A **tabela de verdade** indica, para cada estado, o valor de cada bit de cada sinal de controlo.',
		],
		consistency:
			'Uma alteração numa vista chega às outras. Dar uma terceira entrada a um multiplexador alarga o seu sinal de seleção de 1 para 2 bits, o que acrescenta uma coluna à tabela de verdade. Um novo estado acrescenta uma linha. Um novo sinal de controlo acrescenta uma saída à unidade de controlo e as suas colunas à tabela.',
		note: 'O Multiedit32 descreve um design; não simula instruções. Verifica que os barramentos encaixam e que as vistas coincidem, e deixa consigo o raciocínio sobre o processador.',
		exerciseTitle: 'Um exercício típico',
		exerciseIntro: 'Para acrescentar uma instrução ao processador, o habitual é:',
		exerciseSteps: [
			'Identificar os caminhos de que a instrução precisa e acrescentar os componentes e os fios ao **caminho de dados**, verificando que nenhuma entrada fica a vermelho.',
			'Acrescentar à **unidade de controlo** os sinais de que os novos componentes precisam e ligá-los.',
			'Acrescentar os novos **estados** e as suas transições ao diagrama de estados.',
			'Preencher as novas linhas e colunas da **tabela de verdade**.',
			'**{app:sidebar.exportProject}** o projeto para o guardar ou entregar.',
		],
	},
	interface: {
		title: 'A interface',
		intro: 'A janela tem uma barra superior, um painel lateral com ferramentas, a tela com o diagrama e, quando há algo selecionado, o inspetor à direita.',
		figureAlt: 'Multiedit32 com um multiplexador selecionado',
		legend: [
			'Separadores das vistas: caminho de dados, diagrama de estados e tabela de verdade.',
			'Anular e refazer. A descrição indica a alteração.',
			'Menu de idioma, tema (sistema, claro ou escuro), ajuda e informações sobre o projeto.',
			'Componentes do diagrama atual.',
			'Definições da tela: grelha, ajuste, etiquetas, minimapa e bloqueio.',
			'Vista: zoom, ajuste à seleção e pesquisa.',
			'Verificação: problemas do diagrama e, no caminho de dados, o estado a destacar.',
			'Alinhar e distribuir os componentes selecionados.',
			'Projeto: exportar, importar e repor.',
			'Tela. Arraste uma zona vazia para se deslocar e use a roda do rato para fazer zoom.',
			'Zoom, ajuste de todo o diagrama e transferência como imagem PNG.',
			'Minimapa do diagrama, com a forma dos seus componentes; arraste-o para se deslocar.',
			'Inspetor da seleção.',
		],
		folding:
			'Clique no título de uma secção do painel lateral para a fechar ou abrir. A aplicação lembra-se das secções fechadas; na imagem, todas exceto a primeira. O fecho e a abertura são animados, para se perceber o que se move.',
		panels: 'O botão do canto superior esquerdo da tela oculta e mostra o painel lateral. O que está abaixo da barra de ferramentas da tela faz o mesmo com o inspetor, e só aparece enquanto houver algo selecionado. Quando um painel está visível, o seu botão sobressai da borda do painel como um marcador de livro. Num ecrã estreito, como o de um telemóvel, os dois painéis começam ocultos e abrem-se sobre a tela, um de cada vez, e o minimapa não é mostrado; ao adicionar um componente, o painel lateral fecha-se para que veja onde ele aparece.',
	},
	datapath: {
		title: 'Caminho de dados',
		intro: 'O caminho de dados abre com o design de referência: PC, memória, registos de instrução e de dados, banco de registos, extensão de sinal, deslocamentos, ALU, controlo da ALU, a unidade de controlo e os fios que os ligam. Estes componentes estão protegidos e não podem ser eliminados, mas podem ser movidos, e os seus fios podem ser redesenhados.',
		add: {
			title: 'Adicionar componentes',
			intro: 'Arraste um componente do painel **{app:sidebar.components}** para a tela, ou clique nele para o colocar no centro da vista. Pode adicionar:',
			items: [
				'multiplexadores, de 2 a 16 entradas;',
				'constantes, com qualquer valor e largura;',
				'as portas lógicas AND, OR, NOT, NAND, NOR, XOR e XNOR, que trabalham com sinais de 1 bit.',
			],
			after: 'Um componente novo fica selecionado assim que aparece, pelo que o seu inspetor abre de imediato.',
			figureAlt: 'Painel de componentes',
			caption: 'Componentes do caminho de dados.',
		},
		select: {
			title: 'Selecionar, mover e eliminar',
			items: [
				'Clique num componente ou num fio para o selecionar. Clique numa zona vazia para limpar a seleção.',
				'Mantenha [[shift]] premida e arraste na tela para selecionar vários elementos com um retângulo, ou mantenha [[mod]] premida ao clicar para adicionar elementos à seleção. O retângulo também seleciona os vértices dos fios que estejam lá dentro.',
				'Arraste um componente para o mover. Os componentes selecionados movem-se em conjunto, com os fios que os ligam e os vértices selecionados.',
				'As posições ajustam-se à grelha enquanto **{app:sidebar.snapToGrid}** estiver ativado. Mantenha [[alt]] premida ao arrastar para posicionar livremente um componente ou um vértice.',
				'Prima [[delete]] ou [[backspace]], ou use o botão **{app:common.delete}** do inspetor, para eliminar a seleção. Eliminar um componente elimina também os seus fios.',
			],
		},
		wires: {
			title: 'Desenhar fios',
			text: 'As portas são os pontos nas margens de cada componente. Arraste de uma porta de saída para uma porta de entrada para desenhar um fio. Enquanto desenha, prima [[space]] para fixar um vértice no ponteiro e continuar noutra direção. As ligações sem sentido são recusadas: uma saída não pode ligar-se a outra saída e a maioria das entradas aceita um único fio. As entradas dos multiplexadores aceitam dois, pelo que uma entrada pode ser formada juntando barramentos, como os bits mais significativos do PC e o campo de salto.',
			hover: 'Passe o ponteiro sobre uma porta para ver o seu nome, a sua largura e se está bem ligada.',
		},
		bends: {
			title: 'Editar vértices',
			intro: 'Selecione um fio para mostrar os seus vértices:',
			items: [
				'arraste um ponto preenchido para mover um vértice;',
				'arraste um dos pontos ocos no meio de um segmento para criar um novo vértice;',
				'clique com o botão direito num vértice para o eliminar;',
				'[[mod]] + clique num vértice adiciona-o à seleção ou retira-o. Arrastar um vértice selecionado move-os todos.',
			],
			after: 'Os vértices de um fio também aparecem enquanto um dos seus componentes estiver selecionado.',
			figureAlt: 'Fio selecionado com os seus vértices',
			caption: 'Fio selecionado do registo B para um multiplexador.',
		},
		widths: {
			title: 'Larguras de barramento',
			text: 'Cada porta mostra a sua largura entre parênteses retos, por exemplo `[32]`. Um fio transporta a largura da saída de onde parte, a menos que defina uma menor: selecione o fio e altere a sua largura no inspetor, ou use a secção **{app:inspector.outgoingWires}** do componente.',
			errors: 'Uma entrada que recebe um número de bits diferente do que espera, ou que não está ligada, é desenhada a vermelho. A secção **{app:inspector.inputs}** do inspetor explica cada caso, por exemplo «Recebe 16 de 32 bits».',
			figureAlt: 'Um fio de 16 bits para uma entrada de 32, a vermelho',
			caption: 'Um fio reduzido a 16 bits para uma entrada que espera 32.',
		},
		parts: {
			title: 'Constantes, portas e registos',
			items: [
				'As **constantes** têm um valor e uma largura. O inspetor avisa quando o valor não cabe na largura.',
				'As **portas lógicas** têm entradas e saída de 1 bit. **{app:inspector.flip}** coloca as entradas à direita, o que ajuda com fios que vão da direita para a esquerda.',
				'**{app:inspector.rotate}** roda um multiplexador, uma porta ou uma constante um quarto de volta para a direita em torno do seu centro. As portas rodam com o componente e os fios continuam ligados.',
				'O registo de dados da memória e os registos A, B e ALUOut podem ter uma **entrada de ativação de escrita**: uma entrada de controlo que decide quando o registo é escrito.',
			],
		},
		muxes: {
			title: 'Multiplexadores',
			text: 'Use os botões **−** e **+** do inspetor para alterar o número de entradas. A entrada de seleção cresce com elas: 2 entradas precisam de 1 bit, 3 ou 4 entradas precisam de 2 bits, até 4 bits para 16 entradas.',
			note: 'Se um sinal de controlo comandar a entrada de seleção, também é alargado, e os seus novos bits aparecem como colunas da tabela de verdade. As entradas retiradas a um multiplexador perdem os seus fios.',
			after: 'As entradas de um multiplexador novo assumem a largura dos fios ligados a elas, e a sua saída assume a largura que partilham.',
			figureAlt: 'Inspetor de um multiplexador',
			caption: 'Inspetor de um multiplexador de três entradas.',
		},
		signals: {
			title: 'Sinais de controlo',
			text: 'Selecione a unidade de controlo para ver os seus sinais de saída. Para adicionar um, escreva o nome e a largura (de 1 a 32 bits) no fim da lista e prima **{app:common.add}**. Os nomes podem ter letras, algarismos, espaços, hífenes e sublinhados, e não se podem repetir.',
			after: 'Um sinal novo torna-se uma saída cor de laranja da unidade de controlo, pronta a ligar, e acrescenta uma coluna por bit à tabela de verdade. Os sinais que adiciona podem ser renomeados, redimensionados ou eliminados na mesma lista. Os sinais de referência mantêm o nome; a sua largura acompanha os multiplexadores que comandam.',
			figureAlt: 'Sinais de saída da unidade de controlo',
			caption: 'Sinais de saída da unidade de controlo, com um novo sinal `{{newSignal}}`.',
		},
	},
	states: {
		title: 'Diagrama de estados',
		intro: 'O diagrama de estados é a máquina de Moore da unidade de controlo. Abre com os 10 estados do design de referência: busca da instrução, descodificação, cálculo do endereço de memória, acesso à memória, escrita do resultado, execução e conclusão das instruções de tipo R, salto condicional e salto incondicional.',
		figureAlt: 'Diagrama de estados da unidade de controlo',
		caption: 'Cada estado indica as saídas que mudam em relação aos estados que conduzem a ele.',
		edit: {
			title: 'Estados e transições',
			items: [
				'Adicione um estado a partir do painel **{app:sidebar.components}**. Recebe o número seguinte e uma nova linha na tabela de verdade.',
				'Desenhe uma transição da porta inferior de um estado para a porta superior de outro. Os seus vértices editam-se como os dos fios do caminho de dados.',
				'Os estados que adiciona podem ser eliminados. A sua linha é removida e os estados seguintes são renumerados. Os estados de referência estão protegidos.',
			],
		},
		outputs: {
			title: 'Saídas de um estado',
			text: 'Dentro de cada estado, e no seu inspetor, vê as saídas de controlo cujo valor muda em relação aos estados que conduzem a ele. Quando alguma das suas saídas ainda não está definida na tabela de verdade, o inspetor indica-o. **{app:inspector.openInTable}** abre a tabela nessa linha, e **{app:inspector.showInDatapath}** mostra o que o caminho de dados faz nesse estado.',
		},
		inspectorAlt: 'Inspetor do estado 2',
		inspectorCaption: 'Inspetor do estado 2.',
	},
	tools: {
		title: 'Ferramentas do painel lateral',
		intro: 'Abaixo dos componentes, o painel lateral dos dois diagramas tem secções para ajustar a tela, encontrar elementos, verificar o design e arrumá-lo.',
		canvas: {
			title: '{app:sidebar.canvas}',
			items: [
				'**{app:sidebar.gridStyle}**: pontos, linhas ou nada atrás do diagrama. **{app:sidebar.gridSize}**: 5 ou 10 píxeis.',
				'**{app:sidebar.snapToGrid}** mantém os componentes e os vértices na grelha. Mantenha [[alt]] premida ao arrastar para posicionar um livremente.',
				'**{app:sidebar.busWidths}** mostra ou oculta as larguras entre parênteses retos. **{app:sidebar.portNames}** mostra os nomes das portas sempre, só sob o ponteiro ou nunca. Ambas as opções existem apenas no caminho de dados.',
				'**{app:sidebar.minimap}** mostra ou oculta o mapa geral.',
				'**{app:sidebar.lockCanvas}** protege o diagrama enquanto o estuda ou apresenta: nada pode ser movido, ligado, adicionado ou eliminado até o desbloquear, aqui ou com o cadeado da tela.',
				'**{app:sidebar.resetSettings}** repõe os valores predefinidos desta secção.',
			],
			figureAlt: 'Secção Tela do painel lateral',
			caption: 'Definições da tela do caminho de dados.',
		},
		view: {
			title: '{app:sidebar.view}',
			items: [
				'**{app:sidebar.zoom}** mostra o zoom atual, e **100 %** volta ao tamanho real. A barra de ferramentas no canto superior direito da tela tem os mesmos botões, ajusta todo o diagrama e transfere-o como imagem.',
				'**{app:sidebar.fitSelection}** aproxima a vista dos elementos selecionados.',
				'**{app:sidebar.search}** encontra componentes, sinais de controlo e estados pelo nome; no diagrama de estados, encontra também as saídas de cada estado. Escolha um resultado com o rato, ou com as [[arrows]] e [[enter]], para o selecionar e trazer para a vista.',
			],
		},
		check: {
			title: '{app:sidebar.check}',
			text: 'Esta secção enumera os problemas do diagrama, e o seu título indica quantos há mesmo quando está fechada. No caminho de dados, são entradas não ligadas ou que recebem um número de bits diferente do esperado. No diagrama de estados, são estados com saídas não definidas, sem nenhuma transição de saída ou que não podem ser alcançados a partir do estado 0. Clique num problema, ou em **{app:sidebar.nextProblem}**, para o selecionar e trazer para a vista.',
			figureAlt: 'Problemas de um multiplexador novo na secção Verificação',
			caption: 'Um multiplexador novo cujas entradas ainda não estão ligadas.',
			highlight:
				'No caminho de dados, **{app:sidebar.highlight}** mostra o que o caminho de dados faz num estado da unidade de controlo. O valor de cada sinal de controlo aparece junto à sua saída, e destacam-se os fios dos sinais ativos e as entradas que cada multiplexador escolhe. Tudo o resto fica esbatido. O inspetor de um estado abre esta vista com **{app:inspector.showInDatapath}**.',
			highlightAlt: 'Caminho de dados com o estado 0 destacado',
			highlightCaption:
				'Estado 0, busca da instrução: leitura da memória, escrita do IR e o caminho que calcula PC + 4.',
		},
		align: {
			title: '{app:sidebar.align}',
			text: 'Selecione dois ou mais componentes para alinhar as suas margens esquerdas, centros ou margens direitas, ou as suas margens superiores, centros ou margens inferiores. Com três ou mais, os botões de distribuir espaçam-nos uniformemente. Alinhar conta como um passo do histórico, como qualquer outro movimento.',
		},
	},
	table: {
		title: 'Tabela de verdade',
		intro: 'A tabela de verdade tem uma linha por estado e uma coluna por cada bit de cada sinal de controlo. Os sinais com mais de um bit são agrupados sob o seu nome, com o número de cada bit.',
		figureAlt: 'Primeiras linhas da tabela de verdade',
		caption:
			'As linhas mostram o estado em binário e em decimal. As células sombreadas têm valores de referência e estão bloqueadas.',
		items: [
			'Clique numa célula e escreva [[zero]], [[one]] ou [[x]] (indiferente). O foco passa para a célula seguinte, por isso pode preencher uma linha de seguida.',
			'Desloque-se entre células com as [[arrows]]. Apague o valor de uma célula para a deixar indefinida.',
			'Os valores do design de referência estão bloqueados. Os seus indiferentes podem ser alterados, tal como todas as células das linhas e colunas que acrescentar.',
			'**{app:table.exportCsv}** transfere a tabela para a usar numa folha de cálculo ou noutra ferramenta.',
		],
	},
	history: {
		title: 'Anular e refazer',
		intro: 'Qualquer alteração ao projeto pode ser anulada: componentes, fios, vértices, propriedades, sinais, estados, células da tabela, e até importar ou repor um projeto. Use os botões de seta da barra superior ou o teclado:',
		keys: ['[[mod]] + [[z]] anula a última alteração.', '[[mod]] + [[y]] ou [[mod]] + [[shift]] + [[z]] refaz.'],
		scope: 'O histórico abrange as três vistas em conjunto, porque uma alteração numa pode afetar as outras. A descrição de cada botão indica que alteração vai anular ou refazer. Arrastar um componente ou um vértice conta como um único passo, tal como escrever um nome ou um valor no inspetor. Selecionar elementos não é uma alteração.',
		note: 'O histórico guarda as últimas 100 alterações enquanto a página está aberta. Começa vazio quando recarrega a página; o projeto em si mantém-se.',
		fields: 'Enquanto escreve num campo do inspetor, estas teclas atuam sobre o texto do campo. Na tabela de verdade, atuam sobre o projeto.',
	},
	saving: {
		title: 'Guardar e partilhar projetos',
		items: [
			'O seu trabalho é **guardado automaticamente** no navegador, pelo que continua lá quando voltar. É guardado por navegador e por dispositivo.',
			'**{app:sidebar.exportProject}** transfere o projeto como ficheiro JSON: use-o para guardar uma cópia, mudar de computador ou entregar um exercício.',
			'**{app:sidebar.importProject}** abre um ficheiro de projeto. O ficheiro é verificado antes de substituir o projeto atual.',
			'**{app:sidebar.resetProject}** volta ao design de referência depois de pedir confirmação. Se o fez por engano, anule-o.',
		],
		image: 'Para incluir um diagrama num relatório, use o botão de imagem da barra de ferramentas da tela: transfere todo o diagrama, incluindo os fios, como imagem PNG.',
	},
	settings: {
		title: 'Idioma e tema',
		items: [
			'**{app:topBar.language}**: o menu com o globo da barra superior oferece inglês dos Estados Unidos, espanhol de Espanha, catalão, alemão da Alemanha, grego, francês de França, italiano, polaco, português de Portugal, russo e chinês em carateres simplificados e tradicionais. O espanhol usa os nomes da edição espanhola do livro; os outros idiomas mantêm os nomes dos sinais da edição inglesa.',
			'Um robô assinala os idiomas traduzidos automaticamente: todos exceto o inglês e o espanhol.',
			'**Tema**: o botão ao lado do idioma alterna entre o tema do sistema, claro e escuro.',
			'As definições da tela são explicadas com as outras ferramentas do painel lateral.',
		],
	},
	shortcuts: {
		title: 'Teclado e rato',
		keysHeader: 'Teclas',
		actionHeader: 'Ação',
		mac: 'Num Mac, use [[cmd]] em vez de [[ctrl]] e [[option]] em vez de [[alt]].',
	},
};
