import type { GuideContent } from './types';

/**
 * Polish (Poland) user guide, machine translated from `en-US.ts` (its cover says so, because the
 * language is marked `machineTranslated` in `src/i18n/types.ts`). Labels of the interface are
 * introduced by a noun (przycisk, opcja, sekcja…) so that they can stay in the nominative.
 */
export const plPL: GuideContent = {
	meta: {
		title: 'Podręcznik użytkownika Multiedit32',
		kind: 'Podręcznik użytkownika',
	},
	samples: {
		newSignal: 'BranchNe',
	},
	cover: {
		goal: 'Edytor wielocyklowego procesora MIPS32 Pattersona i Hennessy’ego: jego ścieżki danych, automatu stanów jednostki sterującej i tablicy prawdy sygnałów sterujących. Ten podręcznik wyjaśnia, do czego służy aplikacja i jak wykonać w niej każde zadanie.',
		figureAlt: 'Referencyjna wielocyklowa ścieżka danych w Multiedit32',
		credits:
			'Praca dyplomowa Diego Gila Luengo. Kierunek Inżynieria Komputerowa, Universidad Rey Juan Carlos, 2024–2025. Online: diegourjc1.github.io/mips32_editor_00',
		machineTranslation:
			'Ten podręcznik i interfejs w tym języku zostały przetłumaczone maszynowo. W razie wątpliwości rozstrzyga wersja angielska.',
	},
	purpose: {
		title: 'Do czego służy Multiedit32',
		intro: 'Multiedit32 pomaga studentom architektury komputerów zrozumieć i rozbudować wielocyklowy procesor MIPS32. Typowe ćwiczenie polega na dodaniu nowego rozkazu. Oznacza to nowe ścieżki w ścieżce danych, nowe sygnały sterujące, nowe stany jednostki sterującej i nowe wiersze w jej tablicy prawdy. Na papierze to żmudne i łatwo skończyć z magistralą o złej szerokości albo z tablicą, która nie zgadza się już z diagramem.',
		views: 'Aplikacja zaczyna od projektu referencyjnego z podręcznika i utrzymuje spójność jego trzech widoków podczas wprowadzania zmian:',
		viewList: [
			'**Ścieżka danych** pokazuje komponenty i łączące je przewody. Każde wejście sprawdza liczbę otrzymywanych bitów.',
			'**Diagram stanów** to automat Moore’a jednostki sterującej. Każdy stan pokazuje wyjścia sterujące, które zmienia.',
			'**Tablica prawdy** podaje dla każdego stanu wartość każdego bitu każdego sygnału sterującego.',
		],
		consistency:
			'Zmiana w jednym widoku dociera do pozostałych. Dodanie multiplekserowi trzeciego wejścia poszerza jego sygnał wyboru z 1 do 2 bitów, co dodaje kolumnę do tablicy prawdy. Nowy stan dodaje wiersz. Nowy sygnał sterujący dodaje wyjście jednostki sterującej i swoje kolumny w tablicy.',
		note: 'Multiedit32 opisuje projekt; nie symuluje rozkazów. Sprawdza, czy magistrale pasują i czy widoki są zgodne, a rozumowanie o procesorze pozostawia Tobie.',
		exerciseTitle: 'Typowe ćwiczenie',
		exerciseIntro: 'Aby dodać rozkaz do procesora, zwykle:',
		exerciseSteps: [
			'Ustal, jakich ścieżek potrzebuje rozkaz, i dodaj komponenty oraz przewody do **ścieżki danych**, pilnując, by żadne wejście nie zrobiło się czerwone.',
			'Dodaj do **jednostki sterującej** sygnały potrzebne nowym komponentom i połącz je.',
			'Dodaj nowe **stany** i ich przejścia do diagramu stanów.',
			'Wypełnij nowe wiersze i kolumny **tablicy prawdy**.',
			'Użyj przycisku **{app:sidebar.exportProject}**, aby zachować projekt lub go oddać.',
		],
	},
	interface: {
		title: 'Interfejs',
		intro: 'Okno ma górny pasek, panel boczny z narzędziami, obszar roboczy z diagramem oraz, gdy coś jest zaznaczone, inspektor po prawej.',
		figureAlt: 'Multiedit32 z zaznaczonym multiplekserem',
		legend: [
			'Karty widoków: ścieżka danych, diagram stanów i tablica prawdy.',
			'Cofnij i ponów. Podpowiedź podaje nazwę zmiany.',
			'Menu języka, motyw (systemowy, jasny lub ciemny), pomoc i informacje o projekcie.',
			'Komponenty bieżącego diagramu.',
			'Ustawienia obszaru roboczego: siatka, przyciąganie, etykiety, minimapa i blokada.',
			'Widok: powiększenie, dopasowanie do zaznaczenia i wyszukiwanie.',
			'Sprawdzanie: problemy diagramu oraz, na ścieżce danych, wyróżniany stan.',
			'Wyrównywanie i rozmieszczanie zaznaczonych komponentów.',
			'Projekt: eksport, import i przywracanie.',
			'Obszar roboczy. Przeciągnij puste miejsce, aby przesunąć widok, a kółkiem myszy zmieniaj powiększenie.',
			'Powiększenie, dopasowanie całego diagramu i pobranie go jako obrazu PNG.',
			'Minimapa diagramu z kształtami jego komponentów; przeciągnij ją, aby się przemieszczać.',
			'Inspektor zaznaczenia.',
		],
		folding:
			'Kliknij tytuł sekcji panelu bocznego, aby ją zwinąć lub rozwinąć. Aplikacja pamięta, które sekcje są zwinięte; na obrazie wszystkie oprócz pierwszej. Zwijanie i rozwijanie jest animowane, więc widać, co się przesuwa.',
		panels: 'Przycisk w lewym górnym rogu obszaru roboczego ukrywa i pokazuje panel boczny. Przycisk pod paskiem narzędzi obszaru roboczego robi to samo z inspektorem i pojawia się tylko wtedy, gdy coś jest zaznaczone. Gdy panel jest widoczny, jego przycisk wystaje z krawędzi panelu jak zakładka w książce. Na wąskim ekranie, na przykład telefonu, oba panele są początkowo ukryte i otwierają się nad obszarem roboczym pojedynczo, a minimapa nie jest wyświetlana; po dodaniu komponentu panel boczny się zamyka, aby było widać, gdzie się pojawił.',
	},
	datapath: {
		title: 'Ścieżka danych',
		intro: 'Ścieżka danych otwiera się z projektem referencyjnym: PC, pamięć, rejestr rozkazów i rejestr danych, zestaw rejestrów, rozszerzenie znaku, przesunięcia, ALU, sterowanie ALU, jednostka sterująca i łączące je przewody. Te komponenty są chronione i nie można ich usunąć, ale można je przesuwać, a ich przewody można narysować od nowa.',
		add: {
			title: 'Dodawanie komponentów',
			intro: 'Przeciągnij komponent z sekcji **{app:sidebar.components}** na obszar roboczy albo kliknij go, aby umieścić go na środku widoku. Można dodać:',
			items: [
				'multipleksery z 2 do 16 wejściami;',
				'stałe o dowolnej wartości i szerokości;',
				'bramki logiczne AND, OR, NOT, NAND, NOR, XOR i XNOR, działające na sygnałach 1-bitowych.',
			],
			after: 'Nowy komponent zostaje zaznaczony zaraz po pojawieniu się, więc jego inspektor od razu się otwiera.',
			figureAlt: 'Sekcja komponentów',
			caption: 'Komponenty ścieżki danych.',
		},
		select: {
			title: 'Zaznaczanie, przesuwanie i usuwanie',
			items: [
				'Kliknij komponent lub przewód, aby go zaznaczyć. Kliknij puste miejsce, aby wyczyścić zaznaczenie.',
				'Przytrzymaj [[shift]] i przeciągnij po obszarze roboczym, aby zaznaczyć ramką kilka elementów, albo przytrzymaj [[mod]] podczas klikania, aby dodawać elementy do zaznaczenia. Ramka zaznacza także zagięcia przewodów wewnątrz niej.',
				'Przeciągnij komponent, aby go przesunąć. Zaznaczone komponenty przesuwają się razem, wraz z przewodami między nimi i zaznaczonymi zagięciami.',
				'Pozycje przyciągają się do siatki, gdy opcja **{app:sidebar.snapToGrid}** jest włączona. Przytrzymaj [[alt]] podczas przeciągania, aby swobodnie umieścić komponent lub zagięcie.',
				'Naciśnij [[delete]] lub [[backspace]] albo użyj przycisku **{app:common.delete}** w inspektorze, aby usunąć zaznaczenie. Usunięcie komponentu usuwa też jego przewody.',
			],
		},
		wires: {
			title: 'Rysowanie przewodów',
			text: 'Porty to kropki na krawędziach każdego komponentu. Przeciągnij od portu wyjściowego do portu wejściowego, aby narysować przewód. Podczas rysowania naciśnij [[space]], aby ustalić zagięcie pod wskaźnikiem i kontynuować w innym kierunku. Połączenia bez sensu są odrzucane: wyjścia nie można połączyć z wyjściem, a większość wejść przyjmuje jeden przewód. Wejścia multipleksera przyjmują dwa, więc wejście można zbudować z połączonych magistral, na przykład z górnych bitów PC i pola skoku.',
			hover: 'Najedź wskaźnikiem na port, aby zobaczyć jego nazwę, szerokość i to, czy jest poprawnie połączony.',
		},
		bends: {
			title: 'Edycja zagięć',
			intro: 'Zaznacz przewód, aby pokazać jego zagięcia:',
			items: [
				'przeciągnij pełny punkt, aby przesunąć zagięcie;',
				'przeciągnij jeden z pustych punktów w środku odcinka, aby utworzyć nowe zagięcie;',
				'kliknij zagięcie prawym przyciskiem, aby je usunąć;',
				'[[mod]] + kliknięcie zagięcia dodaje je do zaznaczenia lub z niego usuwa. Przeciągnięcie zaznaczonego zagięcia przesuwa wszystkie.',
			],
			after: 'Zagięcia przewodu pojawiają się także wtedy, gdy zaznaczony jest jeden z jego komponentów.',
			figureAlt: 'Zaznaczony przewód z zagięciami',
			caption: 'Zaznaczony przewód od rejestru B do multipleksera.',
		},
		widths: {
			title: 'Szerokości magistral',
			text: 'Każdy port pokazuje swoją szerokość w nawiasach kwadratowych, na przykład `[32]`. Przewód ma szerokość wyjścia, z którego wychodzi, chyba że ustawisz mniejszą: zaznacz przewód i zmień jego szerokość w inspektorze albo użyj sekcji **{app:inspector.outgoingWires}** komponentu.',
			errors: 'Wejście, które otrzymuje inną liczbę bitów niż oczekuje lub nie jest połączone, jest rysowane na czerwono. Sekcja **{app:inspector.inputs}** inspektora wyjaśnia każdy przypadek, na przykład „Otrzymane bity: 16 z 32”.',
			figureAlt: 'Przewód 16-bitowy na wejściu 32-bitowym, na czerwono',
			caption: 'Przewód zawężony do 16 bitów na wejściu, które oczekuje 32.',
		},
		parts: {
			title: 'Stałe, bramki i rejestry',
			items: [
				'**Stałe** mają wartość i szerokość. Inspektor ostrzega, gdy wartość nie mieści się w szerokości.',
				'**Bramki logiczne** mają 1-bitowe wejścia i wyjście. Przycisk **{app:inspector.flip}** przenosi wejścia na prawą stronę, co pomaga przy przewodach biegnących od prawej do lewej.',
				'Przycisk **{app:inspector.rotate}** obraca multiplekser, bramkę lub stałą o ćwierć obrotu w prawo wokół jej środka. Porty obracają się razem z komponentem, a przewody pozostają połączone.',
				'Rejestr danych pamięci oraz rejestry A, B i ALUOut mogą dostać **wejście zezwolenia zapisu**: wejście sterujące, które decyduje, kiedy rejestr jest zapisywany.',
			],
		},
		muxes: {
			title: 'Multipleksery',
			text: 'Przyciskami **−** i **+** w inspektorze zmienisz liczbę wejść. Wejście wyboru rośnie wraz z nimi: 2 wejścia wymagają 1 bitu, 3 lub 4 wejścia 2 bitów, aż do 4 bitów dla 16 wejść.',
			note: 'Jeśli wejście wyboru steruje sygnał sterujący, on również zostaje poszerzony, a jego nowe bity pojawiają się jako kolumny tablicy prawdy. Wejścia usunięte z multipleksera tracą swoje przewody.',
			after: 'Wejścia nowego multipleksera przyjmują szerokość podłączonych do nich przewodów, a jego wyjście — szerokość, którą mają wspólną.',
			figureAlt: 'Inspektor multipleksera',
			caption: 'Inspektor multipleksera z trzema wejściami.',
		},
		signals: {
			title: 'Sygnały sterujące',
			text: 'Zaznacz jednostkę sterującą, aby zobaczyć jej sygnały wyjściowe. Aby dodać sygnał, wpisz jego nazwę i szerokość (od 1 do 32 bitów) na końcu listy i naciśnij **{app:common.add}**. Nazwy mogą zawierać litery, cyfry, spacje, łączniki i podkreślenia i muszą być unikalne.',
			after: 'Nowy sygnał staje się pomarańczowym wyjściem jednostki sterującej, gotowym do połączenia, i dodaje do tablicy prawdy jedną kolumnę na bit. Dodane sygnały można na tej samej liście przemianować, zmienić ich szerokość lub je usunąć. Wbudowane sygnały zachowują nazwy; ich szerokość wynika z multiplekserów, którymi sterują.',
			figureAlt: 'Sygnały wyjściowe jednostki sterującej',
			caption: 'Sygnały wyjściowe jednostki sterującej z nowym sygnałem `{{newSignal}}`.',
		},
	},
	states: {
		title: 'Diagram stanów',
		intro: 'Diagram stanów to automat Moore’a jednostki sterującej. Otwiera się z 10 stanami projektu referencyjnego: pobranie rozkazu, dekodowanie, obliczenie adresu pamięci, dostęp do pamięci, zapis wyniku, wykonanie i zakończenie rozkazów typu R, rozgałęzienie i skok.',
		figureAlt: 'Diagram stanów jednostki sterującej',
		caption: 'Każdy stan wymienia wyjścia, które zmieniają się względem stanów do niego prowadzących.',
		edit: {
			title: 'Stany i przejścia',
			items: [
				'Dodaj stan z sekcji **{app:sidebar.components}**. Otrzymuje kolejny numer i nowy wiersz w tablicy prawdy.',
				'Narysuj przejście od dolnego portu jednego stanu do górnego portu innego. Jego zagięcia edytuje się tak jak zagięcia przewodów ścieżki danych.',
				'Dodane stany można usuwać. Ich wiersz znika, a kolejne stany otrzymują nowe numery. Stany referencyjne są chronione.',
			],
		},
		outputs: {
			title: 'Wyjścia stanu',
			text: 'Wewnątrz każdego stanu oraz w jego inspektorze widać wyjścia sterujące, których wartość zmienia się względem stanów do niego prowadzących. Gdy niektóre z jego wyjść nie są jeszcze określone w tablicy prawdy, inspektor o tym informuje. Przycisk **{app:inspector.openInTable}** otwiera tablicę w tym wierszu, a **{app:inspector.showInDatapath}** pokazuje, co robi ścieżka danych w tym stanie.',
		},
		inspectorAlt: 'Inspektor stanu 2',
		inspectorCaption: 'Inspektor stanu 2.',
	},
	tools: {
		title: 'Narzędzia panelu bocznego',
		intro: 'Pod komponentami panel boczny obu diagramów ma sekcje do ustawiania obszaru roboczego, wyszukiwania, sprawdzania projektu i porządkowania go.',
		canvas: {
			title: '{app:sidebar.canvas}',
			items: [
				'**{app:sidebar.gridStyle}**: kropki, linie lub nic za diagramem. **{app:sidebar.gridSize}**: 5 lub 10 pikseli.',
				'Opcja **{app:sidebar.snapToGrid}** utrzymuje komponenty i zagięcia na siatce. Przytrzymaj [[alt]] podczas przeciągania, aby umieścić je swobodnie.',
				'Opcja **{app:sidebar.busWidths}** pokazuje lub ukrywa szerokości w nawiasach. Opcja **{app:sidebar.portNames}** pokazuje nazwy portów zawsze, tylko pod wskaźnikiem albo nigdy. Obie są dostępne tylko na ścieżce danych.',
				'Opcja **{app:sidebar.minimap}** pokazuje lub ukrywa mapę poglądową.',
				'Opcja **{app:sidebar.lockCanvas}** chroni diagram podczas nauki lub prezentacji: niczego nie można przesunąć, połączyć, dodać ani usunąć, dopóki go nie odblokujesz, tutaj lub kłódką na obszarze roboczym.',
				'Przycisk **{app:sidebar.resetSettings}** przywraca wartości domyślne tej sekcji.',
			],
			figureAlt: 'Sekcja obszaru roboczego w panelu bocznym',
			caption: 'Ustawienia obszaru roboczego ścieżki danych.',
		},
		view: {
			title: '{app:sidebar.view}',
			items: [
				'Pole **{app:sidebar.zoom}** pokazuje bieżące powiększenie, a **100 %** wraca do rzeczywistego rozmiaru. Pasek narzędzi w prawym górnym rogu obszaru roboczego ma te same przyciski, dopasowuje cały diagram i pobiera go jako obraz.',
				'Przycisk **{app:sidebar.fitSelection}** powiększa zaznaczone elementy.',
				'Pole **{app:sidebar.search}** znajduje komponenty, sygnały sterujące i stany po nazwie; na diagramie stanów znajduje też wyjścia każdego stanu. Wybierz wynik myszą albo klawiszami [[arrows]] i [[enter]], aby go zaznaczyć i pokazać w widoku.',
			],
		},
		check: {
			title: '{app:sidebar.check}',
			text: 'Ta sekcja wymienia problemy diagramu, a jej tytuł pokazuje ich liczbę nawet wtedy, gdy jest zwinięta. Na ścieżce danych są to wejścia niepołączone lub otrzymujące inną liczbę bitów niż oczekują. Na diagramie stanów są to stany z nieokreślonymi wyjściami, bez przejścia wychodzącego lub nieosiągalne ze stanu 0. Kliknij problem albo przycisk **{app:sidebar.nextProblem}**, aby go zaznaczyć i pokazać w widoku.',
			figureAlt: 'Problemy nowego multipleksera w sekcji Sprawdzanie',
			caption: 'Nowy multiplekser, którego wejścia nie są jeszcze połączone.',
			highlight:
				'Na ścieżce danych opcja **{app:sidebar.highlight}** pokazuje, co robi ścieżka danych w jednym ze stanów jednostki sterującej. Wartość każdego sygnału sterującego pojawia się obok jego wyjścia, a przewody aktywnych sygnałów są wyróżnione, podobnie jak wejścia wybierane przez każdy multiplekser. Cała reszta blednie. Inspektor stanu otwiera ten widok przyciskiem **{app:inspector.showInDatapath}**.',
			highlightAlt: 'Ścieżka danych z wyróżnionym stanem 0',
			highlightCaption: 'Stan 0, pobranie rozkazu: odczyt pamięci, zapis IR i ścieżka obliczająca PC + 4.',
		},
		align: {
			title: '{app:sidebar.align}',
			text: 'Zaznacz co najmniej dwa komponenty, aby wyrównać ich lewe boki, środki lub prawe boki albo górne krawędzie, środki lub dolne krawędzie. Przy trzech lub więcej przyciski rozmieszczania rozstawiają je równomiernie. Wyrównanie jest jednym krokiem historii, jak każde inne przesunięcie.',
		},
	},
	table: {
		title: 'Tablica prawdy',
		intro: 'Tablica prawdy ma jeden wiersz na stan i jedną kolumnę na każdy bit każdego sygnału sterującego. Sygnały szersze niż jeden bit są zgrupowane pod swoją nazwą, z numerem każdego bitu.',
		figureAlt: 'Pierwsze wiersze tablicy prawdy',
		caption:
			'Wiersze pokazują stan binarnie i dziesiętnie. Zacienione komórki zawierają wartości referencyjne i są zablokowane.',
		items: [
			'Kliknij komórkę i wpisz [[zero]], [[one]] lub [[x]] (dowolna). Fokus przechodzi do następnej komórki, więc wiersz można wypełnić samym pisaniem.',
			'Poruszaj się między komórkami za pomocą [[arrows]]. Usuń wartość komórki, aby pozostawić ją nieokreśloną.',
			'Wartości projektu referencyjnego są zablokowane. Jego wartości dowolne można zmieniać, podobnie jak każdą komórkę dodanych wierszy i kolumn.',
			'Przycisk **{app:table.exportCsv}** pobiera tablicę do użycia w arkuszu kalkulacyjnym lub innym narzędziu.',
		],
	},
	history: {
		title: 'Cofanie i ponawianie',
		intro: 'Każdą zmianę w projekcie można cofnąć: komponenty, przewody, zagięcia, właściwości, sygnały, stany, komórki tablicy, a nawet import lub przywrócenie projektu. Użyj przycisków ze strzałkami na górnym pasku lub klawiatury:',
		keys: ['[[mod]] + [[z]] cofa ostatnią zmianę.', '[[mod]] + [[y]] lub [[mod]] + [[shift]] + [[z]] ją ponawia.'],
		scope: 'Historia obejmuje wszystkie trzy widoki razem, ponieważ zmiana w jednym może wpłynąć na pozostałe. Podpowiedź każdego przycisku mówi, którą zmianę cofnie lub ponowi. Przeciągnięcie komponentu lub zagięcia liczy się jako jeden krok, podobnie jak wpisanie nazwy lub wartości w inspektorze. Zaznaczanie elementów nie jest zmianą.',
		note: 'Historia przechowuje ostatnie 100 zmian, dopóki strona jest otwarta. Po przeładowaniu strony zaczyna się od nowa; sam projekt zostaje zachowany.',
		fields: 'Podczas pisania w polu inspektora te klawisze działają na tekst pola. W tablicy prawdy działają na projekt.',
	},
	saving: {
		title: 'Zapisywanie i udostępnianie projektów',
		items: [
			'Twoja praca jest **zapisywana automatycznie** w przeglądarce, więc czeka, gdy wrócisz. Jest przechowywana osobno dla każdej przeglądarki i urządzenia.',
			'Przycisk **{app:sidebar.exportProject}** pobiera projekt jako plik JSON: użyj go, aby zachować kopię, przenieść się na inny komputer lub oddać ćwiczenie.',
			'Przycisk **{app:sidebar.importProject}** otwiera plik projektu. Plik jest sprawdzany, zanim zastąpi bieżący projekt.',
			'Przycisk **{app:sidebar.resetProject}** po potwierdzeniu wraca do projektu referencyjnego. Jeśli zrobisz to przez pomyłkę, cofnij zmianę.',
		],
		image: 'Aby umieścić diagram w sprawozdaniu, użyj przycisku obrazu na pasku narzędzi obszaru roboczego: pobiera cały diagram, z przewodami, jako obraz PNG.',
	},
	settings: {
		title: 'Język i motyw',
		items: [
			'**{app:topBar.language}**: menu z globusem na górnym pasku oferuje angielski amerykański, hiszpański z Hiszpanii, kataloński, niemiecki z Niemiec, grecki, francuski z Francji, włoski, polski, portugalski z Portugalii, rosyjski oraz chiński w znakach uproszczonych i tradycyjnych. Hiszpański używa nazw z hiszpańskiego wydania podręcznika; pozostałe języki zachowują nazwy sygnałów z wydania angielskiego.',
			'Robot oznacza języki przetłumaczone maszynowo: wszystkie oprócz angielskiego i hiszpańskiego.',
			'**Motyw**: przycisk obok języka przełącza między motywem systemowym, jasnym i ciemnym.',
			'Ustawienia obszaru roboczego są opisane razem z innymi narzędziami panelu bocznego.',
		],
	},
	shortcuts: {
		title: 'Klawiatura i mysz',
		keysHeader: 'Klawisze',
		actionHeader: 'Działanie',
		mac: 'Na Macu używaj [[cmd]] zamiast [[ctrl]] i [[option]] zamiast [[alt]].',
	},
};
