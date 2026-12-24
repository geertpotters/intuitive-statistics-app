/* German texts. The keys are those of en.js; a text that is missing here is shown in English. */
LANG.de = {
  name: 'Deutsch',
  ui: {
    title: 'Intuitive Statistik für die Biologie',
    home: 'Alle Module',
    intro: 'Ändere eine Einstellung, beobachte, was passiert, und finde heraus, warum. Jedes Experiment gehört zu einem Modul des Kurses.',
    start: 'Mit Modul 1 beginnen',
    part1: 'Teil I: der Kern',
    part2: 'Teil II: Erweiterungen',
    ready: '{n} Experimente',
    soon: 'Noch nicht fertig',
    module: 'Modul {n}',
    predict: 'Erst vorhersagen',
    tryit: 'Zum Ausprobieren',
    finding: 'Was du gefunden haben solltest',
    rcode: 'Dasselbe in R',
    rnote: 'Dieser Code folgt deinen aktuellen Einstellungen. R zieht andere Zufallszahlen als diese App. Erwarte also dasselbe Muster und nicht dieselben Ziffern.',
    copy: 'Code kopieren',
    copied: 'Kopiert',
    reset: 'Zurück zu den Anfangswerten',
    prev: 'Zurück',
    next: 'Weiter',
    right: 'Genau.',
    wrong: 'Nicht ganz.',
    offline: 'Funktioniert ohne Internetverbindung. Nichts, was du hier tust, wird gespeichert oder verschickt.',
    simulated: 'Die Daten in dieser App sind simuliert, außer drei klassischen Datensätzen, die zu R gehören (PlantGrowth, iris und anscombe).'
  },
  modules: {
    1: 'Statistisch denken in der Biologie',
    2: 'Beschreibende Statistik',
    3: 'Korrelation und Kausalität',
    4: 'Schließende Statistik',
    5: 'Den richtigen Test wählen',
    6: 'Regressionsanalyse',
    7: 'Häufige Fallstricke',
    8: 'Von den Daten zur Entscheidung',
    9: 'Verallgemeinerte lineare Modelle',
    10: 'Versuchsplanung',
    11: 'Hauptkomponentenanalyse (PCA)',
    12: 'Reproduzierbarkeit und offene Daten',
    13: 'Zweifaktorielle ANOVA und mehrfaktorielle Versuche',
    14: 'Messwiederholungen und gemischte Modelle',
    15: 'Überlebenszeitanalyse',
    16: 'Resampling: Bootstrap und Permutationstests'
  },
  intro: {
    1: 'Du siehst nie die ganze Population, nur eine Stichprobe daraus. Was sagt dir diese Stichprobe, und wie weit kann sie danebenliegen?',
    2: 'Eine Liste von Zahlen sagt wenig. Wo liegt ihre Mitte, wie breit streut sie, und welchem Maß kannst du trauen, wenn sich die Daten schlecht benehmen?',
    3: 'Zwei Dinge gehen zusammen auf und ab. Verursacht das eine das andere, oder steckt etwas anderes dahinter?',
    4: 'Was kann dir eine Stichprobe über die Welt da draußen sagen? Und wie sagst du ehrlich, wie sicher du bist?',
    5: 'Es gibt viele Tests, und die meisten beantworten dieselben paar Fragen. Wie findest du den, der zu deinen Daten passt?',
    6: 'Eine Gerade durch eine Punktwolke kann erklären und vorhersagen. Wie zeichnest du sie, wie liest du sie, und wann solltest du ihr misstrauen?',
    7: 'Die meisten statistischen Fehler machen ehrliche Leute, die es eilig haben. Hier kannst du sie selbst machen, ohne Schaden.',
    8: 'Von Rohdaten zu einem Satz in deiner Arbeit: der ganze Weg, Schritt für Schritt, mit einer Entscheidung bei jedem Schritt.',
    9: 'Tot oder lebendig, vorhanden oder nicht, eine Anzahl Mutationen: Solche Daten folgen keiner Geraden mit normalverteilten Fehlern. Wie modellieren wir sie?',
    10: 'Keine statistische Methode kann ein schlecht geplantes Experiment retten. Was solltest du entscheiden, bevor du anfängst?',
    11: 'Vier Messungen pro Blüte oder 20 000 Gene pro Probe: Niemand kann so viele Dimensionen ansehen. Wie findest du die Ansicht, die am meisten zeigt?',
    12: 'Käme eine Kollegin oder du selbst nächstes Jahr mit denselben Daten zum selben Ergebnis? Ein paar Gewohnheiten machen den Unterschied.',
    13: 'Zwei Faktoren auf einmal: Genotyp und Wirkstoff, Licht und Dünger. Hängt die Wirkung des ersten vom zweiten ab?',
    14: 'Zehn Messungen an einem Fisch sind nicht zehn Fische. Wie nutzt du sie alle, ohne dir etwas vorzumachen?',
    15: 'Wie lange dauert es, bis etwas passiert? Und was machst du mit den Individuen, bei denen es noch nicht passiert ist?',
    16: 'Was, wenn es keine Formel gibt oder du ihren Annahmen nicht traust? Dann lass den Computer das Experiment wiederholen, mit den Daten, die du hast.'
  },
  exp: {
    '1.1': {
      tab: 'Stichprobe',
      title: 'Ein See, viele Fänge',
      lead: 'Du suchst das mittlere Gewicht der Barsche in einem See. Du kannst nicht alle wiegen, also wirfst du ein Netz aus. (Im See des Buches leben 20 000 Barsche. In diesem sind es 300, damit du jeden sehen kannst.)',
      params: { n: 'Fische pro Fang' },
      acts: { again: 'Netz noch einmal auswerfen' },
      reads: { pop: 'Mittelwert des Sees', cur: 'Mittelwert dieses Fangs', off: 'Dieser Fang liegt daneben um', range: 'Fänge bisher, kleinster bis größter' },
      lab: { x: 'Mittleres Gewicht (g)', lake: 'See', catch: 'dieser Fang', earlier: 'frühere Fänge', fish: 'Barsch von {v} g' },
      q: 'Du wirfst das Netz zweimal aus, jeweils für 30 Fische. Sind die beiden Mittelwerte gleich?',
      o: ['Ja, es ist derselbe See', 'Fast nie', 'Nur wenn die Fänge zufällig sind'],
      a: 1,
      why: 'Der See bleibt gleich, aber jeder Fang enthält andere Fische. Eine Zufallsstichprobe verhindert das nicht: Sie macht die Unterschiede erst vorhersagbar.',
      tries: [
        'Wirf zehn Netze für 3 Fische aus. Stelle den Fang dann auf 60 und wirf zehn weitere aus. Was passiert mit der Streuung der Striche?',
        'Finde einen Fang von 5 Fischen, der um mehr als 80 g danebenliegt. Hättest du das gewusst, ohne den See zu sehen?'
      ],
      find: 'Der Mittelwert des Sees ist ein Parameter: eine feste Zahl, die du nie zu sehen bekommst. Der Mittelwert eines Fangs ist eine Statistik: Du kennst ihn, aber ein anderer Fang gibt eine andere Zahl. Diese Variation zwischen Stichproben ist kein Fehler von dir. Sie ist immer da, wenn du mit einer Stichprobe arbeitest, und größere Fänge machen sie kleiner.'
    },
    '1.2': {
      tab: 'Standardfehler',
      title: 'Tausendmal fischen gehen',
      lead: 'In Wirklichkeit gehst du einmal fischen. Hier kannst du tausendmal gehen, jedes Mal den Mittelwert notieren und dir alle Mittelwerte zusammen ansehen.',
      params: { shape: 'Form des Sees', sd: 'Streuung der Fische, σ (g)', n: 'Fische pro Fahrt, n' },
      opts: { shape: { normal: 'Symmetrisch', skew: 'Schief', two: 'Zwei Gipfel' } },
      acts: { one: '1 Fahrt', hundred: '100 Fahrten', thousand: '1000 Fahrten', clear: 'Von vorn beginnen' },
      reads: { trips: 'Fahrten bisher', sdl: 'Streuung der Fische (SD)', sdm: 'Streuung der Mittelwerte, simuliert', se: 'Streuung der Mittelwerte, σ/√n' },
      lab: {
        x: 'Gewicht (g)',
        top: 'Die Fische im See, mit deinem letzten Fang',
        bottom: 'Der Mittelwert jeder Fahrt',
        theory: 'vorhergesagt durch σ/√n',
        bar: '{k} Fahrten mit einem Mittelwert von {a} bis {b} g'
      },
      q: 'Du willst die Streuung der Mittelwerte halbieren. Wie viel mehr Fische brauchst du pro Fahrt?',
      o: ['Doppelt so viele', 'Viermal so viele', 'Das hängt von der Form des Sees ab'],
      a: 1,
      why: 'Der Stichprobenumfang steht unter einer Wurzel. Die Streuung zu halbieren kostet viermal so viele Fische, egal wie der See aussieht.',
      tries: [
        'Mache 1000 Fahrten mit n = 10, dann mit n = 30 und mit n = 100. Wie viel genauer macht dich der zehnfache Aufwand?',
        'Senke die Streuung der Fische von 120 auf 60 g. Bevor du hinsiehst: Wird die untere Grafik breiter oder schmaler?',
        'Welcher Stichprobenumfang gibt einen Standardfehler von ungefähr 12 g?',
        'Wähle den See mit zwei Gipfeln und n = 1. Erhöhe n dann auf 2, 5 und 30. Wann verschwinden die zwei Gipfel aus der unteren Grafik?'
      ],
      find: 'Zwei verschiedene Fragen, zwei verschiedene Zahlen. Die Standardabweichung sagt, wie sehr sich die Fische voneinander unterscheiden, und sie schrumpft nicht, wenn du mehr davon fängst. Der Standardfehler sagt, wie sehr sich dein Mittelwert von Fahrt zu Fahrt unterscheiden würde, und er ist gleich σ/√n. All diese Mittelwerte liegen um den wahren Mittelwert: Eine faire Stichprobe ist unverzerrt, auch wenn sie danebenliegt. Simulation und Formel stimmen überein, und deshalb darfst du der Formel trauen, wenn du dir nur eine Fahrt leisten kannst. Die Mittelwerte bilden auch eine Glocke, selbst wenn der See das nicht tut.'
    },
    '1.3': {
      tab: 'Verzerrung',
      title: 'Mehr Fische flicken das Netz nicht',
      lead: 'Das eine Netz fängt jeden Fisch mit derselben Wahrscheinlichkeit. Das andere hat zu grobe Maschen, sodass kleine Fische durchschlüpfen. Beide fischen weiter.',
      params: { k: 'Wie stark das zweite Netz große Fische bevorzugt', n: 'Fische bisher' },
      acts: { again: 'Noch einmal fischen' },
      reads: { mu: 'Wahrer Mittelwert', fair: 'Faires Netz', sel: 'Selektives Netz', bias: 'Verzerrung des selektiven Netzes' },
      lab: { x: 'Gefangene Fische (logarithmische Skala)', y: 'Geschätztes mittleres Gewicht (g)', truth: 'wahrer Mittelwert', fair: 'faires Netz', sel: 'selektives Netz' },
      q: 'Das selektive Netz hat 50 Fische gefangen, und sein Mittelwert ist zu hoch. Was passiert nach 5000 Fischen?',
      o: ['Die Schätzung nähert sich dem wahren Mittelwert', 'Sie pendelt sich auf einem falschen Wert ein', 'Sie schwankt weiter'],
      a: 1,
      why: 'Mehr Fische machen die Schätzung stabil. Sie machen sie nicht richtig, denn jeder weitere Fisch geht durch dasselbe Netz.',
      tries: [
        'Stelle die Vorliebe auf 0. Jetzt sollten beide Netze dieselbe Geschichte erzählen.',
        'Stelle sie auf 0,3 und vergleiche die Netze bei 10 Fischen und dann bei 5000. Bis zu welcher Zahl konntest du die Verzerrung noch für Zufall halten?'
      ],
      find: 'Mehr Daten verringern das Rauschen und lassen die Verzerrung unberührt. Das selektive Netz wird sogar gefährlicher, je mehr es fängt: Die Schätzung wirkt immer sicherer, um den falschen Wert herum. Das passierte der amerikanischen Zeitschrift, die vor der Präsidentschaftswahl 1936 rund zehn Millionen Stimmzettel verschickte. Mehr als zwei Millionen kamen zurück, aber die Liste (Telefonbücher, Mitgliederlisten von Clubs, Autozulassungen) bildete die Wählerschaft nicht ab. Da hilft ein besseres Netz und kein größerer Fang.'
    },
    '1.4': {
      tab: 'Präzision',
      title: 'Zwei Arten danebenzuliegen',
      lead: 'Ein Gerät misst immer wieder dasselbe. Die Mitte der Zielscheibe ist der wahre Wert, und jeder Punkt ist eine Messung.',
      params: { bias: 'Systematischer Fehler (Verzerrung), nach rechts und oben', sd: 'Zufälliger Fehler (Streuung)', n: 'Anzahl der Messungen' },
      acts: { again: 'Noch einmal messen' },
      reads: { verdict: 'Dieses Gerät ist', off: 'Mittelwert, Abstand vom wahren Wert', spread: 'Streuung der Messungen' },
      verdicts: ['richtig und präzise', 'präzise und unrichtig', 'richtig und unpräzise', 'unrichtig und unpräzise'],
      lab: { mean: 'Mittelwert', shot: 'eine Messung' },
      q: 'Ein Gerät ist präzise und unrichtig. Was hilft?',
      o: ['Öfter messen', 'Das Gerät kalibrieren', 'Beides hilft gleich gut'],
      a: 1,
      why: 'Wiederholung mittelt den zufälligen Fehler heraus. Ein systematischer Fehler ist jedes Mal gleich und überlebt daher jede Zahl von Wiederholungen.',
      tries: [
        'Stelle alle vier Kombinationen her: präzise oder nicht, richtig oder nicht.',
        'Nimm eine große Streuung ohne Verzerrung und gehe von 5 auf 200 Messungen. Was macht der Mittelwert?',
        'Füge nun eine Verzerrung von 1,8 hinzu und mache dasselbe.'
      ],
      find: 'Bei der Präzision geht es um die Streuung der Messungen, bei der Richtigkeit um den Abstand zwischen ihrem Mittelwert und dem wahren Wert. Beides ist voneinander unabhängig. Mehr Wiederholungen bringen den Mittelwert eines unpräzisen Geräts näher ans Ziel, aber eine Verzerrung beheben sie nie. Ein kleiner Standardfehler sagt also nur etwas über die Präzision. (Hier nennen wir ein Gerät präzise, wenn die Streuung höchstens einen Ring beträgt, und richtig, wenn die Verzerrung es höchstens einen Ring von der Mitte wegbringt. In deiner eigenen Arbeit legst du diese Grenze selbst fest.)'
    },
    '2.1': {
      tab: 'Mittelwert, Median',
      title: 'Wo ist das Lineal im Gleichgewicht?',
      lead: 'Jeder Punkt ist ein Blatt, das bei seiner eigenen Länge auf einem Lineal liegt. Ziehe ein Blatt an eine andere Stelle (oder wähle es aus und nimm die Pfeiltasten) und beobachte, was Mittelwert und Median tun.',
      params: { sp: 'Art', n: 'Anzahl der Blätter' },
      opts: { sp: { sym: 'A. symmetrica', tail: 'B. caudata' } },
      acts: { twig: 'Den falsch beschrifteten Zweig hinzufügen oder entfernen', again: 'Andere Blätter pflücken' },
      reads: { mean: 'Mittelwert', median: 'Median', gap: 'Mittelwert minus Median', sd: 'Standardabweichung', iqr: 'Interquartilsabstand' },
      lab: { x: 'Blattlänge (mm)', mean: 'Mittelwert', median: 'Median', leaf: 'Blatt von {v} mm' },
      q: 'Ein Blatt entpuppt sich als Zweig von 500 mm. Welches Maß für die Mitte verschiebt sich am stärksten?',
      o: ['Der Mittelwert', 'Der Median', 'Beide gleich weit'],
      a: 0,
      why: 'Der Mittelwert ist der Punkt, an dem das Lineal im Gleichgewicht ist. Ein Gewicht weit von der Mitte zieht also kräftig. Der Median fragt nur, welches Blatt in der Mitte der Reihe steht.',
      tries: [
        'Ziehe das längste Blatt weiter nach rechts. Wann merkt der Median das?',
        'Vergleiche die beiden Arten mit 41 Blättern. Bei welcher gehen Mittelwert und Median auseinander?',
        'Füge den Zweig hinzu und vergleiche alle vier Zahlen vorher und nachher. Welche zwei bewegen sich kaum?'
      ],
      find: 'Der Mittelwert nutzt die Größe jedes Werts, der Median nur die Reihenfolge. Das macht den Median (und den Interquartilsabstand) robust und den Mittelwert (und die Standardabweichung) empfindlich gegenüber extremen Werten. Der Abstand zwischen Mittelwert und Median ist für sich schon nützlich: Ein Mittelwert weit über dem Median deutet auf einen Ausläufer rechts, einer weit darunter auf einen Ausläufer links. Gib bei einer schiefen Variable den Median mit dem Interquartilsabstand an.'
    },
    '2.2': {
      tab: 'Varianz',
      title: 'Blätter im Quadrat',
      lead: 'Wie weit liegen diese Blätter von ihrem Mittelwert entfernt? Jeder Abstand ist als echtes Quadrat gezeichnet. Ziehe ein Blatt und sieh, welche Quadrate wachsen.',
      params: { n: 'Anzahl der Blätter' },
      acts: { again: 'Andere Blätter pflücken' },
      reads: { dev: 'Abweichungen vom Mittelwert (mm)', sum: 'Summe der Abweichungen', ss: 'Summe der Quadrate', var: 'Varianz', sd: 'Standardabweichung' },
      lab: {
        x: 'Blattlänge (mm)',
        mean: 'Mittelwert {m} mm',
        leaf: 'Blatt von {v} mm',
        sq: 'quadrierte Abweichung eines Blatts',
        avg: 'Quadrat mit der Standardabweichung als Seite'
      },
      q: 'Ein Blatt liegt doppelt so weit vom Mittelwert entfernt wie ein anderes. Wie viel mehr trägt es zur Varianz bei?',
      o: ['Gleich viel', 'Doppelt so viel', 'Viermal so viel'],
      a: 2,
      why: 'Die Abweichung wird quadriert. Ein Quadrat mit doppelt so langer Seite hat die vierfache Fläche.',
      tries: [
        'Versuche, die Summe der Abweichungen auf etwas anderes als null zu bringen.',
        'Lege alle Blätter dicht zusammen und ziehe dann eines weit weg. Welcher Teil der Gesamtfläche gehört zu diesem einen Blatt?',
        'Welche Einheit hat die Varianz? Und warum lässt sich die Standardabweichung leichter angeben?'
      ],
      find: 'Abweichungen über und unter dem Mittelwert heben sich auf, immer, denn der Mittelwert ist der Gleichgewichtspunkt. Quadrate heben sich nicht auf, und sie geben entfernten Blättern viel Gewicht. Die Varianz ist das mittlere Quadrat (mit n − 1 unter dem Bruchstrich, siehe das nächste Experiment), in Quadratmillimetern. Ihre Wurzel bringt dich zurück zu Millimetern: die Standardabweichung, ungefähr der typische Abstand zwischen einem Blatt und dem Mittelwert.'
    },
    '2.3': {
      tab: 'Warum n − 1',
      title: 'Das fehlende Blatt',
      lead: 'Die wahre Varianz dieser Blätter ist 144 mm². Nimm viele kleine Stichproben, berechne die Varianz jeder Stichprobe auf zwei Arten und sieh, wo die Durchschnitte landen.',
      params: { n: 'Blätter pro Stichprobe, n' },
      acts: { one: '1 Stichprobe', hundred: '100 Stichproben', thousand: '1000 Stichproben', clear: 'Von vorn beginnen' },
      reads: {
        truth: 'Wahre Varianz',
        n: 'Durchschnitt, geteilt durch n',
        n1: 'Durchschnitt, geteilt durch n − 1',
        short: 'Erwarteter Fehlbetrag mit n',
        t: 'Stichproben bisher'
      },
      lab: {
        x: 'Anzahl der Stichproben (logarithmische Skala)',
        y: 'Durchschnittliche Schätzung der Varianz (mm²)',
        n: 'geteilt durch n',
        n1: 'geteilt durch n − 1',
        truth: 'wahre Varianz'
      },
      q: 'Du teilst die Summe der Quadrate durch n. Was bekommst du im Durchschnitt?',
      o: ['Die wahre Varianz', 'Zu wenig', 'Zu viel'],
      a: 1,
      why: 'Du misst die Abstände vom Mittelwert der Stichprobe selbst, und kein anderer Punkt liegt näher an diesen Blättern. Die Abstände zum wahren Mittelwert wären etwas größer.',
      tries: [
        'Nimm 1000 Stichproben von 2 Blättern und dann von 30. Wo spielt die Korrektur eine Rolle?',
        'Vergleiche den Fehlbetrag für n = 5 mit der Anzeige. Errätst du die Regel?'
      ],
      find: 'Teilen durch n gibt eine zu kleine Varianz, im Durchschnitt um den Bruchteil 1/n. Der Grund: Der Mittelwert der Stichprobe ist an die Stichprobe angepasst. Teilen durch n − 1 behebt genau das. Bei 2 Blättern verdoppelt die Korrektur das Ergebnis, bei 50 Blättern merkst du sie kaum. R teilt immer durch n − 1.'
    },
    '2.4': {
      tab: 'Robuste Streuung',
      title: 'Die Spannweite, die immer weiter wächst',
      lead: 'Drei Streuungsmaße für dieselben Blätter: die Spannweite, die Standardabweichung und der Interquartilsabstand. Du sammelst immer mehr Blätter aus einer Population, die sich nicht ändert.',
      params: { n: 'Anzahl der Blätter', out: 'Falsch beschriftete Zweige von 500 mm' },
      acts: { again: 'Andere Blätter pflücken' },
      reads: { range: 'Spannweite', sd: 'Standardabweichung', iqr: 'Interquartilsabstand' },
      lab: { x: 'Anzahl der Blätter (logarithmische Skala)', y: 'Streuung (mm)', range: 'Spannweite', sd: 'Standardabweichung', iqr: 'Interquartilsabstand' },
      q: 'Du misst 1000 Blätter statt 10, von denselben Bäumen. Was passiert mit der Spannweite?',
      o: ['Sie bleibt ungefähr gleich', 'Sie wächst', 'Sie schrumpft'],
      a: 1,
      why: 'Die Spannweite beruht auf den beiden extremsten Blättern. Je mehr Blätter du sammelst, desto eher triffst du auf ein sehr langes oder ein sehr kurzes.',
      tries: [
        'Wiederhole die Stichprobe einige Male. Welche der drei Linien ist am ruhigsten, sobald du 100 Blätter hast?',
        'Füge einen Zweig zu 50 Blättern hinzu und dann zu 1000. Welches Maß leidet am meisten, und welches ignoriert ihn?',
        'Wie viele Zweige brauchst du bei 10 Blättern, bis der Interquartilsabstand nachgibt?'
      ],
      find: 'Die Spannweite hängt nur von zwei Werten ab und kriecht mit dem Umfang deiner Stichprobe nach oben, während die Biologie dieselbe bleibt. Die Standardabweichung kommt zur Ruhe, aber einige extreme Werte blähen sie auf. Der Interquartilsabstand beschreibt die mittlere Hälfte der Daten und bemerkt Extreme kaum, solange sie nicht etwa ein Viertel der Stichprobe ausmachen.'
    },
    '2.5': {
      tab: 'Boxplots',
      title: 'Was die Box für sich behält',
      lead: 'Dieselben 150 Werte in drei Zeichnungen: ein Histogramm, ein Boxplot und ein Violinplot (die Form des Histogramms, geglättet und gespiegelt).',
      params: { shape: 'Form der Daten', bins: 'Anzahl der Balken im Histogramm' },
      opts: { shape: { one: 'Ein Gipfel', skew: 'Schief', two: 'Zwei Gipfel' } },
      acts: { again: 'Andere Werte ziehen' },
      reads: { five: 'Minimum · Q1 · Median · Q3 · Maximum', mean: 'Mittelwert', near: 'Werte innerhalb von 5 Einheiten um den Median' },
      lab: { hist: 'Histogramm', box: 'Boxplot', violin: 'Violinplot', x: 'Wert' },
      q: 'Deine Daten haben zwei getrennte Gipfel. Wo kannst du das sehen?',
      o: ['Im Boxplot', 'Im Histogramm', 'In beiden'],
      a: 1,
      why: 'Ein Boxplot zeichnet fünf Zahlen. Zwei Gipfel und ein einziger breiter Hügel können dieselben fünf haben.',
      tries: [
        'Wähle zwei Gipfel und sieh dir nur den Boxplot an. Hättest du etwas geahnt?',
        'Wie viele Werte liegen bei den Daten mit zwei Gipfeln nahe am Median?',
        'Stelle das Histogramm auf 2 Balken und dann auf 60. Was verlierst du jeweils?'
      ],
      find: 'Ein Boxplot eignet sich hervorragend, um Gruppen zu vergleichen, aber er zeigt fünf Zahlen und keine Form. Bei zwei Gipfeln kann sein Median sogar eine Stelle markieren, an der es keine Daten gibt. Histogramm und Violinplot zeigen die Gipfel. Die Anzahl der Balken ist wichtig: Zu wenige verbergen die Struktur, zu viele machen aus Zufall Struktur. Probiere also mehrere aus. Zwei Gipfel bedeuten oft, dass deine Stichprobe zwei Populationen enthält.'
    },
    '2.6': {
      tab: 'Gleiche Kennzahlen',
      title: 'Vier Datensätze in einer Tabelle',
      lead: '1973 baute der Statistiker Francis Anscombe vier kleine Datensätze. Sieh dir zuerst die Zahlen an, für alle vier. Erst danach die Grafiken.',
      params: { set: 'Datensatz', see: 'Grafik zeigen' },
      opts: { set: { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' }, see: { no: 'Noch nicht', yes: 'Ja' } },
      acts: {  },
      reads: { mx: 'Mittelwert von x', my: 'Mittelwert von y', sx: 'SD von x', sy: 'SD von y', r: 'Korrelation', line: 'Angepasste Gerade' },
      lab: {
        hidden: 'Gehe die vier Datensätze durch und vergleiche die Zahlen. Wie werden die Grafiken wohl aussehen?',
        pt: 'x = {x}, y = {y}',
        pic: 'Streudiagramm mit angepasster Gerade'
      },
      q: 'Zwei Datensätze haben dieselben Mittelwerte, Standardabweichungen und dieselbe Korrelation. Was sagt dir das über ihre Grafiken?',
      o: ['Sie sehen sich ähnlich', 'Sie haben dieselbe Form und andere Werte', 'Fast nichts'],
      a: 2,
      why: 'Viele sehr verschiedene Punktwolken teilen sich dieselben paar Zahlen. Die vier in diesem Experiment sind der bekannteste Beweis.',
      tries: [
        'Welchen der vier würdest du mit einer Geraden beschreiben wollen?',
        'Ziehe in Datensatz III den Ausreißer zurück auf die Gerade. Was passiert mit der Korrelation?',
        'Ziehe in Datensatz IV den Punkt ganz rechts nach unten. Was bleibt vom Zusammenhang übrig?'
      ],
      find: 'Die Zahlen stimmen auf zwei Dezimalstellen überein, und die vier Geschichten haben nichts gemeinsam: eine Wolke um eine Gerade, eine Kurve, eine perfekte Gerade mit einem Ausreißer und ein einzelner Punkt, der einen Trend erzeugt. Keine Kennzahl hätte dich gewarnt. Zeichne also zuerst und rechne danach. (Diese Daten sind nicht simuliert. Sie gehören unter dem Namen anscombe zu R.)'
    },
    '2.7': {
      tab: 'Logarithmus',
      title: 'Ein paar sehr laute Gene',
      lead: 'Die Expression von 500 simulierten Genen. Die meisten sind still, einige sind äußerst aktiv. Was ist hier ein typisches Gen?',
      params: { sd: 'Länge des rechten Ausläufers', scale: 'Skala' },
      opts: { scale: { raw: 'Rohe Expression', log: 'log10' } },
      acts: { again: 'Andere Gene messen' },
      reads: {
        mean: 'Mittelwert, auf dieser Skala',
        median: 'Median, auf dieser Skala',
        below: 'Gene unter dem Mittelwert',
        top: 'Anteil der 25 aktivsten Gene an der gesamten Expression'
      },
      lab: { x: 'Expression', xlog: 'log10 der Expression', mean: 'Mittelwert', median: 'Median' },
      q: 'Wie viele der Gene liegen auf der Rohskala unter dem Mittelwert?',
      o: ['Ungefähr die Hälfte', 'Deutlich mehr als die Hälfte', 'Deutlich weniger als die Hälfte'],
      a: 1,
      why: 'Eine Handvoll sehr aktiver Gene zieht den Mittelwert nach oben, weg von den gewöhnlichen Genen. Unter dem Median liegt per Definition die Hälfte der Gene, unter dem Mittelwert liegen weit mehr.',
      tries: [
        'Wechsle zur Log-Skala. Was passiert mit dem Abstand zwischen Mittelwert und Median?',
        'Kürze den Ausläufer auf 0,1. Brauchst du dann noch einen Logarithmus?',
        'Mache den Ausläufer so lang wie möglich. Welcher Teil der gesamten Expression stammt von 25 Genen?'
      ],
      find: 'Expressionsdaten haben meist einen langen Ausläufer nach rechts, und dann beschreibt der rohe Mittelwert kaum ein Gen. Der Logarithmus zieht den Ausläufer ein. Die Verteilung wird annähernd symmetrisch, und der Mittelwert fällt auf das typische Gen zurück. Deshalb steht Expression fast überall auf einer Log-Skala: Die Skala passt zur Form der Daten.'
    },
    '3.1': {
      tab: 'Korrelation',
      title: 'Eng ist nicht dasselbe wie steil',
      lead: 'Der Korrelationskoeffizient r sagt, wie gut eine Gerade eine Punktwolke beschreibt. Verändere die Wolke oder ziehe einzelne Punkte und verfolge die Zahl.',
      params: { r: 'Stärke und Richtung', b: 'Wie steil die Wolke ist', n: 'Anzahl der Punkte' },
      acts: { again: 'Andere Punkte ziehen' },
      reads: { r: 'Korrelation r dieser Punkte', slope: 'Steigung der Geraden', mm: 'r, mit x in 1000-mal kleineren Einheiten' },
      lab: { x: 'x', y: 'y', pt: 'x = {x}, y = {y}' },
      q: 'Du machst die Wolke doppelt so steil, ohne mehr Streuung um die Gerade. Was passiert mit r?',
      o: ['Es verdoppelt sich', 'Es bleibt gleich', 'Es wird kleiner'],
      a: 1,
      why: 'Wenn y doppelt so stark variiert, strecken sich Gerade und Streuung gemeinsam. Wie eng die Punkte der Geraden folgen, ändert sich nicht, und nur das misst r.',
      tries: [
        'Stelle die Stärke auf 1 und ändere die Steilheit. Was macht r, und was macht die Steigung?',
        'Stelle die Stärke auf 0,2. Würdest du dich trauen, y aus x vorherzusagen?',
        'Nimm 10 Punkte mit Stärke 0 und ziehe einige neue Wolken. Wie weit von null kann r durch Zufall landen?',
        'Nimm 10 Punkte und ziehe einen davon in eine ferne Ecke. Was kann ein einziger Punkt anrichten?'
      ],
      find: 'Der Koeffizient läuft von −1 bis +1. Das Vorzeichen gibt die Richtung an, die Größe sagt, wie eng die Punkte einer Geraden folgen. Er hat keine Einheit, es ist also egal, ob du in Millimetern oder in Metern misst. Er sagt nicht, wie stark sich y ändert, wenn sich x ändert: Das ist die Steigung, das Thema von Modul 6. Und in einer kleinen Stichprobe kann ein einziger entfernter Punkt eine Korrelation erzeugen oder zerstören.'
    },
    '3.2': {
      tab: 'Keine Gerade',
      title: 'Das Enzym, an dem der Koeffizient scheitert',
      lead: 'Ein Enzym arbeitet bei etwa 40 °C am besten. Darunter ist es langsam, darüber zerfällt das Protein. Wähle den Temperaturbereich, in dem du misst.',
      params: { lo: 'Niedrigste Temperatur (°C)', hi: 'Höchste Temperatur (°C)', fit: 'Form des Modells' },
      opts: { fit: { line: 'Gerade', curve: 'Quadratische Kurve' } },
      acts: { again: 'Messungen wiederholen' },
      reads: { r: 'Korrelation r (Pearson)', rho: 'Rangkorrelation ρ (Spearman)', r2: 'R² des Modells', win: 'Verwendeter Bereich' },
      lab: { x: 'Temperatur (°C)', y: 'Enzymaktivität (relativ)', pt: '{t} °C: Aktivität {a}' },
      q: 'Du misst von 10 bis 70 °C und findest einen deutlichen Buckel. Wie groß wird r ungefähr sein?',
      o: ['Nahe 1', 'Nahe 0', 'Nahe −1'],
      a: 1,
      why: 'Anstieg und Abfall heben sich auf, also ist keine Gerade besser als eine waagrechte. Der Koeffizient beantwortet seine eigene Frage ehrlich: Es gibt keinen linearen Trend.',
      tries: [
        'Finde einen Bereich, in dem r über 0,9 liegt, und einen anderen, in dem es unter −0,9 liegt.',
        'Erhöhe die höchste Temperatur auf 100 °C. Wem folgt das Vorzeichen von r jetzt?',
        'Gehe zurück zu 10 bis 70 °C und vergleiche r mit ρ. Helfen Ränge?',
        'Wechsle zur quadratischen Kurve. Was passiert mit R²?'
      ],
      find: 'Eine Korrelation nahe null bedeutet, dass es keinen linearen Zusammenhang gibt. Sie bedeutet nicht, dass es keinen Zusammenhang gibt. Dasselbe Enzym gibt ein r nahe +1, 0 oder −1, je nachdem, welchen Bereich du gerade untersuchst. Ränge reparieren nur einen Zusammenhang, der immer steigt oder immer fällt, bei einem Buckel helfen sie also nicht. Was hilft, ist ein Modell mit der richtigen Form. Und diese Form kennst du erst, wenn du die Grafik angesehen hast.'
    },
    '3.3': {
      tab: 'Vier Geschichten',
      title: 'Bringen Störche die Babys?',
      lead: 'In zwanzig Regionen geht die Zahl der Störche mit der Zahl der Hausgeburten einher. Vier verschiedene Welten können diese Grafik hervorbringen. Wie findest du heraus, in welcher du lebst?',
      params: { world: 'Was wirklich passiert', how: 'Was du tust' },
      opts: {
        world: { xy: 'Störche bringen Babys', yx: 'Babys locken Störche an', z: 'Ländliche Regionen haben von beidem mehr', luck: 'Zufall' },
        how: { see: 'Nur hinsehen', hold: 'Gleich ländliche Regionen vergleichen', give: 'Die Zahl der Störche auslosen' }
      },
      acts: { again: 'Zwanzig andere Regionen untersuchen' },
      reads: { r: 'Korrelation r', p: 'p-Wert', say: 'Verursachen Störche Geburten?' },
      lab: {
        nx: 'Störche',
        ny: 'Hausgeburten',
        nz: 'Ländlichkeit',
        x: 'Störche',
        xgive: 'Störche, ausgelost',
        y: 'Hausgeburten',
        cut: 'durchtrennt',
        held: 'konstant gehalten',
        coin: 'ausgelost',
        none: 'gar keine Pfeile',
        size: 'Größere Punkte sind ländlichere Regionen.',
        open: 'das kannst du noch nicht sagen',
        yes: 'ja, so scheint es',
        no: 'keine Spur davon'
      },
      q: 'Die Ländlichkeit treibt beide Zahlen an. Was bleibt von der Korrelation, wenn du gleich ländliche Regionen vergleichst?',
      o: ['Es bleibt gleich', 'Sie verschwindet', 'Sie kehrt sich um'],
      a: 1,
      why: 'Wenn die Ländlichkeit die einzige Verbindung zwischen Störchen und Geburten ist, dann verbindet die beiden nichts mehr in Regionen, die gleich ländlich sind.',
      tries: [
        'Sieh nur hin und gehe die vier Welten durch. Siehst du einen Unterschied zwischen den Grafiken?',
        'Wähle den Zufall und untersuche zwanzig andere Regionen. Was passiert mit dem Zusammenhang?',
        'Lose nun die Zahl der Störche aus. In welcher der vier Welten überlebt der Zusammenhang?',
        'In welcher Welt überlebt der Zusammenhang den Vergleich gleich ländlicher Regionen, und würdest du das einen Beweis nennen?'
      ],
      find: 'Vier Welten, eine Grafik: Der Koeffizient sieht zwei Spalten mit Zahlen und nie die Geschichte dahinter. Neue Daten entlarven einen Zufall. Die dritte Variable konstant zu halten entlarvt eine Störvariable, aber nur eine, an die du gedacht und die du gemessen hast. Ein Experiment leistet mehr: Wenn du die Störche per Los zuteilst, durchtrennst du jeden Pfeil, der auf sie zeigt, auch die unbekannten. Der Zusammenhang, der dann bleibt, kommt von den Störchen.'
    },
    '3.4': {
      tab: 'Simpson',
      title: 'Alle gewinnen, der Durchschnitt verliert',
      lead: 'Kranke erhalten verschiedene Dosen eines Medikaments, und du notierst, wie gut sie sich erholen. Einige waren leicht krank, andere schwer. Sieh dir zuerst alle zusammen an.',
      params: {
        gap: 'Wie viel schlechter sich schwer Kranke erholen',
        dose: 'Wie viel mehr Medikament schwer Kranke bekommen',
        slope: 'Wahre Wirkung einer Einheit des Medikaments',
        view: 'Ansehen'
      },
      opts: { view: { pool: 'Alle Kranken zusammen', split: 'Die zwei Gruppen getrennt' } },
      acts: { again: 'Andere Kranke behandeln' },
      reads: { all: 'Korrelation, alle Kranken', mild: 'Korrelation, leichte Fälle', severe: 'Korrelation, schwere Fälle' },
      lab: { x: 'Dosis', y: 'Erholungswert', mild: 'leicht', severe: 'schwer', hid: 'trenne zuerst die Gruppen' },
      q: 'In beiden Gruppen geht eine höhere Dosis mit besserer Erholung einher. Kann der Trend über alle Kranken fallen?',
      o: ['Nein, das ist unmöglich', 'Ja, wenn sich die Gruppen stark genug unterscheiden', 'Nur durch einen Fehler'],
      a: 1,
      why: 'Wenn die Kränksten die höchsten Dosen bekommen und sich trotzdem schlechter erholen, liegt ihre Wolke tiefer und weiter rechts. Eine Gerade durch beide Wolken fällt dann.',
      tries: [
        'Sieh dir alle Kranken zusammen an. Würdest du das Medikament absetzen? Trenne nun die Gruppen.',
        'Bringe den Unterschied in der Dosis auf 0. Was passiert mit dem Paradox?',
        'Baue das Spiegelbild: ein Medikament, das in beiden Gruppen schadet und insgesamt zu helfen scheint.'
      ],
      find: 'Das ist das Simpson-Paradox: Ein Trend, der in jeder Gruppe gilt, kehrt sich um, wenn du die Gruppen zusammenlegst. Hier ist die Schwere der Krankheit eine Störvariable, denn sie bestimmt sowohl die Dosis als auch die Erholung. Die Rechnung stimmt in beiden Fällen. Die Frage ist, welcher Vergleich fair ist, und das kann nur beantworten, wer die Kranken kennt. Frage dich also vor dem Zusammenlegen: Welche Gruppen könnten sich in diesen Daten verstecken?'
    },
    '4.1': {
      tab: 'Konfidenzintervall',
      title: 'Hundert Netze, fünf davon leer',
      lead: 'Hundert Forschungsgruppen fangen jeweils ihre eigene Stichprobe von Barschen aus dem See von Modul 1, und jede berechnet ein Konfidenzintervall. Der wahre Mittelwert ist 450 g. Wie viele haben ihn im Netz?',
      params: { n: 'Fische pro Studie', level: 'Konfidenzniveau (%)' },
      acts: { again: 'Weitere 100 Studien', many: '1000 Studien mehr', clear: 'Von vorn beginnen' },
      reads: { now: 'Studien auf dem Bildschirm, die die Wahrheit fangen', all: 'Alle Studien bisher', wide: 'Mittlere Breite eines Intervalls' },
      lab: { x: 'Mittleres Gewicht (g)', truth: 'wahrer Mittelwert', hit: 'fängt die Wahrheit', miss: 'verfehlt sie' },
      q: 'Du nimmst viermal so viele Fische pro Studie. Was passiert mit dem Anteil der 95%-Intervalle, die danebenliegen?',
      o: ['Es wird kleiner', 'Er bleibt bei etwa 5%', 'Er wird größer'],
      a: 1,
      why: 'Größere Stichproben machen jedes Intervall schmaler, und zwar genau so viel schmaler, dass immer noch 5% danebenliegen. Diesen Anteil legt das Konfidenzniveau fest, nicht der Stichprobenumfang.',
      tries: [
        'Gehe von 30 auf 120 Fische. Was ändert sich und was nicht?',
        'Stelle das Niveau auf 50% und dann auf 99%. Womit bezahlst du mehr Konfidenz?',
        'Wähle mit dem Finger ein Intervall und verdecke die Linie des wahren Mittelwerts. Könntest du sagen, ob es danebenliegt?'
      ],
      find: 'Die 95% beschreiben die Methode: Wenn du die Studie immer wieder durchführst, enthalten etwa 95% der Intervalle den wahren Wert. Über dein eines Intervall sagt das nichts aus. Es enthält die Wahrheit oder eben nicht. In Wirklichkeit hast du nur dieses eine, ohne die Linie des wahren Mittelwerts. Die Intervalle, die danebenliegen, sind keine Fehler. Sie sind der Preis für eine Methode, die in 95 von 100 Fällen funktioniert.'
    },
    '4.2': {
      tab: 'p-Wert',
      title: 'Wie überrascht solltest du sein?',
      lead: 'Du vergleichst die Höhe von Pflanzen in zwei Gruppen. Die obere Grafik zeigt, welche Unterschiede allein der Zufall liefern würde, wenn sich die Gruppen nicht wirklich unterschieden. Verschiebe dann den Unterschied, den du beobachtet hast.',
      params: { d: 'Beobachteter Unterschied (cm)', sd: 'Standardabweichung der Pflanzen (cm)', n: 'Pflanzen pro Gruppe' },
      acts: {  },
      reads: { se: 'Standardfehler des Unterschieds', t: 't', p: 'p-Wert (rote Fläche)', ci: '95%-Intervall', zero: 'Null liegt' },
      lab: {
        x: 'Unterschied der mittleren Höhe (cm)',
        null: 'Wenn nichts dahintersteckt',
        obs: 'beobachtet',
        ci: 'Deine Schätzung mit ihrem 95%-Intervall',
        in: 'im Intervall',
        out: 'außerhalb des Intervalls'
      },
      q: 'Was bedeutet p = 0,03?',
      o: [
        'Die Wahrscheinlichkeit, dass es keinen Effekt gibt, ist 3%',
        'Ohne Effekt treten mindestens so extreme Daten in 3% der Studien auf',
        'Der Effekt ist mit 97% Sicherheit echt'
      ],
      a: 1,
      why: 'Der p-Wert wird so berechnet, als gäbe es keinen Effekt. Er kann dir also nicht sagen, wie wahrscheinlich diese Annahme ist.',
      tries: [
        'Verschiebe den Unterschied, bis p knapp unter 0,05 liegt. Was passiert im selben Moment mit dem Intervall?',
        'Halte den Unterschied bei 2 cm und ändere die Zahl der Pflanzen. Wann wird derselbe Unterschied überraschend?',
        'Finde einen großen Unterschied mit einem großen p-Wert. Wie erklärst du das?'
      ],
      find: 'Die rote Fläche ist der p-Wert: wie oft allein der Zufall, ohne echten Unterschied, ein mindestens so extremes Ergebnis liefert wie deines. Das Intervall erzählt dieselbe Geschichte von der anderen Seite: Es schließt null genau dann aus, wenn p unter 0,05 liegt. Das Intervall sagt aber mehr, denn es zeigt auch, wie groß der Unterschied sein kann. Gib deshalb besser zuerst das Intervall an.'
    },
    '4.3': {
      tab: 'Echt oder wichtig',
      title: 'Ein Millimeter, hochsignifikant',
      lead: 'Zwei Gruppen von Pflanzen unterscheiden sich im Mittel um einen Millimeter, bei einer Höhe von zwölf Zentimetern. Niemand würde es merken. Miss nun immer mehr Pflanzen.',
      params: { d: 'Wahrer Unterschied (cm)', n: 'Pflanzen pro Gruppe' },
      acts: { again: 'Andere Pflanzen messen' },
      reads: {
        p: 'p-Wert',
        diff: 'Geschätzter Unterschied',
        ci: '95%-Intervall',
        rel: 'Unterschied, als Teil der Höhe',
        over: 'Wahrscheinlichkeit, dass eine zufällige Pflanze aus Gruppe B die höhere ist'
      },
      lab: {
        x: 'Höhe einer Pflanze (cm)',
        plants: 'Die zwei Gruppen von Pflanzen',
        a: 'Gruppe A',
        b: 'Gruppe B',
        dx: 'Unterschied der mittleren Höhe (cm)',
        zoom: 'Der Unterschied, aus der Nähe'
      },
      q: 'Der wahre Unterschied ist ein Millimeter. Kann er hochsignifikant werden?',
      o: ['Nein, er ist zu klein', 'Ja, mit genug Pflanzen', 'Nur aus Versehen'],
      a: 1,
      why: 'Mehr Pflanzen verkleinern den Standardfehler, ohne Ende. Früher oder später fällt jeder Unterschied, der nicht genau null ist, aus dem Rauschen heraus.',
      tries: [
        'Halte den Unterschied bei 0,1 cm und gehe von 10 auf 100 000 Pflanzen. Achte auf p und auf die beiden oberen Kurven. Was davon ändert sich?',
        'Stelle den Unterschied auf 0,02 cm mit 100 000 Pflanzen. Ist das signifikant?',
        'Jetzt das Gegenteil: 2 cm mit 10 Pflanzen pro Gruppe. Wiederhole das einige Male. Ist ein wichtiger Unterschied immer signifikant?'
      ],
      find: 'Der p-Wert sagt, ob du einen Unterschied durch das Rauschen hindurch sehen kannst. Er sagt nicht, ob dieser Unterschied wichtig ist. Mit einer sehr großen Stichprobe wird fast alles signifikant. Mit einer sehr kleinen kann ein wichtiger Effekt verborgen bleiben. Gib also die Größe des Effekts an, mit Einheit und Intervall, und lass die Biologie urteilen.'
    },
    '4.4': {
      tab: 'Teststärke',
      title: 'Zwei Arten, die Wette zu verlieren',
      lead: 'Die linke Kurve zeigt die Unterschiede, die du ohne Effekt erwarten darfst, die rechte jene, die du bei einem echten Effekt erwarten darfst. Die gestrichelte Linie ist deine Schwelle: Jenseits davon behauptest du einen Effekt.',
      params: { d: 'Wahrer Effekt (cm)', sd: 'Standardabweichung der Pflanzen (cm)', n: 'Pflanzen pro Gruppe', a: 'Signifikanzniveau α' },
      acts: {  },
      reads: {
        alpha: 'Fehlalarm (Typ I), wenn es keinen Effekt gibt',
        beta: 'Übersehener Effekt (Typ II), wenn es einen gibt',
        power: 'Teststärke',
        need: 'Pflanzen pro Gruppe für 80% Teststärke'
      },
      lab: { x: 'Beobachteter Unterschied (cm)', h0: 'kein Effekt', h1: 'echter Effekt', alpha: 'Fehlalarm', beta: 'übersehener Effekt', power: 'Effekt gefunden' },
      q: 'Du willst einen halb so großen Effekt finden. Wie viele Pflanzen brauchst du?',
      o: ['Doppelt so viele', 'Etwa viermal so viele', 'Gleich viele'],
      a: 1,
      why: 'Es ist wieder die Wurzel. Der Standardfehler muss halb so groß werden, und das kostet viermal so viele Pflanzen.',
      tries: [
        'Senke α sicherheitshalber von 0,05 auf 0,001. Was passiert mit den übersehenen Effekten?',
        'Wie viele Pflanzen pro Gruppe erfordert ein Effekt von 2 cm bei einer Standardabweichung von 3 cm? Und einer von 1 cm?',
        'Stelle die Zahl der Pflanzen auf 5. Würdest du anfangen, wenn das deine Studie wäre?'
      ],
      find: 'Du kannst auf zwei Arten verlieren: Du behauptest einen Effekt, den es nicht gibt, oder du übersiehst einen, den es gibt. Bei gleich vielen Pflanzen steigt das eine Risiko, wenn du das andere senkst. Nur mehr Daten (oder weniger Rauschen) senken beide. Die Teststärke ist die Wahrscheinlichkeit, einen Effekt bestimmter Größe zu finden, und du berechnest sie, bevor du anfängst. Für 2 cm bei einer Standardabweichung von 3 cm brauchst du 37 Pflanzen pro Gruppe, um 80% zu erreichen.'
    },
    '4.5': {
      tab: 'Der Tanz',
      title: 'Der Tanz des p-Werts',
      lead: 'Der Effekt ist echt, und er ist jedes Mal derselbe. Dreißig Gruppen führen dieselbe Studie durch, jede mit ihren eigenen Pflanzen. Hier sind ihre dreißig p-Werte.',
      params: { d: 'Wahrer Effekt (cm)', n: 'Pflanzen pro Gruppe' },
      acts: { again: 'Dreißig andere Studien durchführen', many: '1000 Studien durchführen' },
      reads: { sig: 'Studien mit p unter 0,05', span: 'Kleinstes und größtes p', pw: 'Erwarteter Anteil (die Teststärke)', many: 'Signifikant von 1000 Studien' },
      lab: { x: 'Studie', y: 'p-Wert (logarithmische Skala)', pt: 'Studie {i}: p = {p}', press: 'drücke den Knopf' },
      q: 'Dreißig Gruppen führen dieselbe Studie zu einem echten Effekt von 2 cm durch, mit 15 Pflanzen pro Gruppe. Wie ähnlich sind ihre p-Werte?',
      o: ['Fast gleich', 'Alle unter 0,05, aber verschieden', 'Alles, von sehr klein bis sehr groß'],
      a: 2,
      why: 'Der p-Wert wird aus einer Stichprobe berechnet, also schwankt er von Stichprobe zu Stichprobe wie jede andere Statistik. In einer kleinen Studie schwankt er wild.',
      tries: [
        'Nimm 60 Pflanzen pro Gruppe. Beruhigt sich der Tanz?',
        'Entferne den Effekt ganz. Wie viele der 30 Studien melden trotzdem etwas?',
        'Stell dir vor, dass nur die blauen Studien veröffentlicht werden. Was würde man beim Lesen glauben?'
      ],
      find: 'Ein p-Wert ist keine feste Eigenschaft eines Effekts. Er ist eine weitere Ziehung aus einer Verteilung. Mit 15 Pflanzen pro Gruppe findet weniger als die Hälfte der Studien diesen echten Effekt, und die anderen melden „nichts“. Das heißt nicht, dass sich die Studien widersprechen. Eine Studie mit genug Teststärke beruhigt den Tanz, und eine Studie zu wiederholen lehrt dich mehr, als auf einen einzigen p-Wert von 0,049 zu starren.'
    },
    '5.1': {
      tab: 'Entscheidungsbaum',
      title: 'Welcher Test war das noch mal?',
      lead: 'Zwei Fragen entscheiden fast alles: Was willst du wissen, und welche Art von Daten hast du gemessen? Beantworte sie eine nach der anderen, für deine eigene Studie oder für eine von unseren.',
      params: {  },
      acts: { study: 'Gib mir eine Studie', clear: 'Neu beginnen' },
      reads: { steps: 'Beantwortete Fragen', test: 'Test' },
      lab: {
        first: 'Beantworte zuerst die Fragen. Der Code des Tests, bei dem du ankommst, erscheint hier.',
        ask: {
          q: 'Was willst du wissen?',
          groups: 'Wie viele Gruppen vergleichst du?',
          pair: 'Woher stammen die zwei Messreihen?',
          shape2: 'Wie sehen die Messungen aus?',
          shape3: 'Wie sehen die Messungen aus?',
          shapeP: 'Wie sehen die Unterschiede innerhalb der Paare aus?',
          aim: 'Was willst du über die zwei gemessenen Variablen sagen?',
          line: 'Wie sieht der Zusammenhang aus?',
          cells: 'Wie groß sind die kleinsten erwarteten Häufigkeiten in deiner Tabelle?'
        },
        say: {
          q: {
            compare: 'Unterscheiden sich Gruppen in etwas, das ich gemessen habe?',
            relate: 'Gehen zwei gemessene Variablen miteinander einher?',
            assoc: 'Hängen zwei Kategorien zusammen (ich habe gezählt)?'
          },
          groups: { two: 'Zwei', more: 'Drei oder mehr' },
          pair: { sep: 'Verschiedene Individuen', same: 'Dieselben Individuen, zweimal' },
          shape2: { normal: 'Annähernd normal', skew: 'Schief oder mit Ausreißern' },
          shape3: { normal: 'Annähernd normal', skew: 'Schief oder mit Ausreißern' },
          shapeP: { normal: 'Annähernd normal', skew: 'Schief oder mit Ausreißern' },
          aim: { strength: 'Wie stark sie miteinander einhergehen', predict: 'Wie sehr sich y mit x ändert' },
          line: { straight: 'Annähernd eine Gerade', bent: 'Er steigt oder fällt immer weiter, aber nicht gerade' },
          cells: { big: 'Alle etwa 5 oder mehr', small: 'Mindestens eine unter etwa 5' }
        },
        test: {
          T: 't-Test für zwei Stichproben',
          PT: 'Gepaarter t-Test',
          PW: 'Wilcoxon-Vorzeichen-Rang-Test',
          MW: 'Mann-Whitney-U-Test',
          ANOVA: 'ANOVA, gefolgt von Tukey',
          KW: 'Kruskal-Wallis-Test, gefolgt von korrigierten paarweisen Tests',
          PEARSON: 'Pearson-Korrelation',
          SPEARMAN: 'Spearman-Rangkorrelation',
          REG: 'Regression',
          CHI: 'Chi-Quadrat-Test',
          FISHER: 'Exakter Test nach Fisher'
        },
        note: {
          T: 'Gib den Unterschied zwischen den Mittelwerten mit seinem Intervall an. In R verwendet t.test() die Version von Welch, die keine gleichen Varianzen braucht.',
          PT: 'Jedes Individuum ist seine eigene Kontrolle, also fällt die Variation zwischen den Individuen weg. Der Test arbeitet mit den Unterschieden.',
          PW: 'Das Gegenstück zum gepaarten t-Test, auf den Rängen der Unterschiede.',
          MW: 'Er vergleicht Ränge, also kann ein einzelner extremer Wert nicht alles bestimmen.',
          ANOVA: 'Die ANOVA sagt dir, dass es irgendwo einen Unterschied gibt. Tukey sagt dir, wo. Siehe Experiment 5.2.',
          KW: 'Der erste Test sagt, dass nicht alle Gruppen gleich sind, der zweite, welche Paare sich unterscheiden. Siehe Experiment 5.3.',
          PEARSON: 'Stärke und Richtung eines linearen Zusammenhangs. Siehe Modul 3.',
          SPEARMAN: 'Die Korrelation der Ränge. Sie fragt, ob y mit x immer weiter steigt (oder fällt), egal in welcher Form.',
          REG: 'Eine Gleichung mit einem Effekt in echten Einheiten: so viel mehr y pro Einheit x. Siehe Modul 6.',
          CHI: 'Er vergleicht deine Häufigkeiten mit denen, die du ohne Zusammenhang erwarten würdest. Siehe Experiment 5.4.',
          FISHER: 'Er beantwortet dieselbe Frage wie der Chi-Quadrat-Test und funktioniert auch bei kleinen Häufigkeiten.'
        },
        case: {
          fert: 'Du gibst 15 Pflanzen Dünger und 15 anderen Pflanzen keinen. Nach einem Monat misst du ihre Höhe, die annähernd normal verteilt aussieht.',
          hearts: 'Du misst den Ruhepuls von 12 Freiwilligen und noch einmal nach sechs Wochen Training. Die Veränderungen sehen annähernd normal aus.',
          sites: 'Du zählst Insekten in Fallen an drei Standorten, 12 Fallen pro Standort. In den meisten Fallen sind einige wenige Insekten, in manchen sehr viele.',
          light: 'Du ziehst Keimlinge bei schwachem, mittlerem und starkem Licht, jeweils 20 Pflanzen, und misst ihr Wachstum. Die Werte sehen annähernd normal aus.',
          mass: 'Du kennst die Körpermasse und die Stoffwechselrate von 40 Säugetieren und willst wissen, um wie viel die Rate pro Kilogramm steigt.',
          flowers: 'Du notierst für 80 Pflanzen, ob sie in der Sonne oder im Schatten stehen und ob ihre Blüten violett oder weiß sind. In jeder Zelle der Tabelle stehen mindestens 10 Pflanzen.',
          rare: 'Du notierst für 16 Orchideen, ob sie auf Kalk oder auf Sand stehen und ob ein Pilz vorhanden ist. In einer der Zellen erwartest du nur 4 Pflanzen.',
          parasites: 'Du zählst die Parasiten auf 15 Fischen aus einem See und 15 Fischen aus einem anderen. Einige Fische tragen extrem viele.',
          depth: 'Du misst das Licht in vielen Tiefen eines Sees. Es nimmt erst schnell ab, dann immer langsamer. Wie stark gehen Tiefe und Licht miteinander einher?'
        },
        hit: 'Diesen Test würden wir auch wählen.',
        miss: 'Wir kämen woanders an. Lies die Studie noch einmal: Welche Antwort passt nicht?'
      },
      q: 'Du vergleichst die Zahl der Parasiten auf Fischen aus zwei Seen, und einige Fische tragen extrem viele. Welcher Test?',
      o: ['t-Test für zwei Stichproben', 'Mann-Whitney-U-Test', 'Chi-Quadrat-Test'],
      a: 1,
      why: 'Du vergleichst zwei Gruppen, aber die Werte sind schief verteilt. Der Mann-Whitney-Test arbeitet mit Rängen, und extreme Werte bringen ihn nicht aus dem Tritt.',
      tries: [
        'Lass dir einige Studien geben und finde zu jeder den Test.',
        'Folge dem Baum für ein eigenes Experiment. Gibt es eine Frage, die du noch nicht beantworten kannst?',
        'Welche Frage fehlt in diesem Baum? (Um sie geht es in Experiment 5.5.)'
      ],
      find: 'Kaum jemand kennt alle Tests auswendig, und das musst du auch nicht. Ist deine Frage ein Vergleich, ein Zusammenhang oder eine Verbindung zwischen Kategorien? Ist die Zielgröße eine Zahl oder eine Kategorie, und sieht sie normal aus? Ein paar Antworten führen dich zum Test. Der Baum setzt eines voraus, ohne danach zu fragen: dass jede Messung von einem unabhängigen Individuum stammt. Stimmt das nicht, ist kein Zweig richtig. Zählungen, Ja-oder-Nein-Daten und zensierte Zeiten haben eigene Modelle (Module 9 und 15).'
    },
    '5.2': {
      tab: 'ANOVA, Tukey',
      title: 'Irgendwo, aber wo?',
      lead: 'Pflanzen wachsen bei schwachem, mittlerem und starkem Licht. Links siehst du jede Pflanze, rechts die drei Unterschiede zwischen den Gruppen, mit korrigierten Intervallen.',
      params: {
        a: 'Wahrer Mittelwert, schwaches Licht (cm)',
        b: 'Wahrer Mittelwert, mittleres Licht (cm)',
        c: 'Wahrer Mittelwert, starkes Licht (cm)',
        sd: 'Standardabweichung innerhalb einer Gruppe (cm)',
        n: 'Pflanzen pro Gruppe'
      },
      acts: { again: 'Andere Pflanzen ziehen' },
      reads: { f: 'F', p: 'p-Wert der ANOVA', ba: 'Mittel − schwach', ca: 'Stark − schwach', cb: 'Stark − mittel' },
      lab: {
        y: 'Wachstum (cm)',
        low: 'schwach',
        medium: 'mittel',
        high: 'stark',
        dx: 'Unterschied im mittleren Wachstum (cm)',
        sig: 'Intervall schließt null aus',
        ns: 'Intervall enthält null'
      },
      q: 'Die ANOVA ergibt p < 0,001. Was weißt du jetzt?',
      o: ['Alle drei Gruppen unterscheiden sich', 'Mindestens eine Gruppe unterscheidet sich von einer anderen', 'Starkes Licht wirkt am besten'],
      a: 1,
      why: 'Die ANOVA stellt eine einzige Frage: Könnten all diese Gruppen denselben Mittelwert haben? Lautet die Antwort nein, musst du noch herausfinden, welche sich unterscheiden.',
      tries: [
        'Alle drei Unterschiede sind echt. Ziehe einige Male andere Pflanzen: Welcher taucht immer wieder auf und verschwindet?',
        'Erhöhe die Zahl der Pflanzen auf 80. Zeigt sich dieser Unterschied jetzt jedes Mal?',
        'Mache die drei wahren Mittelwerte gleich und ziehe immer wieder neue Pflanzen. Wie oft gibt die ANOVA einen Fehlalarm?',
        'Erhöhe die Streuung innerhalb der Gruppen von 2 auf 6 cm. Was passiert mit F?'
      ],
      find: 'F vergleicht die Variation zwischen den Gruppen mit der Variation innerhalb der Gruppen. Ein großes F bedeutet, dass mindestens ein Mittelwert heraussticht. Tukey sieht sich dann alle Paare an und macht die Intervalle etwas breiter, als Preis für die mehrfachen Vergleiche. Und diese Intervalle sagen dir, wie groß jeder Unterschied ist. Ein Paar, dessen Intervall null enthält, ist damit nicht als gleich bewiesen: Mit 20 Pflanzen pro Gruppe bleibt ein echter Unterschied von 1 cm oft verborgen.'
    },
    '5.3': {
      tab: 'Ränge',
      title: 'Wer zuerst da war, egal mit welchem Vorsprung',
      lead: 'Zweimal dieselben Daten: links so, wie du sie gemessen hast, rechts als Ränge (der kleinste Wert bekommt 1, der nächste 2). Der eine Test nutzt die Werte, der andere nur die Ränge.',
      params: { k: 'Gruppen', shape: 'Form der Daten', n: 'Beobachtungen pro Gruppe', out: 'Ein extremer Wert in Gruppe A' },
      opts: { k: { two: 'Zwei', three: 'Drei' }, shape: { skew: 'Schief', normal: 'Normal' }, out: { no: 'Nein', yes: 'Ja' } },
      acts: { again: 'Andere Daten ziehen', many: '500 Studien durchführen' },
      reads: {
        t: 'p, t-Test (Werte)',
        w: 'p, Mann-Whitney (Ränge)',
        f: 'p, ANOVA (Werte)',
        kw: 'p, Kruskal-Wallis (Ränge)',
        pw: 'Korrigiertes p pro Paar',
        many: 'Von 500 Studien, p < 0,05 (Werte / Ränge)'
      },
      lab: {
        y: 'Messwert',
        rank: 'Rang',
        a: 'Standort A',
        b: 'Standort B',
        c: 'Standort C',
        line: 'Die waagrechten Linien zeigen den Mittelwert jeder Gruppe.',
        press: 'drücke den Knopf'
      },
      q: 'Ein Wert in Gruppe A stellt sich als zehnmal zu groß heraus. Was passiert mit dem Test auf den Rängen?',
      o: ['Er ändert sich so stark wie der t-Test', 'Er ändert sich kaum', 'Er ist nicht mehr brauchbar'],
      a: 1,
      why: 'Der höchste Wert hat den höchsten Rang, ob er nun um einen Millimeter gewinnt oder um einen Kilometer.',
      tries: [
        'Füge den extremen Wert hinzu und vergleiche beide p-Werte. Sieh dir dann die Linien in beiden Grafiken an.',
        'Führe mit normalen Daten ohne extremen Wert 500 Studien durch. Was kostet dich der Test auf Rängen?',
        'Führe noch einmal 500 Studien durch, mit schiefen Daten und einem extremen Wert. Wer gewinnt jetzt?',
        'Nimm drei Gruppen. Welche Paare unterscheiden sich nach der Korrektur?'
      ],
      find: 'Ränge werfen weg, wie weit die Werte auseinanderliegen, und behalten ihre Reihenfolge. Deshalb stören Ausreißer und Schiefe sie kaum. Der Preis ist klein: Bei normalen Daten findet der Test auf Rängen etwas weniger Effekte. Bei extremen Werten versagt dagegen der t-Test, weil ein einziger Wert sowohl den Mittelwert als auch die Streuung aufbläht. Bei drei oder mehr Gruppen sagt Kruskal-Wallis nur, dass sich etwas unterscheidet, und du brauchst noch korrigierte Tests pro Paar.'
    },
    '5.4': {
      tab: 'Chi-Quadrat',
      title: 'Violett in der Sonne, weiß im Schatten',
      lead: 'Du notierst die Farbe und den Standort von 80 Blüten. Hängt beides zusammen? Die gefüllten Kreise sind deine Häufigkeiten. Die Ringe zeigen, was du erwarten würdest, wenn der Standort keine Rolle spielte.',
      params: { a: 'Sonnig, violett', b: 'Sonnig, weiß', c: 'Schattig, violett', d: 'Schattig, weiß' },
      acts: {  },
      reads: {
        share: 'Violett in der Sonne / im Schatten',
        x: 'Chi-Quadrat',
        p: 'p, Chi-Quadrat-Test',
        fish: 'p, exakter Test nach Fisher',
        low: 'Kleinste erwartete Häufigkeit'
      },
      lab: {
        r0: 'sonnig',
        r1: 'schattig',
        c0: 'violett',
        c1: 'weiß',
        pic: 'Beobachtete und erwartete Häufigkeiten pro Zelle',
        key: 'Unter jedem Kreis: die beobachtete Häufigkeit, mit der erwarteten in Klammern.',
        part: 'Beitrag jeder Zelle zu Chi-Quadrat',
        shaky: '(unter 5)',
        empty: 'Eine Zeile oder Spalte ist leer. Dann gibt es nichts zu vergleichen.'
      },
      q: 'In der Sonne sind 75% der Blüten violett. Wann erwartest du ein Chi-Quadrat von null?',
      o: ['Wenn alle vier Häufigkeiten gleich sind, und nur dann', 'Wenn auch im Schatten 75% der Blüten violett sind', 'Wenn in der Sonne keine weißen Blüten stehen'],
      a: 1,
      why: 'Der Test vergleicht Anteile. Ist der Anteil violetter Blüten an beiden Standorten gleich, sagt dir der Standort nichts über die Farbe.',
      tries: [
        'Ändere die schattige Zeile, bis Kreise und Ringe zusammenfallen. Wie sehen die beiden Anteile dann aus?',
        'Teile alle Häufigkeiten durch fünf (6, 2, 3, 5). Die Anteile bleiben gleich. Was passiert mit p?',
        'Sieh dir diese kleinen Häufigkeiten noch einmal an. Wie weit liegen der Chi-Quadrat-Test und der exakte Test nach Fisher auseinander?'
      ],
      find: 'Die erwarteten Häufigkeiten folgen allein aus den Summen der Zeilen und Spalten, als hätten Farbe und Standort nichts miteinander zu tun. Jede Zelle steuert ihren eigenen Abstand zwischen beobachtet und erwartet bei, und Chi-Quadrat ist die Summe. Die Größe der Stichprobe zählt ebenso wie das Muster: Dieselben Anteile mit weniger Pflanzen beweisen weniger. Fällt eine erwartete Häufigkeit unter etwa 5, wird Chi-Quadrat wackelig, und der exakte Test nach Fisher ist sicherer. (R wendet auf eine Zwei-mal-zwei-Tabelle eine kleine Korrektur an, und wir auch.)'
    },
    '5.5': {
      tab: 'Pseudoreplikation',
      title: 'Zwei Fische und 240 Herzschläge',
      lead: 'Ein Zebrafisch bekommt einen Wirkstoff, ein anderer nicht. Du misst die Herzfrequenz jedes Fisches 120-mal. In diesem Experiment bewirkt der Wirkstoff überhaupt nichts.',
      params: { fish: 'Fische pro Gruppe', read: 'Messungen pro Fisch', sf: 'Standardabweichung zwischen Fischen (Schläge pro Minute)' },
      acts: { again: 'Andere Fische nehmen', many: '500 Studien durchführen' },
      reads: {
        naive: 'p, jede Messung gezählt',
        fair: 'p, ein Mittelwert pro Fisch',
        n: 'Messungen / Fische pro Gruppe',
        m1: 'Fehlalarme in 500 Studien, jede Messung',
        m2: 'Fehlalarme in 500 Studien, pro Fisch'
      },
      lab: {
        y: 'Herzfrequenz (Schläge pro Minute)',
        c: 'Kontrolle',
        t: 'Wirkstoff',
        key: 'Jede Wolke ist ein Fisch. Die Linie ist der Mittelwert dieses Fisches.',
        none: 'unmöglich mit einem Fisch',
        press: 'drücke den Knopf'
      },
      q: 'Du nimmst 120 Messungen an einem behandelten Fisch und 120 an einem Kontrollfisch. Wie groß ist deine Stichprobe pro Gruppe?',
      o: ['120', '1', '240'],
      a: 1,
      why: 'Der Wirkstoff ging an einen Fisch. Die 120 Messungen sagen dir sehr viel über diesen Fisch und fast nichts über Fische im Allgemeinen.',
      tries: [
        'Sieh dir den ersten p-Wert an und denke daran, dass der Wirkstoff nichts bewirkt. Nimm dann einige Male andere Fische.',
        'Führe 500 Studien durch. Wie oft gibt der naive Test einen Fehlalarm?',
        'Vergleiche 3 Fische mit 120 Messungen und 20 Fische mit 5 Messungen. Welcher Studie traust du?',
        'Stelle die Variation zwischen den Fischen auf 0. Liegt der naive Test immer noch falsch?'
      ],
      find: 'Messungen am selben Fisch ähneln einander. Ein Test, der jede Messung als eigenen Fisch zählt, glaubt weit mehr zu wissen, als er weiß, und mit einem Fisch pro Gruppe gibt er in den meisten Studien einen Fehlalarm. Die Abhilfe ist einfach: Frage dich, auf welche Einheit du die Behandlung angewendet hast (den Fisch, das Becken, die Parzelle), und werte einen Wert pro Einheit aus. Mehr Messungen machen jeden Fisch genauer. Nur mehr Fische sagen dir etwas über Fische. (Modul 14 zeigt, wie du alle Messungen ehrlich nutzt.)'
    },
    '6.1': {
      tab: 'Kleinste Quadrate',
      title: 'Zeichne deine eigene Gerade',
      lead: 'Größere Fische tragen mehr Eier. Fasse die beiden blauen Griffe und lege die Gerade so gut wie möglich durch die Punkte. Frage danach den Computer.',
      params: { n: 'Anzahl der Fische', sq: 'Quadrate zeigen' },
      opts: { sq: { yes: 'Ja', no: 'Nein' } },
      acts: { best: 'Beste Gerade zeigen', far: 'Einen seltsamen Fisch hinzufügen oder entfernen', again: 'Andere Fische fangen' },
      reads: { line: 'Deine Gerade: Eier =', mine: 'Summe der quadrierten Residuen', over: 'Verglichen mit der besten Geraden' },
      lab: {
        x: 'Körperlänge (cm)',
        y: 'Gelegegröße (Eier)',
        len: 'Länge',
        pt: '{x} cm, {y} Eier',
        left: 'Linker Griff, bei {v} Eiern',
        right: 'Rechter Griff, bei {v} Eiern',
        min: 'das ist das Minimum',
        more: '{p}% mehr'
      },
      q: 'Ein Fisch von 39,5 cm mit nur 40 Eiern taucht auf. Was macht die beste Gerade?',
      o: ['Sie ignoriert diesen Fisch', 'Sie neigt sich zu diesem Fisch hin', 'Sie rückt nach oben'],
      a: 1,
      why: 'Das Residuum dieses Fisches ist groß und zählt im Quadrat. Die Gerade kann die Summe stark senken, indem sie ihm nachgibt.',
      tries: [
        'Wie nah kommst du nach Augenmaß ans Minimum?',
        'Zeige die beste Gerade und bewege dann einen Griff ein wenig. Findest du eine Gerade mit einer kleineren Summe?',
        'Füge den seltsamen Fisch hinzu und zeige die beste Gerade noch einmal. Was passiert mit der Steigung? Und bei 20 Fischen statt 8?'
      ],
      find: 'Ein Residuum ist der senkrechte Abstand zwischen einem Punkt und der Geraden. Die Methode der kleinsten Quadrate wählt die Gerade, für die die Summe aller quadrierten Residuen so klein wie möglich ist, und davon gibt es genau eine. Wegen der Quadrate haben entfernte Punkte viel Gewicht, vor allem ganz links oder ganz rechts, wo sie wie eine Hand am Ende eines Hebels wirken. Sieh dir also immer die Punkte an, bevor du der Geraden traust.'
    },
    '6.2': {
      tab: 'summary(lm)',
      title: 'Das Kleingedruckte lesen',
      lead: 'Das gibt R nach einer Regression aus. Tippe auf eine Zahl in der Tabelle, und die Grafik zeigt, wofür sie steht.',
      params: { b1: 'Wahre Steigung (Eier pro cm)', sd: 'Rauschen um die Gerade (Eier)', n: 'Anzahl der Fische' },
      acts: { again: 'Andere Fische fangen' },
      reads: { slope: 'Steigung, mit 95%-Intervall', s: 'Standardfehler der Residuen', r2: 'R²' },
      lab: {
        x: 'Körperlänge (cm)',
        y: 'Gelegegröße (Eier)',
        pt: '{x} cm, {y} Eier',
        cap: 'Koeffizienten',
        say: {
          slope: 'Die Steigung: Ein um 1 cm längerer Fisch trägt im Mittel {b} Eier mehr. Das ist der Effekt, mit seiner Einheit.',
          int: 'Der Achsenabschnitt: Die Gerade sagt {a} Eier für einen Fisch von 0 cm voraus. Einen solchen Fisch gibt es nicht, deute also nichts hinein.',
          se: 'Der Standardfehler der Steigung ist {se}. Mit anderen Fischen fiele die Steigung etwas anders aus, irgendwo zwischen {lo} und {hi} (95%-Intervall).',
          t: 't ist die Schätzung geteilt durch ihren Standardfehler: Diese Steigung liegt {t} Standardfehler von null entfernt. Daraus folgt der p-Wert.',
          s: 'Der typische Abstand zwischen einem Fisch und der Geraden: {s} Eier. Das Band zeigt einen Standardfehler der Residuen auf jeder Seite.',
          r2: 'R² ist {r}: der Teil der Variation der Gelegegröße, der verschwindet, wenn du den Mittelwert (gestrichelt) durch die Gerade ersetzt.'
        }
      },
      q: 'Du verdoppelst das Rauschen um die Gerade. Was passiert mit der Steigung?',
      o: ['Sie wird halb so steil', 'Sie bleibt etwa gleich, aber du kennst sie weniger genau', 'Es verdoppelt sich'],
      a: 1,
      why: 'Die Steigung gehört zu den Fischen, das Rauschen zur Streuung um die Gerade. Mehr Rauschen vergrößert den Standardfehler, nicht die Steigung selbst.',
      tries: [
        'Tippe jede Zahl in der Tabelle einmal an. Welche würdest du in die Zusammenfassung deiner Arbeit schreiben?',
        'Erhöhe das Rauschen von 40 auf 150. Welche Zahlen ändern sich, und welche bleiben etwa gleich?',
        'Stelle die wahre Steigung auf 0 und fange einige Male andere Fische. Wie groß wird die Steigung durch Zufall?',
        'Gehe von 20 auf 250 Fische. Was passiert mit dem Standardfehler und was mit R²?'
      ],
      find: 'Von all diesen Zahlen zählt die Steigung mit ihrem Intervall am meisten: Sie sagt, wie sehr sich y mit x ändert, in echten Einheiten. Der Standardfehler sagt dir, wie genau du sie kennst, und t und p sagen, ob du sie von null unterscheiden kannst. R² sagt, wie eng die Punkte der Geraden folgen, hängt also vom Rauschen ab und kaum von der Zahl der Fische. Der Achsenabschnitt bedeutet nur dann etwas, wenn x = 0 möglich ist, wie im nächsten Experiment.'
    },
    '6.3': {
      tab: 'Kalibriergerade',
      title: 'Über dem höchsten Standard herrscht Schweigen',
      lead: 'Du hast die Absorbanz von sieben bekannten Proteinkonzentrationen doppelt gemessen und liest eine unbekannte Probe an der Geraden ab. Der gefärbte Teil ist der Bereich deiner Standards.',
      params: { c: 'Wahre Konzentration der unbekannten Probe (mg/ml)', world: 'Was der Assay über 1,2 mg/ml macht', sd: 'Messfehler (Absorbanz)' },
      opts: { world: { line: 'Bleibt linear', flat: 'Flacht ab' } },
      acts: { again: 'Noch einmal messen', show: 'Wahrheit zeigen oder verbergen' },
      reads: { eq: 'Angepasste Gerade', a: 'Absorbanz der unbekannten Probe', est: 'An der Geraden abgelesen', true: 'Wahre Konzentration', in: 'Verglichen mit den Standards' },
      lab: {
        x: 'Protein (mg/ml)',
        y: 'Absorbanz',
        std: 'Standard von {c} mg/ml: Absorbanz {a}',
        kstd: 'Standards',
        kest: 'deine unbekannte Probe',
        ktrue: 'die unbekannte Probe, in Wirklichkeit',
        kcurve: 'was der Assay wirklich macht',
        hid: 'verborgen',
        in: 'innerhalb',
        ok: 'in ihrem Bereich',
        out: 'über dem höchsten'
      },
      q: 'Die Absorbanz der unbekannten Probe liegt über deinem höchsten Standard. Was machst du?',
      o: ['Die Gerade verlängern und die Konzentration ablesen', 'Die Probe verdünnen und noch einmal messen', 'Den höchsten Standard angeben'],
      a: 1,
      why: 'Deine Standards sagen nichts über diesen Bereich. Verdünnen bringt die Probe dorthin zurück, wo du die Gerade kennst.',
      tries: [
        'Lies einige unbekannte Proben unter 1,2 mg/ml ab. Wie weit verfehlst du die Wahrheit?',
        'Nimm jetzt eine unbekannte Probe von 2,5 mg/ml, für beide Arten von Assay. Kannst du an den Daten sehen, in welchem der beiden du bist?',
        'Wie groß ist hier der Achsenabschnitt? Ist diese Zahl bedeutungslos, wie bei den Fischen?'
      ],
      find: 'Im Bereich der Standards wandelt die Gerade eine Absorbanz mühelos in eine Konzentration um. Darüber liefern dir zwei verschiedene Welten dieselben Standards und völlig andere Antworten, und nichts in deinen Daten sagt dir, in welcher du lebst. Verdünne also und miss noch einmal. Der Achsenabschnitt bedeutet hier durchaus etwas: Er ist die Absorbanz der Leerprobe, ganz ohne Protein.'
    },
    '6.4': {
      tab: 'LINE',
      title: 'Was die Residuen flüstern',
      lead: 'Linear, unabhängig (independent), normal, gleiche Varianz (equal variance): LINE. Verdirb die Daten absichtlich und lerne die Spur erkennen, die jedes Problem in den Residuen hinterlässt.',
      params: { curve: 'Krümmung', fan: 'Streuung, die mit x wächst', skew: 'Schiefe Fehler', n: 'Anzahl der Punkte' },
      acts: { again: 'Andere Daten ziehen' },
      reads: { b: 'Steigung, mit 95%-Intervall (wahrer Wert 2)', sw: 'p, Shapiro-Wilk (normale Fehler?)', bp: 'p, Breusch-Pagan (gleiche Streuung?)' },
      lab: {
        x: 'x',
        y: 'y',
        fit: 'Vorhergesagter Wert',
        res: 'Residuum',
        q: 'Erwartet bei einer Normalverteilung',
        key: 'Gesunde Residuen bilden eine formlose Wolke um null, überall gleich breit (obere Grafiken), und folgen im Q-Q-Plot darunter der Geraden. Die dunkle Linie verbindet die Mittelwerte von sechs Gruppen von Residuen.'
      },
      q: 'Die Residuen bilden einen Kegel, der nach rechts breiter wird. Welche Annahme ist in Gefahr?',
      o: ['Linear', 'Normal', 'Gleiche Varianz'],
      a: 2,
      why: 'Die Streuung um die Gerade wächst mit dem vorhergesagten Wert, und die Standardfehler setzen voraus, dass sie überall gleich ist.',
      tries: [
        'Stelle immer nur ein Problem ein. In welcher Grafik bemerkst du jedes von ihnen zuerst?',
        'Nimm ein wenig Schiefe (0,3) mit 20 Punkten, dann mit 1000. Was sagt der Shapiro-Wilk-Test, und was sagen deine Augen?',
        'Stelle die Krümmung auf 0,6. Warnt dich einer der beiden Tests?',
        'Welcher Buchstabe von LINE hat hier keinen Regler, und warum?'
      ],
      find: 'Krümmung zeigt sich als Bogen in den Residuen, ungleiche Streuung als Kegel und schiefe Fehler als Knick im Q-Q-Plot. Die Tests helfen, aber sie übersehen ernste Probleme in kleinen Stichproben und beschweren sich in großen über harmlose. Sieh also zuerst hin. Und beachte, was sie nicht testen: Keiner von beiden ist dafür gemacht, eine Kurve zu entdecken. Für die Unabhängigkeit gibt es überhaupt keine Grafik. Du kennst sie nur, wenn du weißt, wie die Daten erhoben wurden.'
    },
    '6.5': {
      tab: 'Kleiber',
      title: 'Von der Spitzmaus zur Ratte, auf einer Geraden',
      lead: 'Die Stoffwechselrate von 60 simulierten Säugetieren, von 0,1 g bis 1 kg. Auf der Rohskala drängen sich fast alle in einer Ecke.',
      params: { scale: 'Achsen', k: 'Wahrer Exponent', sd: 'Rauschen' },
      opts: { scale: { raw: 'Roh', log: 'Log-log' } },
      acts: { again: 'Andere Tiere messen' },
      reads: { b: 'Steigung, mit 95%-Intervall', r2: 'R²', dbl: 'Doppelte Masse: Stoffwechselrate', neg: 'Vorhergesagte Rate für ein Tier von 0 g' },
      lab: {
        x: 'Körpermasse (g)',
        xl: 'Körpermasse (g, logarithmische Skala)',
        y: 'Stoffwechselrate',
        yl: 'Stoffwechselrate (logarithmische Skala)',
        res: 'Residuum',
        pt: '{m} g: Rate {r}',
        neg: 'unter null für manche Tiere'
      },
      q: 'Ein Tier wird doppelt so schwer. Was passiert bei einem Exponenten von 0,75 mit seiner Stoffwechselrate?',
      o: ['Es verdoppelt sich', 'Sie steigt um etwa 68%', 'Sie steigt um 75%'],
      a: 1,
      why: 'Zwei hoch 0,75 ist etwa 1,68. Größere Tiere verbrennen mehr, aber weniger pro Gramm.',
      tries: [
        'Sieh dir die Residuen auf der Rohskala an. Welche zwei Probleme aus dem vorigen Experiment erkennst du wieder?',
        'Wechsle zu Log-log-Achsen. Was passiert mit der Kurve und was mit dem Kegel?',
        'Stelle den wahren Exponenten auf 1. Was würde das für den Stoffwechsel pro Gramm bedeuten?'
      ],
      find: 'Auf der Rohskala ist eine Gerade das falsche Modell: Der Zusammenhang krümmt sich, und die Streuung wächst mit der Masse. Mit Logarithmen auf beiden Achsen verschwinden beide Probleme auf einmal. Die Steigung der neuen Geraden ist der Exponent, nahe bei 0,75, wie Max Kleiber es 1932 beschrieb. Ein Exponent unter 1 bedeutet, dass ein Gramm Maus mehr verbrennt als ein Gramm Ratte.'
    },
    '6.6': {
      tab: 'Zwei Einflussgrößen',
      title: 'Den Elefanten stillhalten',
      lead: 'Eine Behandlung beeinflusst die Zielgröße, und die Körpergröße tut es auch. Leider bekamen die größeren Tiere auch mehr von der Behandlung. Was ist der Effekt der Behandlung selbst?',
      params: {
        r: 'Korrelation zwischen Behandlung und Körpergröße',
        b: 'Wahrer Effekt der Behandlung',
        z: 'Wahrer Effekt der Körpergröße',
        inc: 'Körpergröße im Modell',
        n: 'Anzahl der Tiere'
      },
      opts: { inc: { no: 'Nein', yes: 'Ja' } },
      acts: { again: 'Andere Tiere messen' },
      reads: { true: 'Wahrer Effekt der Behandlung', one: 'Schätzung ohne Körpergröße', two: 'Schätzung mit Körpergröße', size: 'Geschätzter Effekt der Körpergröße' },
      lab: {
        x: 'Behandlung',
        y: 'Zielgröße',
        yadj: 'Zielgröße, bei fester Körpergröße von 50',
        bx: 'Geschätzter Effekt der Behandlung',
        truth: 'Wahrheit',
        without: 'ohne Körpergröße',
        with: 'mit Körpergröße',
        small: 'kleine Tiere',
        mid: 'mittel',
        large: 'große Tiere'
      },
      q: 'Größere Tiere bekamen mehr Behandlung und reagieren auch stärker. Du lässt die Körpergröße im Modell weg. Was passiert mit dem Effekt der Behandlung?',
      o: ['Du überschätzt ihn', 'Du unterschätzt ihn', 'Er bleibt richtig, aber weniger genau'],
      a: 0,
      why: 'Ein Teil dessen, was die Körpergröße bewirkt, wird der Behandlung zugeschrieben, weil beide miteinander einhergehen.',
      tries: [
        'Sieh dir die Farben in der linken Grafik an und nimm dann die Körpergröße ins Modell auf. Was siehst du?',
        'Stelle den wahren Effekt der Behandlung auf 0. Was hättest du ohne die Körpergröße veröffentlicht?',
        'Stelle die Korrelation auf 0. Ist das einfache Modell jetzt falsch? Vergleiche die beiden Intervalle.',
        'Erhöhe die Korrelation auf 0,9. Welchen Preis zahlt das Intervall des besseren Modells?'
      ],
      find: 'In einem Modell mit mehreren Einflussgrößen ist ein Koeffizient der Effekt einer von ihnen, während die anderen gleich bleiben. Das korrigiert für eine Störgröße (Modul 3), sofern du sie gemessen und ins Modell aufgenommen hast. Selbst ganz ohne Korrelation lohnt es sich, die Körpergröße aufzunehmen: Sie erklärt einen Teil des Rauschens, und das Intervall wird schmaler. Sind die Einflussgrößen stark korreliert, können die Daten sie kaum auseinanderhalten, und die Intervalle werden breit. Nur ein Experiment, in dem das Los die Behandlung zuteilt, schützt dich vor Störgrößen, an die du nicht gedacht hast.'
    },
    '6.7': {
      tab: 'Extrapolation',
      title: 'Von der Maus zum Elefanten in einer Zeile Code',
      lead: 'Du passt ein Modell an Säugetiere bis 100 g an. Dann fragst du R nach der Stoffwechselrate eines Elefanten von 4 000 kg. R zögert keinen Augenblick. (Beide Achsen sind logarithmisch, also erscheint eine Gerade auf der Rohskala hier als Kurve.)',
      params: { top: 'Schwerstes Tier in deinen Daten (g)', at: 'Masse, für die du vorhersagst (g)', model: 'Dein Modell', world: 'Das wahre Gesetz, über 100 g' },
      opts: { model: { line: 'Gerade', power: 'Gerade auf Log-Skala' }, world: { holds: 'Bleibt dasselbe', bends: 'Knickt ab' } },
      acts: { again: 'Andere Tiere messen' },
      reads: { r2: 'R² innerhalb deiner Daten', pred: 'Vorhersage', true: 'Wahrheit', off: 'Vorhersage verglichen mit der Wahrheit', in: 'Diese Masse ist' },
      lab: {
        x: 'Körpermasse (logarithmische Skala)',
        y: 'Stoffwechselrate (logarithmische Skala)',
        data: 'deine Daten',
        fit: 'dein Modell',
        truth: 'die Wahrheit',
        high: '{k}-mal zu hoch',
        low: '{k}-mal zu niedrig',
        close: 'ungefähr richtig',
        inside: 'innerhalb deiner Daten',
        outside: 'das {k}-Fache deines schwersten Tieres'
      },
      q: 'Dein Modell hat ein R² von 0,95. Wie viel sagt dir das über seine Vorhersage für einen Elefanten?',
      o: ['Die Vorhersage ist zu 95% zuverlässig', 'Fast nichts', 'Der Fehler beträgt höchstens 5%'],
      a: 1,
      why: 'R² beschreibt die Anpassung innerhalb deiner Daten. Kein Tier in deinen Daten kommt einem Elefanten auch nur nahe.',
      tries: [
        'Sage für 50 g vorher, dann für 1 kg und so weiter. Wo läuft die Gerade aus dem Ruder?',
        'Nimm das bessere Modell, die Gerade auf der Log-Skala. Was, wenn das wahre Gesetz über 100 g abknickt? Hätten deine Daten dich warnen können?',
        'Passe dein Modell nur an Tiere bis 5 g an. Wie gut ist es bei 100 g?'
      ],
      find: 'Im Bereich der Daten schlagen sich beide Modelle ordentlich, und ihr R² sieht gut aus. Weit außerhalb führt die falsche Form zu absurden Antworten. Die bessere Form hilft nur, solange das Gesetz selbst weitergilt, und nichts in deinen Daten kann dir sagen, ob es das tut. Sage also im Bereich deiner Daten vorher. Musst du weiter gehen, dann sage es dazu und behandle die Antwort als Vermutung.'
    },
    '7.1': {
      tab: 'Abgeschnittene Achse',
      title: 'Wie drei Prozent nach einem Triumph aussehen',
      lead: 'Die behandelten Pflanzen bringen 103, die Kontrollpflanzen 100. Beide Zahlen sind richtig, und sie bleiben es. Wähle jetzt, wo die Achse beginnt.',
      params: { a: 'Kontrolle', b: 'Behandelt', from: 'Die Achse beginnt bei' },
      acts: {  },
      reads: {
        real: 'Echter Unterschied',
        look: 'Balken der behandelten Pflanzen, verglichen mit dem der Kontrolle',
        lie: 'Unterschied auf dem Papier, verglichen mit dem echten'
      },
      lab: { c: 'Kontrolle', t: 'behandelt', yours: 'Deine Grafik: Die Achse beginnt bei {v}', zero: 'Die Achse beginnt bei 0', times: '{k}-mal so hoch' },
      q: 'Du lässt die Achse bei 99 beginnen. Wie viel höher wirkt der Balken von 103 als der von 100?',
      o: ['3% höher', 'Doppelt so hoch', 'Viermal so hoch'],
      a: 2,
      why: 'Über 99 hat der eine Balken eine Höhe von 1 und der andere eine Höhe von 4. Dein Auge vergleicht diese Höhen und liest nicht zuerst die Achse.',
      tries: [
        'Schiebe den Anfang der Achse von 0 auf 99. Ab welchem Punkt würdest du die Grafik irreführend nennen?',
        'Lass die Kontrolle gewinnen: 103 gegen 100. Funktioniert der Trick in beide Richtungen?',
        'Öffne den R-Code. Warum darf eine Grafik mit Punkten bei 95 beginnen?'
      ],
      find: 'Einen Balken lesen wir an seiner Länge, also muss er bei null beginnen. Schneidest du die Achse ab, bleibt jede Zahl richtig, und der Eindruck ist falsch. Punkte und Linien lesen wir an ihrer Lage, und da ist eine kürzere Achse in Ordnung, solange du es sagst. Und frage dich: Ist ein Unterschied von 3% überhaupt der Rede wert? Wenn ja, zeige ihn mit seinem Intervall, statt ihn groß aussehen zu lassen.'
    },
    '7.2': {
      tab: 'Viele Tests',
      title: 'Die Maschine für multiples Testen',
      lead: 'Jedes Kästchen ist ein Test auf etwas, das es nicht gibt: zwei Gruppen aus derselben Population. Die roten Kästchen kommen trotzdem als signifikant heraus.',
      params: { m: 'Anzahl der Tests', a: 'Signifikanzniveau α' },
      acts: { again: 'Tests noch einmal durchführen', many: '500-mal wiederholen', clear: 'Von vorn beginnen' },
      reads: {
        now: 'Fehlalarme in dieser Serie',
        th: 'Wahrscheinlichkeit für mindestens einen',
        obs: 'Bisherige Serien mit mindestens einem',
        exp: 'Fehlalarme, die du erwarten darfst'
      },
      lab: { x: 'Anzahl der Tests', y: 'Wahrscheinlichkeit für mindestens einen Fehlalarm', pic: 'Die p-Werte aller Tests' },
      q: 'Du führst 20 Tests durch, und in keinem ist etwas los. Wie wahrscheinlich ist mindestens ein signifikantes Ergebnis?',
      o: ['5%', '36%', '64%'],
      a: 2,
      why: 'Jeder Test bleibt mit einer Wahrscheinlichkeit von 95% stumm. Dass alle zwanzig schweigen, passiert mit 0,95 hoch 20, also in 36% der Serien.',
      tries: [
        'Führe die Serie von 20 Tests zehnmal durch. In wie vielen findest du etwas zum Veröffentlichen?',
        'Wie viele Tests brauchst du, um eines Fehlalarms fast sicher zu sein?',
        'Senke α auf 0,001. Wie viele Tests kannst du dir jetzt leisten?'
      ],
      find: 'Ein Signifikanzniveau von 5% gilt für einen Test. In einer Serie wächst die Wahrscheinlichkeit für mindestens einen Fehlalarm schnell: 1 − 0,95 hoch die Anzahl der Tests, also 64% bei 20 Tests. Niemand hat also einen Fehler gemacht, wenn eines deiner 20 Merkmale signifikant ist. Genau das solltest du erwarten, wenn überhaupt nichts passiert. Das nächste Experiment zeigt zwei Wege, dafür zu korrigieren.'
    },
    '7.3': {
      tab: 'Korrekturen',
      title: 'Zehntausend Gene und eine ehrliche Liste',
      lead: 'Du vergleichst 10 000 Gene zwischen Kontroll- und Tumorproben. Nur einige wenige ändern sich wirklich (orange). Jeder Punkt ist ein Gen: je weiter außen, desto größer die Änderung, und je höher, desto kleiner sein p-Wert.',
      params: { real: 'Gene, die sich wirklich ändern', d: 'Größe ihrer Änderung', n: 'Proben pro Gruppe', how: 'Methode' },
      opts: { how: { raw: 'p < 0.05', bonf: 'Bonferroni', bh: 'Benjamini-Hochberg' } },
      acts: { again: 'Studie wiederholen' },
      reads: { found: 'Gene auf deiner Liste', true: 'Davon echte', false: 'Davon Fehlalarme' },
      lab: {
        x: 'Unterschied (in Standardabweichungen)',
        y: '−log10 des p-Werts',
        kreal: 'Gen, das sich wirklich ändert',
        kfalse: 'Fehlalarm auf deiner Liste',
        kcut: 'deine Schwelle',
        raw: 'p < 0.05',
        bonf: 'Bonferroni',
        bh: 'Benjamini-Hochberg',
        tp: 'Gefunden',
        fn: 'Übersehen',
        fp: 'Fehlalarme',
        fdr: 'Falscher Teil der Liste',
        cap: 'Die drei Methoden mit denselben Daten'
      },
      q: 'Wie viele der 9 800 Gene, die sich nicht ändern, landen ohne Korrektur ungefähr auf deiner Liste?',
      o: ['Etwa 5', 'Etwa 50', 'Etwa 490'],
      a: 2,
      why: 'Fünf Prozent von 9 800 sind 490. Das sind mehr als die echten, von denen es höchstens 200 gibt.',
      tries: [
        'Vergleiche die drei Zeilen der Tabelle. Welche Liste würdest du jemandem geben, der jedes Gen im Labor testen muss?',
        'Stelle die Zahl der echten Gene auf 0. Welche Methoden geben dir noch eine Liste?',
        'Nimm 4 Proben pro Gruppe. Welche Methode leidet am meisten?',
        'Und bei 20 Proben pro Gruppe?'
      ],
      find: 'Ohne Korrektur ist der größte Teil der Liste falsch. Bonferroni teilt die Schwelle durch die Anzahl der Tests: Kaum ein Fehlalarm kommt durch, aber auch viele echte Gene gehen verloren. Benjamini-Hochberg verspricht etwas anderes: Im Mittel ist höchstens etwa 5% der Liste falsch. Die Methode findet deshalb weit mehr echte Gene, im Tausch gegen ein paar falsche. Für eine Liste, die du weiter testest, ist das meist das bessere Geschäft.'
    },
    '7.4': {
      tab: 'Fischen nach Ergebnissen',
      title: 'Suchet, so werdet ihr etwas finden',
      lead: 'Eine Behandlung bewirkt überhaupt nichts. Aber der erste Test enttäuscht dich, also schaust du ein wenig weiter: noch ein Merkmal, eine Art, eine Parzelle… Jeder Schritt klingt vernünftig.',
      params: { steps: 'Wie weit du gehst', n: 'Pflanzen pro Gruppe' },
      acts: { again: 'Andere Pflanzen ziehen', many: '500-mal wiederholen' },
      reads: { tests: 'Durchgeführte Tests', low: 'Kleinstes p bisher', sig: 'Ergebnisse unter 0,05', many: 'Studien, in denen du etwas findest' },
      lab: {
        x: 'Test',
        y: 'p-Wert',
        y0: 'Höhe',
        y1: 'Anzahl der Blätter',
        y2: 'Samengewicht',
        press: 'drücke den Knopf',
        name: {
          all: 'Höhe, alle Pflanzen',
          var: '{a}, alle Pflanzen',
          sp: '{b}, nur Art {a}',
          plot: '{b}, nur Parzelle {a}',
          mon: '{b}, nur Monat {a}',
          out: '{a}, ohne die Ausreißer'
        },
        paper: 'Deine Arbeit: „Die Behandlung hat einen signifikanten Effekt ({t}, {p}).“ Niemand erfährt von den anderen Tests, außer du sagst es.',
        nopaper: 'Noch nichts unter 0,05. Dein bestes Ergebnis ist {t}, mit {p}. Sollen wir noch ein wenig weiterschauen?'
      },
      q: 'Die Behandlung bewirkt nichts. Du probierst drei Merkmale, zwei Arten, drei Parzellen und drei Monate. Wie oft findest du etwas mit p < 0,05?',
      o: ['In 5% der Studien', 'In etwa 20% der Studien', 'In weit mehr als der Hälfte der Studien'],
      a: 2,
      why: 'Du hast mehr als zwanzig Tests durchgeführt. Jeder hat seine eigene Wahrscheinlichkeit für einen Fehlalarm, und du hörst erst auf, wenn einer davon klingelt.',
      tries: [
        'Gehe die Schritte einzeln durch. Bei welchem Schritt findest du dein erstes signifikantes Ergebnis?',
        'Wiederhole 500-mal bei Schritt 0 und noch einmal bei Schritt 5.',
        'Mehr Pflanzen müssen doch helfen. Oder nicht? Probiere 60 pro Gruppe.'
      ],
      find: 'Die Schritte sind: (1) zwei weitere Merkmale, (2) jede Art, (3) jede Parzelle, (4) jeder Monat, (5) die Ausreißer weglassen. Keiner davon ist Betrug, und jede Zahl ist echt. Aber wer sucht, bis etwas auftaucht, wird fast immer fündig, und mehr Pflanzen helfen nicht. Nur den Gewinner zu berichten heißt Cherry-Picking. So zu tun, als hättest du ihn vorhergesagt, heißt HARKing: Hypothesen aufstellen, nachdem die Ergebnisse bekannt sind (hypothesizing after the results are known). Erkunden ist in Ordnung, solange du sagst, wie viele Tests du durchgeführt hast, und den Fund an neuen Daten noch einmal testest.'
    },
    '7.5': {
      tab: 'Kein Effekt?',
      title: 'Fehlende Belege',
      lead: 'Ein Medikament senkt den Blutdruck, und du weißt, um wie viel, denn du stellst es selbst ein. Eine kleine Studie mit 4 Personen pro Gruppe findet „keinen signifikanten Effekt“. Was darfst du daraus schließen?',
      params: { d: 'Wahrer Effekt (mm Hg)', n: 'Personen pro Gruppe', need: 'Kleinster Effekt, der zählt (mm Hg)' },
      acts: { again: 'Andere Personen nehmen', many: 'Wie oft würde diese Studie ihn finden?' },
      reads: { p: 'p-Wert', diff: 'Geschätzter Effekt, mit 95%-Intervall', say: 'Was du sagen darfst', pw: 'Studien, die p < 0,05 erreichen würden' },
      lab: {
        y: 'Blutdruck (mm Hg)',
        c: 'Kontrolle',
        t: 'behandelt',
        x: 'Senkung des Blutdrucks (mm Hg)',
        zero: 'kein Effekt',
        need: 'Effekte, die zählen',
        ki: 'Schätzung mit 95%-Intervall',
        kt: 'die Wahrheit',
        press: 'drücke den Knopf',
        v1: 'ein Effekt, der zählt',
        v2: 'ein Effekt, Größe unsicher',
        v3: 'ein Effekt, aber zu klein, um zu zählen',
        v4: 'wir können es nicht sagen',
        v5: 'kein Effekt, der zählt'
      },
      q: 'Acht Personen, p = 0,30. Was schließt du?',
      o: ['Das Medikament wirkt nicht', 'Diese Studie kann nicht sagen, ob das Medikament wirkt', 'Das Medikament wirkt, aber nur ein wenig'],
      a: 1,
      why: 'Mit so wenigen Personen geht selbst ein beträchtlicher Effekt meist im Rauschen unter. Sieh dir das Intervall an: Es enthält null, aber auch Effekte, die zählen.',
      tries: [
        'Nimm einige Male andere Personen. Wie oft findest du den Effekt?',
        'Wie viele Personen pro Gruppe brauchst du, um ihn fast immer zu finden?',
        'Stelle den wahren Effekt auf 0. Wie viele Personen brauchst du, bevor du sagen darfst, dass es keinen Effekt gibt, der zählt?'
      ],
      find: 'Nicht signifikant bedeutet, dass du keinen Unterschied nachgewiesen hast. Das ist eine Aussage über deine Studie, nicht über das Medikament. Sieh dir stattdessen das Intervall an. Ist es breit und reicht bis zu den Effekten, die zählen, dann lautet der ehrliche Schluss, dass du es nicht weißt. Nur ein schmales Intervall, das unter allem bleibt, was zählt, erlaubt dir zu sagen, dass es keinen relevanten Effekt gibt, und dafür braucht es meist eine große Studie.'
    },
    '8.1': {
      tab: 'Sieben Schritte',
      title: 'Von der Frage zum Satz in sieben Schritten',
      lead: 'Dreißig echte Pflanzen: zehn Kontrollen, zehn mit Behandlung 1 und zehn mit Behandlung 2. Danach wurden sie getrocknet und gewogen. Du entscheidest bei jedem Schritt. (Die Daten sind in R enthalten, unter dem Namen PlantGrowth.)',
      params: {  },
      acts: { restart: 'Neu beginnen' },
      reads: { step: 'Schritt', first: 'Auf Anhieb richtig' },
      lab: {
        y: 'Trockengewicht (g)',
        n: 'Pflanzen pro Gruppe',
        pw: 'Wahrscheinlichkeit, den Unterschied zu finden (Teststärke)',
        d5: 'ein Unterschied von 0,5 g',
        d10: 'ein Unterschied von 1 g',
        mean: 'Mittelwert',
        median: 'Median',
        res: 'Residuum (g)',
        q: 'Erwartet bei einer Normalverteilung',
        dx: 'Unterschied im Trockengewicht (g), korrigiertes 95%-Intervall',
        good: 'Gut.',
        bad: 'Denke noch einmal nach.',
        next: 'Nächster Schritt: {t}',
        name: { 1: 'Formulieren', 2: 'Planen', 3: 'Erkunden', 4: 'Prüfen', 5: 'Test', 6: 'Deuten', 7: 'Berichten' },
        ask: {
          1: 'Du beginnst mit einer Idee: „Die Behandlungen bewirken etwas“. Welche Fassung kannst du testen?',
          2: 'Zehn Pflanzen pro Gruppe, mit einer Standardabweichung von etwa 0,6 g. Was kann dieser Versuchsplan zeigen?',
          3: 'Die Daten sind da. Was machst du zuerst, und was siehst du?',
          4: 'Bevor du einen p-Wert liest: Erlauben die Residuen eine ANOVA?',
          5: 'Drei Gruppen, eine gemessene Zielgröße, annähernd normale Residuen. Welcher Test?',
          6: 'Die ANOVA ergibt p = 0,016. Jetzt vergleichst du die Paare. Was hast du gefunden?',
          7: 'Welcher Satz kommt in deine Arbeit?'
        },
        say: {
          1: {
            0: 'Die Behandlungen sind gut für die Pflanzen',
            1: 'Das mittlere Trockengewicht unterscheidet sich zwischen den drei Gruppen',
            2: 'Behandlung 2 wird gewinnen'
          },
          2: { 0: 'Nur große Unterschiede von etwa 1 g', 1: 'Jeden Unterschied, den es gibt', 2: 'Nichts, 30 Pflanzen sind immer zu wenig' },
          3: {
            0: 'Alle Tests durchführen und dann die signifikanten ansehen',
            1: 'Die Pflanzen entfernen, die seltsam aussehen',
            2: 'Sie darstellen: Behandlung 2 scheint am höchsten, Behandlung 1 am niedrigsten, und die Streuungen ähneln sich'
          },
          4: {
            0: 'Nein, die Punkte liegen nicht genau auf der Geraden',
            1: 'Ja: keine starken Unterschiede in der Streuung, und die Punkte folgen der Geraden gut genug',
            2: 'Das ist bei zehn Pflanzen pro Gruppe egal'
          },
          5: { 0: 'ANOVA, gefolgt von Tukey', 1: 'Drei t-Tests, einer pro Paar', 2: 'Ein Chi-Quadrat-Test' },
          6: {
            0: 'Alle Gruppen unterscheiden sich voneinander',
            1: 'Beide Behandlungen wirken',
            2: 'Die Behandlungen 1 und 2 unterscheiden sich, und keine ist von der Kontrolle zu unterscheiden'
          },
          7: {
            0: 'Die Behandlung hatte einen signifikanten Effekt auf das Pflanzenwachstum (p < 0,05).',
            1: 'Pflanzen mit Behandlung 2 waren 0,87 g schwerer als mit Behandlung 1 (95%-Intervall 0,17 bis 1,56 g). Keine der Behandlungen ließ sich von der Kontrolle unterscheiden.',
            2: 'Behandlung 1 hat keinen Effekt auf das Pflanzenwachstum (p = 0,39).'
          }
        },
        back: {
          1: {
            0: 'Was ist „gut“? Das kannst du nicht messen, also könnte dich kein Ergebnis je widerlegen.',
            1: 'Das lässt sich messen und kann sich als falsch erweisen. Die Nullhypothese lautet, dass die drei Mittelwerte gleich sind.',
            2: 'Vielleicht, aber warum? Wenn du nicht schon vor dem Experiment einen Grund hattest, ist das eine Vermutung über den Ausgang.'
          },
          2: {
            0: 'Mit zehn Pflanzen pro Gruppe finden die meisten Studien einen Unterschied von 1 g, aber weniger als die Hälfte einen von 0,5 g. Das weißt du besser, bevor du anfängst. Und beachte, dass hier jede Pflanze ein eigenes Individuum ist.',
            1: 'Sieh dir die orange Kurve an. Bei zehn Pflanzen pro Gruppe bleibt ein Unterschied von 0,5 g meistens verborgen.',
            2: 'Das hängt von der Größe des Effekts ab. Sieh dir die blaue Kurve an.'
          },
          3: {
            0: 'Das ist Fischen (Experiment 7.4). Und du würdest nicht merken, wenn die Daten für den Test ungeeignet wären.',
            1: 'Nur wenn du zeigen kannst, dass bei ihnen etwas schiefging. Seltsam auszusehen ist kein Grund.',
            2: 'Sieh zuerst hin und beschreibe jede Gruppe: Mitte, Streuung und Form. Was du jetzt siehst, ist ein Verdacht, den der Test bestätigen muss.'
          },
          4: {
            0: 'Das tun sie nie. Die Frage ist, ob die Abweichung ernst ist.',
            1: 'Behandlung 1 variiert etwas mehr als Behandlung 2, aber nicht dramatisch. Hätte es schlecht ausgesehen, stünde Kruskal-Wallis bereit.',
            2: 'In kleinen Stichproben zählt es am meisten, denn dort stützt sich der Test am stärksten auf seine Annahmen.'
          },
          5: {
            0: 'Die ANOVA fragt, ob es irgendwo einen Unterschied gibt: F = 4,85, p = 0,016. Tukey sagt dir, wo, mit einer Korrektur für die drei Vergleiche.',
            1: 'Drei Tests ohne Korrektur erhöhen die Wahrscheinlichkeit eines Fehlalarms (Experiment 7.2).',
            2: 'Das ist ein Test für Häufigkeiten in Kategorien. Hier hast du Pflanzen gewogen.'
          },
          6: {
            0: 'Zwei der drei Intervalle enthalten null.',
            1: 'Sieh dir die beiden Vergleiche mit der Kontrolle an: Beide Intervalle enthalten null.',
            2: 'Nur das Intervall von Behandlung 2 minus Behandlung 1 bleibt von null weg. Die beiden Vergleiche mit der Kontrolle bleiben offen, und das ist nicht dasselbe wie „kein Unterschied“.'
          },
          7: {
            0: 'Welche Behandlung, in welche Richtung und wie viel? Dieser Satz verschweigt alles, was man beim Lesen braucht.',
            1: 'Die Größe des Unterschieds, seine Einheit, seine Unsicherheit und auch, was du nicht gefunden hast. Ob 0,87 g zählen, entscheidest du mit deinem biologischen Wissen.',
            2: 'Das hast du nicht gezeigt. Das Intervall reicht von −1,06 bis +0,32 g, ein beträchtlicher Effekt ist also weiter möglich (Experiment 7.5).'
          }
        }
      },
      q: 'Die ANOVA dieser Pflanzen ergibt p = 0,016. Ist die Arbeit getan?',
      o: ['Ja, die Behandlungen wirken', 'Nein, du weißt noch nicht, welche Gruppen sich unterscheiden und um wie viel', 'Nein, p sollte unter 0,01 liegen'],
      a: 1,
      why: 'Der p-Wert einer ANOVA öffnet nur die Tür. Berichten willst du die Größe der Unterschiede zwischen den Paaren, mit ihren Intervallen.',
      tries: [
        'Gehe die sieben Schritte durch. Wähle ab und zu absichtlich eine falsche Antwort und lies die Reaktion.',
        'Welchen Schritt überspringst du in deiner eigenen Arbeit meistens?',
        'Schreibe deine eigene Fassung des letzten Satzes, für ein Experiment, das du selbst gemacht hast.'
      ],
      find: 'Der Weg ist immer derselbe: Stelle eine Frage, die sich mit Nein beantworten lässt, plane eine Studie, die sie beantworten kann, sieh dir die Daten an, prüfe die Annahmen, teste, deute die Größe des Effekts mit seiner Unsicherheit und berichte alles ehrlich. Keiner dieser Schritte ist schwierig. Die Fehler schleichen sich ein, wenn du einen auslässt.'
    },
    '8.2': {
      tab: 'Relevant?',
      title: 'Echt, aber ist er das Geld wert?',
      lead: 'Ein neuer Dünger erhöht den Ertrag von Weizen, kostet aber mehr. Vor dem Versuch hast du festgelegt, welcher Mehrertrag ihn bezahlt macht. Jetzt liegen die Ergebnisse vor. Was rätst du?',
      params: { d: 'Wahrer Mehrertrag (t/ha)', n: 'Parzellen pro Dünger', need: 'Mehrertrag, der ihn bezahlt macht (t/ha)' },
      acts: { again: 'Versuch wiederholen' },
      reads: { p: 'p-Wert', diff: 'Geschätzter Mehrertrag, mit 95%-Intervall', real: 'Gibt es einen Unterschied?', big: 'Ist er groß genug?' },
      lab: {
        x: 'Mehrertrag (t/ha)',
        zero: 'kein Unterschied',
        need: 'macht sich bezahlt',
        yes: 'ja',
        nope: 'nein',
        cannot: 'nicht zu sagen',
        small: 'Sicher zu klein',
        large: 'Möglicherweise groß genug',
        sig: 'Signifikant',
        ns: 'Nicht signifikant',
        cap: 'Zwei Fragen, fünf Antworten',
        v: { yes: 'Kaufen', maybe: 'Er wirkt, vielleicht gut genug', small: 'Er wirkt, aber kaufe ihn nicht', no: 'Kaufe ihn nicht', dark: 'Du weißt nicht genug' },
        w: {
          yes: 'Das ganze Intervall liegt über dem Ertrag, der den Dünger bezahlt macht.',
          maybe: 'Es gibt einen echten Unterschied, aber das Intervall enthält sowohl lohnende als auch enttäuschende Werte. Ein größerer Versuch würde es klären.',
          small: 'Der Unterschied ist signifikant, und selbst das obere Ende des Intervalls macht den Dünger nicht bezahlt.',
          no: 'Du siehst keinen klaren Unterschied, und das Intervall schließt alles aus, was den Dünger bezahlt machen würde.',
          dark: 'Das Intervall enthält null, aber auch Werte, die sich lohnen würden. Dieser Versuch war zu klein für eine Entscheidung.'
        }
      },
      q: 'Der Versuch ergibt p < 0,001. Soll der Bauernhof den Dünger kaufen?',
      o: ['Ja', 'Nur wenn der Mehrertrag groß genug ist, um ihn zu bezahlen', 'Nein'],
      a: 1,
      why: 'Der p-Wert sagt, dass es einen Unterschied gibt. Ob dieser Unterschied das Geld wert ist, ist eine Frage nach Ertrag und Preisen, nicht nach Statistik.',
      tries: [
        'Lass den wahren Mehrertrag bei 0,4 und gehe von 4 auf 2 000 Parzellen. Welchen Rat gibst du unterwegs?',
        'Versuche, jede der fünf Antworten zu bekommen.',
        'Senke den nötigen Mehrertrag auf 0,2. Hat sich die Biologie geändert? Und der Rat?'
      ],
      find: 'Es gibt zwei Fragen: Ist der Unterschied echt, und ist er groß genug, um zu zählen? Der p-Wert beantwortet nur die erste. Das Intervall beantwortet beide, wenn du es neben eine Grenze legst, die du vorher aus biologischen oder wirtschaftlichen Gründen gewählt hast. Diese Grenze kommt nicht aus R. Sie muss von dir kommen.'
    },
    '9.1': {
      tab: 'Dosis-Wirkung',
      title: 'Die Kurve von Hand anpassen',
      lead: 'Du setzt Zellen steigenden Dosen eines Wirkstoffs aus, von 0 bis 10 Einheiten, und zählst die überlebenden. Bewege die beiden Regler, bis die Kurve durch die Daten läuft. Lass es dann den Computer versuchen.',
      params: { b0: 'Achsenabschnitt, β₀', b1: 'Steigung, β₁', n: 'Zellen pro Dosis' },
      acts: { fit: 'Beste Anpassung zeigen oder verbergen', again: 'Experiment wiederholen' },
      reads: {
        ld: 'LD50 deiner Kurve',
        dev: 'Abweichung deiner Kurve (Devianz)',
        best: 'Kleinstmögliche Abweichung',
        coef: 'Beste Anpassung, β₀ und β₁',
        or: 'Odds Ratio pro Dosiseinheit',
        ldb: 'LD50 der besten Anpassung'
      },
      lab: {
        x: 'Dosis (willkürliche Einheiten)',
        y: 'Anteil lebend',
        you: 'deine Kurve',
        fit: 'beste Anpassung',
        pt: 'Dosis {d}: {a} von {n} Zellen leben',
        none: 'keine, die Kurve ist flach',
        out: '{v}, außerhalb der getesteten Dosen',
        hidden: 'noch verborgen',
        sep: 'keine stabile Anpassung mit diesen Daten'
      },
      q: 'Welche Größe gibt die Dosis an, die die Hälfte der Zellen tötet?',
      o: ['Der Achsenabschnitt β₀', 'Die Steigung β₁', 'Das Verhältnis −β₀/β₁'],
      a: 2,
      why: 'Bei der LD50 ist die Wahrscheinlichkeit ein Halb, also sind die Odds 1 und die Log-Odds 0. Aus β₀ + β₁ × Dosis = 0 folgt −β₀/β₁.',
      tries: [
        'Finde die Kurve mit der kleinsten Abweichung, die du schaffst, und zeige erst dann die beste Anpassung.',
        'Stelle β₀ auf 3 und β₁ auf −0,6, die Werte, mit denen diese Daten simuliert wurden. Senke dann β₀ auf 1. In welche Richtung wandert die LD50?',
        'Verdopple β₀ und β₁. Was passiert mit der LD50 und was mit der Form?',
        'Nimm 5 Zellen pro Dosis und wiederhole das Experiment einige Male. Vergleiche, wie stark sich die beste Anpassung bewegt, mit 200 Zellen pro Dosis.'
      ],
      find: 'Die logistische Regression sucht die S-Kurve mit der kleinsten Abweichung, genau wie du von Hand. Die Kurve kann den Bereich von 0 bis 1 nie verlassen, was eine Gerade tun würde. Die Steigung sagt, wie steil das Überleben abfällt: Ihre Exponentialfunktion ist die Odds Ratio, der Faktor, mit dem sich die Überlebens-Odds für jede weitere Dosiseinheit multiplizieren. Die LD50 folgt aus beiden Koeffizienten zusammen: −β₀/β₁.'
    },
    '9.2': {
      tab: 'Odds',
      title: 'Drei Skalen für eine Chance',
      lead: 'Eine Wahrscheinlichkeit, die Odds und die Log-Odds sagen dasselbe auf drei Skalen. Wähle eine Wahrscheinlichkeit und mache dann einen Schritt auf der Log-Odds-Skala.',
      params: { p: 'Wahrscheinlichkeit am Anfang', b: 'Schritt in Log-Odds, β' },
      acts: {  },
      reads: {
        odds: 'Odds, vorher und nachher',
        lo: 'Log-Odds, vorher und nachher',
        p: 'Wahrscheinlichkeit, vorher und nachher',
        or: 'Odds Ratio, exp(β)',
        dp: 'Änderung der Wahrscheinlichkeit'
      },
      lab: { p: 'Wahrscheinlichkeit', odds: 'Odds', lo: 'Log-Odds', before: 'vorher', after: 'nachher', off: 'außerhalb der Skala' },
      q: 'Die Log-Odds steigen um 1. Um wie viel steigt die Wahrscheinlichkeit?',
      o: ['Immer um gleich viel', 'Das hängt davon ab, wo du anfängst', 'Um den Faktor 2,7'],
      a: 1,
      why: 'Nahe bei ein Halb macht derselbe Schritt einen großen Unterschied, nahe bei 0 oder 1 kaum einen. Gleich bleibt die Odds Ratio, exp(1) oder etwa 2,7.',
      tries: [
        'Stelle die Wahrscheinlichkeit auf 0,75. Warum sind die Odds genau 3?',
        'Lass den Schritt bei 1 und beginne bei 0,5, dann bei 0,95. Vergleiche die Änderung der Wahrscheinlichkeit und dann die Odds Ratio.',
        'Versuche, die Wahrscheinlichkeit mit dem Regler über 1 zu schieben.'
      ],
      find: 'Eine Wahrscheinlichkeit ist zwischen 0 und 1 eingesperrt. Odds laufen von 0 ohne Obergrenze, und Log-Odds laufen frei in beide Richtungen, wie eine Gerade auch. Deshalb zeichnet die logistische Regression ihre Gerade auf der Log-Odds-Skala. Den Preis zahlst du bei der Deutung: Ein Koeffizient β multipliziert die Odds mit exp(β), und die Änderung der Wahrscheinlichkeit hängt vom Ausgangspunkt ab. Eine Odds Ratio von 2 bedeutet nicht „doppelt so wahrscheinlich“.'
    },
    '9.3': {
      tab: 'Drei Teile',
      title: 'Ein Modell, drei Kostüme',
      lead: 'Jedes verallgemeinerte lineare Modell macht dieselben drei Dinge: Es berechnet eine Gerade, biegt sie mit einer Linkfunktion und fügt die Art von Zufall hinzu, die zu den Daten passt.',
      params: { fam: 'Was misst du?', b0: 'Achsenabschnitt, β₀', b1: 'Steigung, β₁', x: 'Wert der Einflussgröße, x' },
      acts: {  },
      opts: { fam: { normal: 'Eine Länge', binomial: 'Ja oder nein', poisson: 'Eine Anzahl' } },
      reads: { model: 'Das heißt', eta: '1. Linearer Prädiktor, β₀ + β₁x', mu: '2. Erwarteter Wert, nach dem Link', mean: '3. In Worten' },
      models: { normal: 'lineare Regression', binomial: 'logistische Regression', poisson: 'Poisson-Regression' },
      words: { normal: 'Messwerte streuen gleichmäßig um {m}', binomial: '{m}% der Individuen sagen ja', poisson: 'Anzahlen schwanken um {m}, nie unter null' },
      lab: {
        s1: '1. Die Gerade',
        s2: '2. Der Link',
        s3: '3. Die zu erwartenden Daten',
        x: 'x',
        eta: 'linearer Prädiktor',
        mu: 'erwarteter Wert',
        out: { normal: 'Messwert', binomial: 'Ergebnis', poisson: 'Anzahl' },
        no: 'nein',
        yes: 'ja',
        identity: 'nicht nötig',
        logit: 'Logit-Link',
        log: 'Log-Link'
      },
      q: 'Du wechselst von einer Länge zu einer Anzahl. Welcher der drei Teile bleibt gleich?',
      o: ['Die Gerade', 'Der Link', 'Die Verteilung der Daten'],
      a: 0,
      why: 'Der lineare Prädiktor β₀ + β₁x ist in allen drei Modellen derselbe. Der Link und die Verteilung ändern sich mit der Art der Daten.',
      tries: [
        'Wähle eine Anzahl und bringe den linearen Prädiktor auf 1,6. Welche Anzahl erwartest du? Wähle dann ja oder nein und bringe ihn auf 0,4. Welche Wahrscheinlichkeit gehört dazu?',
        'Gib dem linearen Prädiktor einen negativen Wert und wechsle zwischen den drei Arten. Welche davon lassen ein negatives Ergebnis zu?',
        'Wähle eine Anzahl und erhöhe x. Was passiert mit der Breite der dritten Grafik?'
      ],
      find: 'Lineare, logistische und Poisson-Regression sind ein Modell in drei Kostümen. Der erste Teil ist die Gerade, die du aus Modul 6 kennst. Der Link hält den erwarteten Wert in seinem möglichen Bereich: zwischen 0 und 1 für eine Wahrscheinlichkeit, über 0 für eine Anzahl. Der letzte Teil sagt, wie die Daten um diesen erwarteten Wert streuen.'
    },
    '9.4': {
      tab: 'Anzahlen',
      title: 'So viele Male so viel',
      lead: 'Du zählst die Mutationen pro Genom in Kontrollzellen und in Zellen, die einem Mutagen ausgesetzt waren. Die Balken zeigen die Genome, die Linie zeigt, was das angepasste Modell erwartet.',
      params: { l0: 'Wahrer Mittelwert, Kontrolle', l1: 'Wahrer Mittelwert, Mutagen', n: 'Genome pro Gruppe', model: 'Angepasstes Modell' },
      opts: { model: { poisson: 'Poisson', normal: 'Normale Fehler' } },
      acts: { again: 'Experiment wiederholen' },
      reads: {
        truth: 'Wahres Ratenverhältnis',
        rr: 'Ratenverhältnis, geschätzt (95%-Intervall)',
        diff: 'Unterschied, geschätzt (95%-Intervall)',
        lo: 'Kontrolle, Mittelwert und Varianz',
        hi: 'Mutagen, Mittelwert und Varianz'
      },
      lab: {
        x: 'Mutationen pro Genom',
        c: 'Kontrolle',
        m: 'Mutagen',
        fpois: 'vom Poisson-Modell erwartet',
        fnor: 'von einem linearen Modell mit normalen Fehlern erwartet',
        pt: '{y} Mutationen: {k} Genome'
      },
      q: 'Die Kontrollzellen haben im Mittel 3 Mutationen, und das Ratenverhältnis ist 2. Wie viele erwartest du nach Kontakt mit dem Mutagen?',
      o: ['5', '6', '9'],
      a: 1,
      why: 'Ein Ratenverhältnis multipliziert: 2 × 3 = 6. Es sagt „so viele Male so viel“ und nicht „so viele mehr“.',
      tries: [
        'Wechsle zu normalen Fehlern. Welche unmöglichen Mutationszahlen erwartet dieses Modell in der Kontrollgruppe?',
        'Vergleiche Mittelwert und Varianz in beiden Gruppen. Welche Annahme der linearen Regression ist in Gefahr?',
        'Wiederhole das Experiment einige Male mit 30 Genomen pro Gruppe, dann mit 10. Wie weit entfernt sich das geschätzte Ratenverhältnis vom wahren?',
        'Mache die beiden wahren Mittelwerte gleich. Wie oft enthält das Intervall des Ratenverhältnisses 1?'
      ],
      find: 'In der Poisson-Regression multiplizieren sich Effekte. Die Exponentialfunktion des Koeffizienten ist ein Ratenverhältnis: der Faktor, um den sich die erwartete Anzahl ändert. Die Streuung wächst mit dem Mittelwert, denn die Varianz einer Poisson-Zählung ist gleich ihrem Mittelwert. Ein lineares Modell nimmt für beide Gruppen dieselbe Streuung an, ist also zu breit für die kleinen Anzahlen und zu schmal für die großen, und es hält Platz für negative Mutationszahlen frei.'
    },
    '9.5': {
      tab: 'Überdispersion',
      title: 'Wenn Zählungen zu stark schwanken',
      lead: 'Du zählst Kolonien in einer Kontrollgruppe und einer behandelten Gruppe. Echte Zählungen schwanken oft stärker, als ein Poisson-Modell erlaubt. Was macht das mit deinem Schluss?',
      params: { th: 'θ (klein: viel zusätzliche Variation)', rr: 'Wahres Ratenverhältnis', n: 'Platten pro Gruppe' },
      acts: { again: 'Studie wiederholen', many: '500 Studien durchführen' },
      reads: {
        pP: 'p, Poisson',
        pN: 'p, negativ binomial',
        disp: 'Devianz / Freiheitsgrade des Poisson-Modells',
        se: 'Standardfehler, Poisson und negativ binomial',
        th: 'θ, aus den Daten geschätzt',
        many: 'Von 500 Studien, signifikant bei 0,05'
      },
      lab: {
        c: 'Kontrolle',
        t: 'behandelt',
        y: 'Kolonien pro Platte',
        x: 'Geschätztes Ratenverhältnis, mit 95%-Intervall',
        p: 'Poisson',
        nb: 'negativ binomial',
        nodiff: 'kein Unterschied',
        pt: '{y} Kolonien',
        big: 'sehr groß: keine zusätzliche Variation zu sehen',
        notyet: 'drücke den Knopf, um es zu erfahren',
        share: 'Poisson {a}%, negativ binomial {b}%'
      },
      q: 'Die Behandlung bewirkt nichts, aber die Zählungen schwanken weit stärker, als Poisson erlaubt. Was macht das Poisson-Modell?',
      o: ['Es findet nichts', 'Es meldet oft einen signifikanten Effekt', 'Es verweigert die Anpassung'],
      a: 1,
      why: 'Das Poisson-Modell hält die zusätzliche Variation für ein Signal. Seine Intervalle sind zu schmal, also schlägt es weit öfter Alarm als in den versprochenen 5%.',
      tries: [
        'Vergleiche die beiden Standardfehler bei θ = 2 und noch einmal bei θ = 20. Was passiert mit der Devianz geteilt durch ihre Freiheitsgrade?',
        'Stelle das Ratenverhältnis auf 1 und führe 500 Studien mit θ = 1 durch, dann mit θ = 100. Wann darfst du dem Poisson-Modell trauen?',
        'Gehe zurück zu θ = 2 und einem Ratenverhältnis von 1,5. Wie viele Platten braucht das negativ binomiale Modell, um den Effekt in den meisten Studien zu finden?'
      ],
      find: 'Das Poisson-Modell setzt voraus, dass die Varianz gleich dem Mittelwert ist. Das lässt sich leicht prüfen: Die residuale Devianz geteilt durch ihre Freiheitsgrade sollte nahe bei 1 liegen, und ein viel größerer Wert ist eine Warnung. Das negativ binomiale Modell fügt einen Parameter hinzu, θ, und die Varianz wird λ + λ²/θ (mit λ für den Mittelwert). Ist θ klein, liefert das Poisson-Modell viel zu kleine Standardfehler und findet Effekte, die es nicht gibt. Ist θ groß, verschwindet der zusätzliche Term, und beide Modelle stimmen überein. Mit wenigen Platten überschreitet auch das negativ binomiale Modell die 5% ein wenig, weil θ selbst aus den Daten geschätzt werden muss.'
    },
    '10.1': {
      tab: 'Chargen',
      title: 'Die Signatur, die ein Kalender war',
      lead: 'Vierundzwanzig Proben, davon zwölf behandelt, gehen in zwei Läufen durch den Sequenzierer. Der zweite Lauf misst anders als der erste, wie Maschinen das so tun. Entscheide, welche Proben in welchen Lauf kommen, oder tippe auf ein Röhrchen, um es zu verschieben.',
      params: { lay: 'Aufteilung', eff: 'Wahrer Effekt der Behandlung', bat: 'Unterschied zwischen den Läufen' },
      opts: { lay: { week: 'Wie sie hereinkamen', random: 'Nach dem Los', block: 'Je Lauf die Hälfte jeder Gruppe' } },
      acts: { again: 'Andere Proben nehmen' },
      reads: { true: 'Wahrer Effekt', one: 'Schätzung, Lauf ignoriert', two: 'Schätzung, Lauf im Modell', say: 'Diese Aufteilung' },
      lab: {
        run: 'Lauf {n}',
        at: 'Behandelte Probe {n}, in den anderen Lauf verschieben',
        ac: 'Kontrollprobe {n}, in den anderen Lauf verschieben',
        hint: 'Tippe auf ein Röhrchen, um es in den anderen Lauf zu verschieben.',
        y: 'Expression',
        c: 'Kontrolle',
        t: 'behandelt',
        stuck: 'nicht berechenbar',
        v: { stuck: 'ist nicht zu retten', single: 'nutzt nur einen Lauf', even: 'ist ausgewogen', uneven: 'ist ungleich, aber korrigierbar' }
      },
      q: 'Alle behandelten Proben waren in Lauf 1 und alle Kontrollen in Lauf 2. Wie korrigierst du nachträglich für den Lauf?',
      o: ['Den Lauf ins Modell aufnehmen', 'Das geht nicht', 'Den Mittelwert jedes Laufs abziehen'],
      a: 1,
      why: 'Behandelt und „Lauf 1“ sind dieselben Proben. Jeder Unterschied kann von beidem kommen, und nichts in den Daten kann die beiden trennen.',
      tries: [
        'Beginne mit den Proben, wie sie hereinkamen, und vergleiche die Schätzung mit der Wahrheit. Kehre dann den Unterschied zwischen den Läufen um.',
        'Verschiebe ein einziges behandeltes Röhrchen in den anderen Lauf. Was wird möglich?',
        'Wähle je Lauf die Hälfte jeder Gruppe. Spielt es noch eine Rolle, wie groß der Unterschied zwischen den Läufen ist?',
        'Lass einige Male das Los entscheiden. Ist die Aufteilung immer ausgewogen?'
      ],
      find: 'Fallen Lauf und Behandlung zusammen, kann keine Analyse sie trennen, und die Studie ist verloren, egal wie viele Gene du gemessen hast. Kommen beide Gruppen in beiden Läufen vor, wird der Unterschied zwischen den Läufen zu einer Störung, die du ins Modell aufnehmen kannst. Das Los sorgt meist dafür, und Blockbildung (die Hälfte jeder Gruppe in jedem Lauf) garantiert es. Beides kostet dich nur ein wenig Nachdenken, bevor du anfängst.'
    },
    '10.2': {
      tab: 'Das wahre n',
      title: 'Vierundzwanzig Wells, wie viele Mäuse?',
      lead: 'Du hast Geld für 24 Wells. Nimmst du 24 Mäuse mit je einem Well oder 3 Mäuse mit je 8 Wells? Jedes Punktegrüppchen in der linken Grafik ist eine Maus.',
      params: { wells: 'Wells pro Maus', sa: 'Standardabweichung zwischen Mäusen', sw: 'Standardabweichung zwischen Wells einer Maus' },
      acts: { again: 'Messung wiederholen' },
      reads: { a: 'Anzahl der Mäuse', real: 'Wahrer Standardfehler des Mittelwerts', claim: 'Standardfehler, wenn du Wells zählst', k: 'In Wirklichkeit bist du' },
      lab: {
        x: 'Maus',
        y: 'Messwert',
        wx: 'Wells pro Maus',
        se: 'Standardfehler des Mittelwerts',
        kreal: 'die Wahrheit',
        kclaim: 'was du glaubst, wenn jedes Well zählt',
        times: '{k}-mal so unsicher'
      },
      q: 'Du misst immer 24 Wells. Welcher Plan liefert den genauesten Mittelwert?',
      o: ['1 Maus, 24 Wells', '3 Mäuse, je 8 Wells', '24 Mäuse, je 1 Well'],
      a: 2,
      why: 'Die Mäuse unterscheiden sich, und nur mehr Mäuse können das ausmitteln. Mehr Wells pro Maus mitteln nur das Rauschen der Messung aus.',
      tries: [
        'Gehe von 1 auf 24 Wells pro Maus und verfolge beide Linien in der rechten Grafik.',
        'Stelle die Variation zwischen den Mäusen auf 0. Unterscheiden sich die beiden Arten von Replikaten noch?',
        'Mache die Wells sehr verrauscht (4) und die Mäuse fast gleich (0,5). Wann lohnen sich technische Replikate?'
      ],
      find: 'Die Wells sind technische Replikate: Sie sagen dir mehr über dieselbe Maus. Die Mäuse sind biologische Replikate, und dein Schluss handelt von Mäusen. Zählst du Wells, bekommst du einen kleinen Standardfehler, den du nicht verdient hast. Technische Replikate sind nützlich, wenn die Messung selbst verrauscht ist, aber mittle sie pro Maus, bevor du irgendetwas anderes machst. (In der Praxis kostet eine Maus mehr als ein Well, also ist der beste Plan oft ein Kompromiss.)'
    },
    '10.3': {
      tab: 'Blockbildung',
      title: 'Freitag ist nicht Montag',
      lead: 'Du schaffst acht Platten pro Tag, also brauchen deine 24 Platten drei Tage. Und kein Tag ist wie der andere. Wie hältst du die Tage aus deinem Ergebnis heraus?',
      params: { lay: 'Aufteilung', inc: 'Tag im Modell', day: 'Unterschied zwischen den Tagen', eff: 'Wahrer Effekt der Behandlung' },
      opts: { lay: { block: 'Je vier pro Tag', random: 'Nach dem Los über alle Tage' }, inc: { no: 'Nein', yes: 'Ja' } },
      acts: { again: 'Experiment wiederholen' },
      reads: { one: 'Effekt, Tag ignoriert', two: 'Effekt, Tag im Modell', s: 'Residuale Standardabweichung, ohne / mit Tag', n: 'Behandelte Platten pro Tag' },
      lab: {
        y: 'Messwert',
        yadj: 'Messwert, für den Tag korrigiert',
        d: 'Tag {n}',
        c: 'Kontrolle',
        t: 'behandelt',
        bx: 'Effekt der Behandlung, mit 95%-Intervall',
        without: 'Tag ignoriert',
        with: 'Tag im Modell'
      },
      q: 'Jeden Tag bearbeitest du vier behandelte Platten und vier Kontrollen. Du vergisst, den Tag ins Modell aufzunehmen. Was passiert?',
      o: ['Die Schätzung liegt weit daneben', 'Die Schätzung ist in Ordnung, aber das Intervall ist viel zu breit', 'Nichts'],
      a: 1,
      why: 'Beide Gruppen teilen die guten und die schlechten Tage, also bleibt ihr Unterschied fair. Aber die Variation zwischen den Tagen zählt weiter als Rauschen.',
      tries: [
        'Schalte bei je vier pro Tag den Tag im Modell ein und aus. Was passiert mit der Schätzung und was mit dem Intervall?',
        'Verteile jetzt alle Platten nach dem Los. Wie verteilen sich die behandelten Platten auf die Tage?',
        'Stelle den Unterschied zwischen den Tagen auf 0. Schadet es, den Tag im Modell zu haben?'
      ],
      find: 'Ein Block ist eine Gruppe von Einheiten, die einander ähneln: ein Tag, eine Platte, eine Schale. Kommt jede Behandlung in jedem Block vor, vergleichst du Gleiches mit Gleichem, und das Modell kann den Unterschied zwischen den Blöcken aus dem Rauschen entfernen. So findest du Effekte, die sonst untergehen würden. Die Faustregel: Bilde Blöcke aus dem, was du kennst, und überlass den Rest dem Los.'
    },
    '10.4': {
      tab: 'Interaktion',
      title: 'Es kommt darauf an',
      lead: 'Ein Wirkstoff senkt die Expression eines Gens in normalen Zellen. Tut er das auch in Zellen mit einer Mutation? Du testest alle vier Kombinationen von Genotyp und Wirkstoff.',
      params: {
        ge: 'Effekt der Mutation',
        dr: 'Effekt des Wirkstoffs in normalen Zellen',
        ix: 'Interaktion: zusätzlicher Effekt des Wirkstoffs in Mutanten',
        sd: 'Standardabweichung',
        n: 'Kulturen pro Kombination'
      },
      acts: { again: 'Experiment wiederholen' },
      reads: { e0: 'Effekt des Wirkstoffs, normale Zellen', e1: 'Effekt des Wirkstoffs, mutierte Zellen', avg: 'Mittlerer Effekt des Wirkstoffs', ix: 'Interaktion' },
      lab: { y: 'Expression', b0: 'ohne Wirkstoff', b1: 'mit Wirkstoff', a0: 'normale Zellen', a1: 'mutierte Zellen' },
      q: 'Die beiden Linien in der Grafik laufen parallel. Was bedeutet das?',
      o: ['Der Wirkstoff hat keinen Effekt', 'Der Wirkstoff hat in beiden Genotypen denselben Effekt', 'Die Genotypen unterscheiden sich nicht'],
      a: 1,
      why: 'Parallele Linien steigen oder fallen gleich stark. Der Effekt des Wirkstoffs hängt nicht vom Genotyp ab, also gibt es keine Interaktion.',
      tries: [
        'Stelle die Interaktion auf 0. Was machen die Linien, und was macht ihr p-Wert?',
        'Stelle den Effekt des Wirkstoffs auf −3 und die Interaktion auf 5. Was passiert mit dem mittleren Effekt des Wirkstoffs, und wem würde diese Zahl helfen?',
        'Senke die Zahl der Kulturen auf 3. Kannst du dem Bild noch trauen?'
      ],
      find: 'Linien, die nicht parallel laufen, zeigen eine Interaktion: Der Effekt des einen Faktors hängt vom anderen ab. Dann ist der mittlere Effekt eine schlechte Zusammenfassung, wie in der Ausgangslage, wo der Wirkstoff die Expression in normalen Zellen senkt und in der Mutante nichts bewirkt. Berichte also zuerst die Interaktion. Du siehst sie nur, weil du alle Kombinationen getestet hast. Hättest du den Wirkstoff nur an normalen Zellen getestet, wäre dir die Geschichte entgangen. Modul 13 geht weiter darauf ein.'
    },
    '11.1': {
      tab: 'Beste Aussicht',
      title: 'Drehen, bis er am längsten ist',
      lead: 'Zwei Messungen pro Probe ergeben eine Wolke. Drehe die blaue Achse: Jeder Punkt wirft seinen Schatten darauf. In welcher Richtung streuen die Schatten am stärksten?',
      params: { deg: 'Richtung der Achse (Grad)', r: 'Korrelation zwischen den beiden Messungen' },
      acts: { pc: 'Hauptkomponenten zeigen oder verbergen', again: 'Andere Proben nehmen' },
      reads: { now: 'Varianz entlang deiner Achse', share: 'Anteil an der Gesamtheit', rest: 'Was übrig bleibt, im rechten Winkel', best: 'Erste Hauptkomponente' },
      lab: {
        pic: 'Eine Punktwolke mit einer drehbaren Achse',
        deg: 'Richtung (Grad)',
        var: 'Varianz entlang der Achse',
        kd: 'Probe',
        kp: 'ihr Schatten auf der Achse',
        hid: 'verborgen'
      },
      q: 'Die beiden Messungen sind stark korreliert. Wie viel von der Variation kann eine einzige Achse zeigen?',
      o: ['Genau die Hälfte', 'Das meiste davon', 'Nichts'],
      a: 1,
      why: 'Gehen beide miteinander einher, ist die Wolke lang und schmal. Eine Achse in ihrer Längsrichtung fängt fast alles ein.',
      tries: [
        'Drehe die Achse, bis die Varianz so groß wie möglich ist, und zeige dann die Hauptkomponenten.',
        'Lies die Varianz entlang der besten Richtung und im rechten Winkel dazu ab. Was ist ihre Summe, und ändert sie sich je?',
        'Stelle die Korrelation auf 0. Ist eine Richtung immer noch viel besser als die anderen?'
      ],
      find: 'Die erste Hauptkomponente ist die Richtung, in der die Daten am stärksten streuen. Die zweite steht im rechten Winkel dazu und nimmt, was übrig bleibt. Beim Drehen der Achsen geht nichts verloren, denn die Gesamtvarianz bleibt gleich. Du verlierst erst etwas, wenn du die Komponenten weglässt, die wenig beitragen, und das ist ein guter Tausch, wenn die Messungen korreliert sind. Mit 4 oder 20 000 Dimensionen funktioniert es genauso, nur können wir es nicht mehr zeichnen.'
    },
    '11.2': {
      tab: 'Scores',
      title: 'Niemand hat ihr von den Arten erzählt',
      lead: 'Vier Messungen an jeder von 150 Schwertlilien oder 500 Gene in 40 Proben. Die PCA presst sie in ein flaches Bild, ohne zu wissen, welche Blüte oder welche Person welche ist.',
      params: { data: 'Daten', lab: 'Gruppen zeigen', sh: 'Gene: Verschiebung in Tumoren', k: 'Gene: wie viele sich unterscheiden' },
      opts: { data: { iris: 'Schwertlilien', genes: 'Gene (simuliert)' }, lab: { no: 'Nein', yes: 'Ja' } },
      acts: { again: 'Andere Gene simulieren' },
      reads: { p1: 'Variation in PC1', p2: 'Variation in PC1 und PC2 zusammen', n95: 'Komponenten für 95%', top: 'Top zehn von PC1: Gene, die sich wirklich unterscheiden' },
      lab: {
        pic: 'Scores der Proben',
        scree: 'Anteil an der Variation',
        load: 'Ladungen',
        gene: 'Gen',
        gload: 'Gewicht in PC1 (absolute Ladung)',
        h: 'gesund',
        t: 'Tumor',
        kg: 'Gen, das sich wirklich unterscheidet'
      },
      q: 'Bei den Genen zeigen PC1 und PC2 nur etwa 15% der Variation. Ist das Bild nutzlos?',
      o: ['Ja, 85% fehlen', 'Nein, die Gruppen können trotzdem deutlich hervortreten', 'Nur wenn PC1 unter 10% liegt'],
      a: 1,
      why: 'Der größte Teil der Variation ist Rauschen, das jedes Gen für sich hat. Was viele Gene teilen, landet in der ersten Komponente.',
      tries: [
        'Sieh dir die Schwertlilien ohne die Gruppen an. Wie viele Gruppen würdest du sehen? Zeige sie dann.',
        'Nimm die Gene und senke die Verschiebung Schritt für Schritt. Wann verschmelzen die Gruppen?',
        'Welche Gene wiegen in PC1 am schwersten? Und wenn sich nur 5 Gene unterscheiden?',
        'Vergleiche die Balkendiagramme beider Datensätze. Wo ist der Knick?'
      ],
      find: 'Die Scores sind die Positionen deiner Proben im neuen Bild: Proben, die nah beieinanderliegen, ähneln sich. Die Ladungen sagen dir, welche Messungen eine Komponente ausmachen. Das Balkendiagramm (der Screeplot) zeigt, wie viel jede Komponente beiträgt. Die PCA hat die Gruppen gefunden, ohne dass man sie ihr nannte, und das macht sie zu einem guten Werkzeug, um deine Daten zu erkunden. Aber sie ist kein Test, und eine Lücke, die du siehst, ist eine Hypothese für das nächste Experiment.'
    },
    '11.3': {
      tab: 'Skalierung',
      title: 'Wer am lautesten schreit',
      lead: 'Dieselben Schwertlilien, aber du darfst die Einheit einer Messung wählen: der Länge des Kronblatts. An den Blüten ändert sich kein Haar.',
      params: { unit: 'Einheit der Kronblattlänge (die anderen bleiben in cm)', sc: 'Zuerst jede Variable skalieren' },
      opts: { unit: { m: 'm', cm: 'cm', mm: 'mm', um: 'µm' }, sc: { no: 'Nein', yes: 'Ja' } },
      acts: {  },
      reads: { sd: 'Standardabweichungen der vier Variablen', p1: 'Variation in PC1', w: 'Anteil der Kronblattlänge an PC1' },
      lab: { pic: 'Scores der Blüten', load: 'Gewicht in PC1 (absolute Ladung)' },
      q: 'Du gibst die Kronblattlänge in Mikrometern statt in Zentimetern an, ohne zu skalieren. Was wird aus PC1?',
      o: ['Dasselbe wie zuvor', 'Fast nur die Kronblattlänge', 'Fast nur die anderen drei'],
      a: 1,
      why: 'Die Zahlen werden 10 000-mal größer und ihre Standardabweichung auch. Die PCA sucht Varianz und findet sie dort.',
      tries: [
        'Gehe die vier Einheiten ohne Skalierung durch. In welcher Einheit verschwindet die Kronblattlänge?',
        'In Mikrometern zeigt PC1 100% der Variation. Ist das eine gute Nachricht?',
        'Schalte jetzt die Skalierung ein und gehe die Einheiten noch einmal durch.'
      ],
      find: 'Die PCA folgt der Varianz, und die Varianz hängt von der Einheit ab. Ohne Skalierung gewinnt die Variable mit den größten Zahlen, ob sie interessant ist oder nicht. Die Skalierung teilt jede Variable durch ihre eigene Standardabweichung, sodass alle gleichberechtigt anfangen und die Einheit keine Rolle mehr spielt. Lass sie nur weg, wenn alle Variablen dieselbe Einheit haben und du willst, dass stärker variierende mehr zählen.'
    },
    '11.4': {
      tab: 'Charge oder Biologie',
      title: 'Wer schreit da?',
      lead: 'Vierzig Proben, gesund und Tumor, liefen durch zwei Sequenzierläufe. Das Bild zeigt zwei saubere Gruppen. Aber Gruppen wovon?',
      params: { bat: 'Verschiebung zwischen den Läufen (61 Gene)', bio: 'Verschiebung zwischen gesund und Tumor (50 Gene)', col: 'Färben nach', lay: 'Aufteilung' },
      opts: { col: { group: 'Gewebe', batch: 'Lauf' }, lay: { cross: 'Beide Gewebe in beiden Läufen', same: 'Jedes Gewebe in seinem eigenen Lauf' } },
      acts: { again: 'Andere Proben nehmen' },
      reads: { g1: 'PC1 / PC2 durch das Gewebe erklärt (R²)', b1: 'PC1 / PC2 durch den Lauf erklärt (R²)', say: 'PC1 folgt' },
      lab: {
        pic: 'Scores der Proben',
        h: 'gesund',
        t: 'Tumor',
        r1: 'Lauf 1',
        r2: 'Lauf 2',
        batch: 'dem Lauf',
        bio: 'dem Gewebe',
        none: 'keinem von beiden deutlich',
        same: 'beiden, und du kannst nicht sagen, welchem'
      },
      q: 'Die Proben bilden zwei klare Gruppen entlang PC1. Was machst du zuerst?',
      o: ['Die Arbeit schreiben', 'Die Punkte nach Lauf, Tag und Platte färben', 'Alle Gene testen'],
      a: 1,
      why: 'PC1 zeigt die größte Quelle der Variation, welche auch immer das ist. Bevor du sie Biologie nennst, schließe den Kalender aus.',
      tries: [
        'Sieh dir das Bild nach Gewebe gefärbt an. Färbe es dann nach Lauf.',
        'Wo zeigt sich das Gewebe im Bild?',
        'Entferne die Verschiebung zwischen den Läufen. Wem folgt PC1 jetzt?',
        'Gib jedem Gewebe seinen eigenen Lauf. Kann dir noch eine Farbe helfen?'
      ],
      find: 'Die PCA findet das lauteste Signal und weiß nicht, woher es kommt. Hier ist das der Lauf, und die Biologie kommt erst an zweiter Stelle. Das Bild nach allem zu färben, was du über die Proben weißt, ist eine billige Kontrolle und eine der besten Anwendungen der PCA. Liefen beide Gewebe durch beide Läufe, kannst du noch für den Lauf korrigieren. Hatte jedes Gewebe seinen eigenen Lauf, sind beide ein und dasselbe, und kein Bild oder Modell kann sie trennen (Experiment 10.1).'
    },
    '12.1': {
      tab: 'Seeds',
      title: 'Zufall, aber jedes Mal derselbe',
      lead: 'Du simulierst das Gewicht von 24 Mäusen und testest den Unterschied. Dann führt jemand anders dein Skript aus. Kommt derselbe p-Wert heraus? Drücke zweimal den Knopf.',
      params: { set: 'set.seed() am Anfang', seed: 'Seed', extra: 'Ein zusätzlicher Zufallsschritt vor der Simulation' },
      opts: { set: { no: 'Nein', yes: 'Ja' }, extra: { no: 'Nein', yes: 'Ja' } },
      acts: { go: 'Skript ausführen', clear: 'Tabelle leeren' },
      reads: { n: 'Durchläufe in der Tabelle', same: 'Letzte zwei Durchläufe gleich' },
      lab: {
        start: 'Es wurde noch nichts ausgeführt.',
        run: 'Lauf',
        seed: 'Seed',
        first: 'Erste drei Gewichte',
        diff: 'Unterschied',
        now: 'letzter',
        ago: '{n} davor',
        none: 'keiner',
        cap: 'Deine Durchläufe, der neueste oben',
        key: 'Fett: Durchläufe mit genau demselben Ergebnis. Ein Sternchen markiert einen Durchlauf mit dem zusätzlichen Zufallsschritt.',
        yes: 'ja',
        no: 'nein'
      },
      q: 'Zwei Leute führen dasselbe Skript mit demselben Seed aus. Was bekommen sie?',
      o: ['Ähnliche Zahlen', 'Genau dieselben Zahlen', 'Verschiedene Zahlen, denn es ist Zufall'],
      a: 1,
      why: 'Der Computer berechnet seine Zufallszahlen aus dem Seed. Derselbe Anfang ergibt dieselbe Folge, bis zur letzten Dezimalstelle.',
      tries: [
        'Führe das Skript dreimal ohne Seed aus, dann dreimal mit.',
        'Nimm einen anderen Seed. Ist dein Ergebnis für den einen Seed richtig und für den anderen falsch?',
        'Behalte den Seed und füge den zusätzlichen Zufallsschritt hinzu. Warum reicht ein Seed allein nicht?'
      ],
      find: 'Ein Seed legt die Folge der Zufallszahlen fest, sodass alle, die das Skript ausführen, deine Zahlen bekommen. Das gilt, solange das Skript und die Versionen der Software gleich bleiben: Ein zusätzlicher Zufallsschritt verschiebt alles, was danach kommt. Halte also das ganze Skript unter Versionskontrolle und notiere die Versionen (sessionInfo() in R oder das Paket renv). Und eine Warnung: Probiere keine Seeds durch, bis dir der p-Wert gefällt. Das ist wieder Fischen.'
    },
    '12.2': {
      tab: 'Gennamen',
      title: 'Das Gen, das ein Datum wurde',
      lead: 'Du tippst Gennamen in eine Tabellenkalkulation, und das Programm will hilfsbereit sein. Sieh dir an, was in den Zellen übrig bleibt.',
      params: { how: 'Format der Spalte', new: 'Gennamen' },
      opts: {
        how: { general: 'Standard (wie üblich)', late: 'Text, nachträglich eingestellt', text: 'Text, vorher eingestellt' },
        new: { old: 'Alte Namen', new: 'Neue Namen' }
      },
      acts: { clear: 'Meine eigenen Namen entfernen' },
      reads: { bad: 'Beschädigte Namen' },
      lab: {
        typed: 'Du hast getippt',
        cell: 'Die Zelle enthält',
        what: 'Was passiert ist',
        ok: 'nichts',
        date: 'als Datum gelesen',
        num: 'als Zahl gelesen',
        cap: 'Eine Spalte einer Tabellenkalkulation',
        own: 'Probiere einen eigenen Namen und drücke die Eingabetaste:'
      },
      q: 'Aus SEPT2 ist 2-Sep geworden. Du stellst das Format der Spalte jetzt auf Text. Was siehst du?',
      o: ['SEPT2', '2-Sep', 'Eine Zahl wie 46267'],
      a: 2,
      why: 'Die Zelle enthält den getippten Text nicht mehr. Sie enthält ein Datum, und eine Tabellenkalkulation speichert ein Datum als Anzahl von Tagen.',
      tries: [
        'Stelle das Format nachträglich auf Text. Kannst du noch herausfinden, welches Gen es war?',
        'Tippe einige Codes aus deiner eigenen Arbeit ein: Proben, Stämme, Parzellen.',
        'Wechsle zu den neuen Gennamen. Wessen Verhalten musste sich ändern, das des Programms oder das der Biologie?'
      ],
      find: 'Mit den üblichen Einstellungen ersetzt eine Tabellenkalkulation, was du getippt hast, durch das, was sie für gemeint hält, und sie sagt es dir nicht. Niemand kann das Original nachträglich wiederherstellen. Solche Fehler fanden sich in einem beträchtlichen Teil der Genlisten, die mit Arbeiten veröffentlicht wurden, und 2020 bekamen mehrere Gene ihretwegen sogar einen anderen Namen. (In neueren Versionen mancher Programme lässt sich das abschalten.) Stelle das Format ein, bevor du etwas eingibst, oder besser: Lass ein Skript die Originaldatei lesen, sodass jede Änderung aufgeschrieben ist und geprüft werden kann.'
    },
    '12.3': {
      tab: 'Aufgeräumte Daten',
      title: 'Räum zuerst deine Tabelle auf',
      lead: 'Vier Pflanzen auf zwei Bodenarten, an drei Tagen gemessen. Wer diese Tabelle getippt hat, versteht sie perfekt. R nicht. Führe die vier Reparaturen durch, in beliebiger Reihenfolge.',
      params: {  },
      acts: { reset: 'Wieder Unordnung machen' },
      reads: { rows: 'Zeilen × Spalten', obs: 'Messungen pro Zeile', plot: 'Kannst du sie zeichnen?' },
      lab: {
        cap: 'Die Tabelle, wie sie jetzt ist',
        dead: 'tot?',
        day: 'Tag',
        height: 'Höhe (cm)',
        chalk: 'Kalk',
        sand: 'Sand',
        one: 'eine',
        three: 'drei',
        can: 'ja, in einer Zeile Code',
        cannot: 'noch nicht',
        todo: 'Noch zu reparieren: {n}. Die Grafik erscheint, wenn die Tabelle aufgeräumt ist.',
        fix: {
          fill: 'Leere Zellen füllen: Jede Zeile sagt, welcher Boden',
          miss: 'Fehlendes als NA schreiben, nicht als Bemerkung',
          unit: 'Eine Einheit, und sie steht im Namen der Spalte',
          long: 'Eine Zeile pro Messung, mit dem Tag als Variable'
        }
      },
      q: 'Die Höhen stehen in drei Spalten: Tag 7, Tag 14 und Tag 21. Was ist daran falsch?',
      o: ['Nichts, es spart Platz', 'Der Tag ist eine Variable, aber er versteckt sich in den Spaltennamen', 'Es sollten mehr Tage sein'],
      a: 1,
      why: 'Du willst den Tag auf die Achse einer Grafik oder in ein Modell bringen, und dafür braucht er eine eigene Spalte.',
      tries: [
        'Führe die Reparaturen einzeln durch. Welche ändert die Form der Tabelle?',
        'Eine Pflanze wurde in Millimetern gemessen. Hättest du das in einer Tabelle mit 4 000 Zeilen bemerkt?',
        'Welche Information verlierst du, wenn aus „tot?“ NA wird, und wo würdest du sie notieren?'
      ],
      find: 'In einer aufgeräumten Tabelle hat jede Variable eine Spalte, jede Beobachtung eine Zeile und jede Zelle einen Wert. Eine solche Tabelle geht direkt in eine Grafik oder ein Modell. Alles, was ein Mensch auf einen Blick versteht (eine leere Zelle, die „wie oben“ bedeutet, eine Einheit zwischen den Zahlen, eine Bemerkung), ist für einen Computer ein Rätsel. Sammle deine Daten von Anfang an in dieser Form und schreibe eine kurze Liste dazu, die jede Spalte erklärt: ihren Namen, ihre Bedeutung und ihre Einheit.'
    },
    '13.1': {
      tab: 'Zuerst die Interaktion',
      title: 'Lies die letzte Zeile zuerst',
      lead: 'Pflanzen wachsen mit wenig oder viel Wasser, auf armem oder reichem Boden. Ziehe an den vier Mittelwerten und beobachte die Tabelle. Welche Zeile liest du zuerst?',
      params: { sd: 'Standardabweichung innerhalb einer Gruppe', n: 'Pflanzen pro Kombination' },
      acts: { flip: 'Hilft hier, schadet dort', one: 'Nur beides zusammen', par: 'Keine Interaktion' },
      reads: {
        e0: 'Effekt des reichen Bodens, wenig Wasser',
        e1: 'Effekt des reichen Bodens, viel Wasser',
        avg: 'Mittlerer Effekt des reichen Bodens',
        ix: 'Unterschied zwischen den beiden Effekten'
      },
      lab: {
        y: 'Biomasse (g)',
        n0: 'armer Boden',
        n1: 'reicher Boden',
        w0: 'wenig Wasser',
        w1: 'viel Wasser',
        src: 'Quelle',
        ix: 'Wasser × Boden',
        w: 'Wasser',
        n: 'Boden',
        cap: 'Zweifaktorielle ANOVA der Pflanzen in der Grafik (fett: p unter 0,05)'
      },
      q: 'Reicher Boden erhöht die Biomasse bei wenig Wasser um 4 g und senkt sie bei viel Wasser um 4 g. Was sagt der Haupteffekt des Bodens?',
      o: ['Ein starker Effekt', 'Kein Effekt', 'Er lässt sich nicht berechnen'],
      a: 1,
      why: 'Der Haupteffekt ist der Mittelwert von +4 und −4, und das ist 0. Die Tabelle stimmt, und trotzdem ist der Schluss „der Boden spielt keine Rolle“ Unsinn.',
      tries: [
        'Drücke „Hilft hier, schadet dort“. Welche Zeilen der Tabelle sind signifikant?',
        'Ziehe die Punkte, bis die beiden Linien parallel laufen. Was passiert mit der Interaktion?',
        'Suche eine Situation, in der nur eine der vier Kombinationen heraussticht. Welche Haupteffekte erscheinen, und sind sie wahr?'
      ],
      find: 'Eine zweifaktorielle ANOVA testet drei Dinge: zwei Haupteffekte und die Interaktion. Ein Haupteffekt ist ein Mittelwert über die Stufen des anderen Faktors, und ein solcher Mittelwert ist nur sinnvoll, wenn sich die Effekte ähneln. Lies also zuerst die Interaktion. Ist sie da, beschreibe den Effekt des einen Faktors für jede Stufe des anderen, und nenne die Haupteffekte, was sie sind: Mittelwerte über Bedingungen, die sich verschieden verhalten.'
    },
    '13.2': {
      tab: 'Typ I, II, III',
      title: 'Drei Antworten auf eine Frage',
      lead: 'Einige Pflanzen sind vor der Ernte eingegangen, also sind die vier Gruppen nicht mehr gleich groß. Und plötzlich hängt der p-Wert davon ab, welchen Faktor du zuerst tippst.',
      params: { sizes: 'Pflanzen pro Kombination', ew: 'Wahrer Effekt des Wassers', en: 'Wahrer Effekt des reichen Bodens', ix: 'Wahre Interaktion' },
      opts: { sizes: { equal: '6, 6, 6, 6', book: '4, 4, 6, 8', skew: '2, 9, 9, 2' } },
      acts: { again: 'Experiment wiederholen' },
      reads: { n: 'Pflanzen pro Kombination', w: 'p für Wasser, über alle Typen', nu: 'p für Boden, über alle Typen', ix: 'p für die Interaktion' },
      lab: {
        y: 'Biomasse (g)',
        n0: 'arm',
        n1: 'reich',
        w0: 'trocken',
        w1: 'nass',
        type: 'Quadratsummen',
        w: 'p für Wasser',
        n: 'p für Boden',
        t1: 'Typ I, Wasser zuerst',
        t1r: 'Typ I, Boden zuerst',
        t2: 'Typ II',
        t3: 'Typ III (Summe null)',
        cap: 'Dieselben Daten, vier Tabellen (fett: p unter 0,05)'
      },
      q: 'Wann geben alle Typen von Quadratsummen dieselbe Antwort?',
      o: ['Wenn die Gruppen gleich groß sind', 'Wenn es viele Pflanzen gibt', 'Nie'],
      a: 0,
      why: 'Bei gleichen Gruppen sind die beiden Faktoren voneinander unabhängig, also ist es egal, welcher zuerst berücksichtigt wird.',
      tries: [
        'Beginne überall mit 6 Pflanzen und vergleiche die vier Zeilen der Tabelle.',
        'Nimm 2, 9, 9, 2. Die meisten nassen Pflanzen stehen jetzt auf armem Boden. Wie weit rücken die p-Werte auseinander?',
        'Stelle den Effekt des Wassers auf 0, behalte einen Effekt von 5 für den Boden und nimm die ungleichsten Gruppen. Welcher Typ beschuldigt das Wasser grundlos?',
        'Füge eine Interaktion hinzu. Welche Typen ändern sich am meisten?'
      ],
      find: 'In einem unbalancierten Versuchsplan überlappen sich die Faktoren: Stehen die meisten nassen Pflanzen auf armem Boden, gehört ein Teil der Variation zu beiden. Typ I gibt diesen Teil dem Faktor, den du zuerst getippt hast. Typ II testet jeden Haupteffekt nach dem anderen, egal in welcher Reihenfolge, und ist ohne starke Interaktion eine gute Wahl. Typ III korrigiert für alles, auch für die Interaktion, und braucht eine besondere Kodierung (Experiment 13.4). Keiner ist falsch, aber sie beantworten verschiedene Fragen. Das übliche aov() von R verwendet Typ I, prüfe also zuerst deine Gruppengrößen.'
    },
    '13.3': {
      tab: 'Einfache Effekte',
      title: 'Und wo genau?',
      lead: 'Die Interaktion ist da. Jetzt willst du wissen, unter welchen Bedingungen die Nährstoffe helfen. Drei Dosen, zwei Bewässerungsstufen und viele mögliche Vergleiche.',
      params: { within: 'Vergleichen', adj: 'Korrektur', e: 'Effekt der vollen Dosis, trocken', ix: 'Zusätzlicher Effekt der vollen Dosis, nass', n: 'Pflanzen pro Kombination' },
      opts: { within: { water: 'Dosen, innerhalb jeder Bewässerung', nutrient: 'Bewässerungen, innerhalb jeder Dosis' }, adj: { none: 'Keine', tukey: 'Tukey' } },
      acts: { again: 'Experiment wiederholen' },
      reads: { ix: 'p für die Interaktion', k: 'Vergleiche', sig: 'Signifikant', df: 'Freiheitsgrade' },
      lab: { y: 'Biomasse (g)', nx: 'Nährstoff', n0: 'keiner', n1: 'halb', n2: 'voll', w0: 'trocken', w1: 'nass', dx: 'Unterschied in der Biomasse (g), mit 95%-Intervall' },
      q: 'Warum nicht einfach einen eigenen t-Test für jedes Paar machen?',
      o: ['Ein t-Test braucht mehr Pflanzen', 'Jeder weitere Test ist eine weitere Chance auf einen Fehlalarm', 'Ein t-Test kommt mit Wasser nicht zurecht'],
      a: 1,
      why: 'Drei Dosen ergeben drei Paare pro Bewässerung, also sechs Tests. Das ist das multiple Testen aus Modul 7, durch die Hintertür.',
      tries: [
        'Vergleiche die Dosen innerhalb jeder Bewässerung, mit und ohne Korrektur. Was passiert mit den Intervallen?',
        'Vergleiche jetzt die Bewässerungen innerhalb jeder Dosis. Macht die Korrektur noch einen Unterschied? Warum (nicht)?',
        'Stelle beide Effekte auf 0 und wiederhole das Experiment viele Male ohne Korrektur. Wie oft wird etwas signifikant?'
      ],
      find: 'Ein einfacher Effekt ist der Effekt eines Faktors innerhalb einer Stufe des anderen. Geschätzte Randmittel (emmeans in R) holen ihn aus dem ganzen Modell, sodass jeder Vergleich die Variation aller Pflanzen nutzt, und sie können für die Zahl der Vergleiche korrigieren. Die Korrektur wirkt pro Stufe: Bei nur zwei Bewässerungen gibt es einen Vergleich pro Dosis, und dann hat Tukey nichts zu korrigieren. Wähle die Richtung, die zu deiner Frage passt, bevor du die Ergebnisse ansiehst.'
    },
    '13.4': {
      tab: 'Die Kodierungsfalle',
      title: 'Der Test von nichts',
      lead: 'Ein Datensatz, ein Modell, eine Zeile der Tabelle: der Effekt des Wassers, Typ III. Ändere jetzt die Kodierung der Faktoren und sieh dir den p-Wert an. Keine Pflanze kam zu Schaden.',
      params: { code: 'Kodierung der Faktoren', base: 'Referenzstufe des Bodens', ix: 'Wahre Interaktion', n: 'Pflanzen pro Kombination' },
      opts: { code: { treat: 'Treatment (Standard in R)', sum: 'Summe null' }, base: { poor: 'Arm', rich: 'Reich' } },
      acts: { again: 'Experiment wiederholen' },
      reads: { ask: 'Was wirklich getestet wird', d: 'Unterschied', p: 'p für „den Effekt des Wassers“', ix: 'p für die Interaktion' },
      lab: {
        y: 'Biomasse (g)',
        n0: 'armer Boden',
        n1: 'reicher Boden',
        w0: 'trocken',
        w1: 'nass',
        gap: 'der getestete Unterschied',
        cod: 'Kodierung',
        c1: 'Treatment, Referenz arm',
        c2: 'Treatment, Referenz reich',
        c3: 'Summe null',
        cap: 'Typ-III-Test des Wassers, dieselben Daten (fett: p unter 0,05)',
        avg: 'Wasser, gemittelt über beide Böden',
        at0: 'Wasser, nur auf armem Boden',
        at1: 'Wasser, nur auf reichem Boden'
      },
      q: 'Du änderst die Referenzstufe des Bodens von arm auf reich. Was passiert mit dem Typ-III-Test des Wassers?',
      o: ['Nichts, es sind dieselben Daten', 'Er kann sich völlig ändern', 'R gibt eine Fehlermeldung aus'],
      a: 1,
      why: 'Bei Treatment-Kodierung bedeutet „der Effekt des Wassers“: der Effekt auf der Referenzstufe des Bodens. Eine andere Referenz ist eine andere Frage.',
      tries: [
        'Vergleiche die drei Zeilen der Tabelle. Welche würdest du als Effekt des Wassers berichten?',
        'Stelle die Interaktion auf 0. Wie groß ist der Unterschied zwischen den drei Kodierungen jetzt?',
        'Achte auf die dicke schwarze Linie in der Grafik, während du die Kodierung änderst.'
      ],
      find: 'Mit der Standardkodierung von R (Treatment-Kontraste) und einer Interaktion im Modell betrachtet ein Typ-III-Test des Wassers nur eine Bodenart. Die Ausgabe erwähnt das nicht. Mit Summe-null-Kodierung testest du den Effekt des Wassers gemittelt über die Böden, und das glauben die meisten Leute zu lesen. Das ist auch der Hauptgrund, warum R und andere Statistikprogramme sich bei denselben Daten manchmal uneins sind. Lege also die Kontraste fest, bevor du Typ III verlangst, und gib in deiner Arbeit an, was du verwendet hast.'
    },
    '14.1': {
      tab: 'Teilweises Zusammenlegen',
      title: 'Bei den Nachbarn leihen',
      lead: 'Acht Zebrafische, von denen manche 20-mal gemessen wurden und andere nur einmal. Was ist deine beste Schätzung für die Herzfrequenz jedes Fisches?',
      params: { sa: 'Standardabweichung zwischen Fischen', sw: 'Standardabweichung zwischen Messungen eines Fisches' },
      acts: { again: 'Andere Fische nehmen' },
      reads: {
        one: 'Zum Mittelwert gezogen, Fische mit 1 Messung',
        many: 'Zum Mittelwert gezogen, Fische mit 20 Messungen',
        r1: 'Typischer Fehler des eigenen Mittelwerts (200 Wiederholungen)',
        r2: 'Typischer Fehler des gemischten Modells (200 Wiederholungen)'
      },
      lab: {
        x: 'Zahl der Messungen jedes Fisches',
        y: 'Herzfrequenz (Schläge pro Minute)',
        own: 'eigener Mittelwert',
        mix: 'Schätzung des gemischten Modells',
        true: 'wahre Herzfrequenz',
        all: 'Gesamtmittelwert'
      },
      q: 'Der Fisch mit einer einzigen Messung hat einen sehr hohen Wert. Was macht das gemischte Modell daraus?',
      o: ['Es nimmt den Wert, wie er ist', 'Es schätzt etwas, das näher am Gesamtmittelwert liegt', 'Es lässt den Fisch weg'],
      a: 1,
      why: 'Eine Messung kann leicht zufällig hoch sein. Die anderen Fische sagen dem Modell, wie eine normale Herzfrequenz aussieht, und es nutzt dieses Wissen.',
      tries: [
        'Vergleiche den ersten Fisch mit dem letzten. Welcher orange Punkt hat sich am weitesten von seinem blauen entfernt?',
        'Lass die Fische sich stark unterscheiden (12) und die Messungen sehr wenig (1). Wie viel wird jetzt geliehen?',
        'Stelle die Unterschiede zwischen den Fischen auf 0. Wo landen die orangen Punkte, und ist das klug?'
      ],
      find: 'Ein gemischtes Modell wählt den Mittelweg zwischen zwei Extremen: jeden Fisch für sich zu behandeln und so zu tun, als wären alle Fische gleich. Ein Fisch mit vielen Messungen spricht für sich selbst, und ein Fisch mit wenigen stützt sich auf die anderen. Die Schätzungen schrumpfen zum Gesamtmittelwert hin, und im Mittel kommen sie der Wahrheit näher. Wie stark sie schrumpfen, hängt von den beiden Quellen der Variation ab, und das Modell schätzt beide aus den Daten.'
    },
    '14.2': {
      tab: 'Ehrliche Fehler',
      title: 'Die Zebrafische, richtig gemacht',
      lead: 'Zwölf Fische, von denen sechs einen Wirkstoff bekommen, mit mehreren Messungen pro Fisch. Ein gewöhnliches lineares Modell zählt alle Messungen als unabhängig. Ein gemischtes Modell weiß, welche Messungen zu welchem Fisch gehören.',
      params: { sa: 'Standardabweichung zwischen Fischen', k: 'Messungen pro Fisch', eff: 'Wahrer Effekt des Wirkstoffs' },
      acts: { again: 'Experiment wiederholen' },
      reads: {
        lm: 'Gewöhnliches Modell, Effekt ± Standardfehler',
        mm: 'Gemischtes Modell, Effekt ± Standardfehler',
        sd: 'Geschätzte Standardabweichung, zwischen / innerhalb der Fische',
        fa: 'Fehlalarme ohne jeden Effekt, gewöhnlich / gemischt'
      },
      lab: {
        x: 'Fisch',
        y: 'Herzfrequenz (Schläge pro Minute)',
        c: 'Kontrolle',
        d: 'Wirkstoff',
        dx: 'Effekt des Wirkstoffs, mit 95%-Intervall',
        lm: 'gewöhnliches Modell, lm()',
        mm: 'gemischtes Modell, lmer()'
      },
      q: 'Du gehst von 10 auf 50 Messungen pro Fisch, weiterhin mit 12 Fischen. Was passiert mit dem Standardfehler des gemischten Modells?',
      o: ['Er wird viel kleiner', 'Er ändert sich kaum', 'Er wird größer'],
      a: 1,
      why: 'Mehr Messungen sagen dir nur genauer, wie es diesen 12 Fischen geht. Der Unterschied zwischen den Fischen bleibt, und es sind immer noch nur 12.',
      tries: [
        'Vergleiche die beiden Intervalle. Wievielmal größer ist das ehrliche?',
        'Gehe von 2 auf 50 Messungen und beobachte die Fehlalarme des gewöhnlichen Modells.',
        'Stelle die Standardabweichung zwischen den Fischen auf 0. Sind die beiden Modelle noch uneins?'
      ],
      find: 'Beide Modelle liefern dieselbe Schätzung, aber das gewöhnliche glaubt, 120 unabhängige Beobachtungen gesehen zu haben. Sein Standardfehler ist viel zu klein, und selbst ganz ohne Effekt schlägt es in einem großen Teil der Experimente Alarm. Das gemischte Modell teilt die Variation in zwei Teile, zwischen Fischen und innerhalb von Fischen, und beurteilt den Wirkstoff anhand der Variation zwischen Fischen. Du kannst jede Messung behalten, und die Antwort ist ehrlich. (Die Fehlalarme wurden in 200 simulierten Experimenten ohne Effekt gezählt, sie schwanken also etwas um 5%.)'
    },
    '14.3': {
      tab: 'Zufällige Steigungen',
      title: 'Nicht alle reagieren gleich',
      lead: 'Jetzt wird jeder Fisch zweimal gemessen: ohne und mit Wirkstoff. Jede Linie ist ein Fisch. Die Niveaus unterscheiden sich, aber unterscheiden sich auch die Reaktionen?',
      params: { sa: 'Standardabweichung der Niveaus', ss: 'Standardabweichung der Reaktionen', eff: 'Wahrer mittlerer Effekt', k: 'Messungen pro Fisch und Bedingung' },
      acts: { again: 'Andere Fische nehmen' },
      reads: {
        one: 'Nur Niveaus verschieden, Effekt ± Standardfehler',
        two: 'Auch Reaktionen verschieden, Effekt ± Standardfehler',
        sr: 'Geschätzte Standardabweichung der Reaktionen',
        range: 'Kleinste und größte Reaktion',
        fa: 'Fehlalarme ohne mittleren Effekt'
      },
      lab: {
        y: 'Herzfrequenz (Schläge pro Minute)',
        c: 'Kontrolle',
        d: 'Wirkstoff',
        dx: 'Mittlerer Effekt, mit 95%-Intervall',
        one: 'nur zufälliger Achsenabschnitt',
        two: 'zufälliger Achsenabschnitt und Steigung',
        down: 'Herzfrequenz sinkt',
        up: 'Herzfrequenz steigt'
      },
      q: 'Die Linien in der Grafik beginnen alle auf einer anderen Höhe, laufen aber genau parallel. Was brauchst du?',
      o: ['Einen zufälligen Achsenabschnitt', 'Eine zufällige Steigung', 'Beides'],
      a: 0,
      why: 'Die Fische unterscheiden sich im Niveau, nicht in der Reaktion. Ein zufälliger Achsenabschnitt pro Fisch reicht.',
      tries: [
        'Stelle die Standardabweichung der Reaktionen auf 0, dann auf 12. Was machen die Linien?',
        'Welches der beiden Modelle wird unsicherer, wenn sich die Reaktionen unterscheiden?',
        'Nimm viele Messungen und sehr verschiedene Reaktionen. Wie oft gibt das Modell ohne zufällige Steigung einen Fehlalarm?'
      ],
      find: 'Ein zufälliger Achsenabschnitt gibt jedem Fisch sein eigenes Niveau, eine zufällige Steigung seine eigene Reaktion. Unterscheiden sich die Reaktionen und du übergehst das, ist sich das Modell über den mittleren Effekt zu sicher: Es hat nur zehn Reaktionen gesehen, egal wie oft du gemessen hast. Die Streuung der Reaktionen ist selbst ein Ergebnis, denn ein Wirkstoff, der im Mittel wirkt, kann einzelnen Individuen schaden. Eine Bedingung: Eine Reaktion pro Fisch kannst du nur schätzen, wenn jeder Fisch unter beiden Bedingungen gemessen wurde.'
    },
    '14.4': {
      tab: 'Ja und nein, wiederholt',
      title: 'Zehn Personen, fünfzig Antworten',
      lead: 'Jede von zehn Personen macht denselben Test fünfmal, und er klappt oder er klappt nicht. Fünf von ihnen wurden behandelt. Sind das 50 Beobachtungen oder 10?',
      params: { su: 'Variation zwischen Personen (Log-Odds)', eff: 'Wahrer Effekt der Behandlung (Log-Odds)' },
      acts: { again: 'Andere Personen nehmen', many: '100 Experimente simulieren' },
      reads: {
        glm: 'glm(), Odds Ratio',
        glmm: 'glmer(), Odds Ratio',
        su: 'Geschätzte Variation zwischen Personen',
        disp: 'Überdispersion des glm()',
        many: 'Signifikant, glm() / glmer()'
      },
      lab: {
        pic: 'Fünf Ergebnisse für jede von zehn Personen',
        c: 'Kontrolle',
        t: 'behandelt',
        yes: 'geklappt',
        no: 'nicht geklappt',
        or: 'Odds Ratio, mit 95%-Intervall',
        glm: 'glm(), 50 Ergebnisse',
        glmm: 'glmer(), 10 Personen',
        fail: 'Eine Gruppe hat (fast) nur Erfolge oder nur Misserfolge. Dann lässt sich die Odds Ratio nicht schätzen. Nimm andere Personen.'
      },
      q: 'Die Personen unterscheiden sich stark, und die Behandlung bewirkt nichts. Was macht glm(), das 50 unabhängige Ergebnisse zählt?',
      o: ['In 5% der Experimente einen Effekt finden', 'Weit öfter als in 5% einen Effekt finden', 'Nie einen Effekt finden'],
      a: 1,
      why: 'Eine Person, bei der alles klappt, liefert fünf Erfolge auf einmal. Solche Bündel sehen wie ein Effekt aus, wenn du sie für fünf getrennte Zeugen hältst.',
      tries: [
        'Stelle den Effekt auf 0 und die Variation zwischen Personen auf 3 und simuliere einige hundert Experimente. Wie viele Fehlalarme gibt jedes Modell?',
        'Stelle jetzt die Variation zwischen Personen auf 0. Unterscheidet sich glmer() noch von glm()?',
        'Beobachte die Überdispersion, während du die Variation zwischen Personen änderst. Erkennst du sie aus Modul 9 wieder?'
      ],
      find: 'Ein verallgemeinertes gemischtes Modell verbindet Modul 9 mit einem zufälligen Effekt: Ja-oder-Nein-Daten in Bündeln. Ergebnisse derselben Person ähneln einander, also ist die Streuung größer, als eine Binomialverteilung erlaubt. Das ist Überdispersion, und hier weißt du, woher sie kommt. Der zufällige Effekt fängt sie auf und liefert ehrliche Intervalle. (Bei nur zehn Personen ist selbst dieses Modell zu optimistisch: etwa ein Fehlalarm in zehn statt einer in zwanzig. Starre also nicht auf einen p-Wert von 0,04.) Seine Odds Ratio liegt meist weiter von 1 entfernt, weil sie für eine Person gilt und nicht für einen Mittelwert über alle.'
    },
    '14.5': {
      tab: 'Fische oder Messungen',
      title: 'Keine Maschine, die Fische macht',
      lead: 'Du hast 100 Euro pro Gruppe. Eine Messung kostet 1 Euro, und auch ein Fisch hat seinen Preis. Folgst du einem Fisch lange oder vielen Fischen kurz?',
      params: { n: 'Fische pro Gruppe', c: 'Preis eines Fisches (Euro)', sa: 'Standardabweichung zwischen Fischen' },
      acts: { again: 'Andere Fische nehmen' },
      reads: {
        k: 'Messungen pro Fisch',
        tot: 'Messungen pro Gruppe',
        df: 'Freiheitsgrade',
        hw: 'Halbe Breite des 95%-Intervalls',
        pw: 'Teststärke für einen Effekt von 8 Schlägen'
      },
      lab: {
        x: 'Fisch',
        y: 'Herzfrequenz (Schläge pro Minute)',
        c: 'Kontrolle',
        d: 'Wirkstoff',
        nx: 'Fische pro Gruppe',
        hw: 'Halbe Breite des Intervalls',
        eff: 'der wahre Effekt: 8',
        over: 'So viele Fische kosten mehr als 100 Euro pro Gruppe, bevor du auch nur einmal gemessen hast.',
        none: 'keine, über dem Budget',
        nocalc: 'nicht berechenbar'
      },
      q: 'Ein Kontrollfisch und ein behandelter Fisch mit je 50 Messungen. Kann dir ein gemischtes Modell sagen, ob der Wirkstoff wirkt?',
      o: ['Ja, dafür ist es da', 'Nein, das kann kein Modell'],
      a: 1,
      why: 'Die beiden Fische unterscheiden sich ohnehin, mit oder ohne Wirkstoff. Mit einem Fisch pro Gruppe kannst du den Fisch nicht von der Behandlung trennen.',
      tries: [
        'Beginne mit einem Fisch pro Gruppe und füge immer einen hinzu. Welcher Schritt hilft am meisten?',
        'Mache die Fische teuer (20 Euro). Wo liegt der beste Plan jetzt?',
        'Stelle die Standardabweichung zwischen den Fischen auf 0. Wann ist es sinnvoll, an wenigen Fischen viele Messungen zu machen?'
      ],
      find: 'Ein gemischtes Modell erzeugt keine Replikate. Mit einem Fisch pro Gruppe gibt es 0 Freiheitsgrade, also kann es nicht einmal schätzen, wie unsicher es ist (R gibt manchmal trotzdem eine Zahl aus, mit einer Warnung), und tausend Messungen ändern daran nichts. Das Intervall wird am Anfang mit jedem weiteren Fisch viel schmaler, mit zusätzlichen Messungen dagegen kaum (wir erlauben höchstens 50 pro Fisch). Gib dein Budget also zuerst für Fische aus und für Messungen nur so weit, wie die Messung verrauscht ist. Modul 10 sagte dasselbe, und es bleibt der teuerste Fehler im Buch.'
    },
    '15.1': {
      tab: 'Zensierung',
      title: 'Und die Samen, die nichts taten?',
      lead: 'Du säst 60 Samen aus und siehst jeden Tag nach. Nach zwei Wochen endet der Versuch, und manche Samen sind nicht gekeimt. Was machst du mit ihnen?',
      params: { how: 'Was machst du mit den Samen, die nicht gekeimt sind?', mean: 'Wahre mittlere Zeit bis zur Keimung (Tage)', end: 'Ende des Versuchs (Tag)' },
      opts: { how: { drop: 'Weglassen', event: 'Den letzten Tag notieren', keep: 'Als zensiert behalten' } },
      acts: { again: 'Neu aussäen' },
      reads: { d: 'Während des Versuchs gekeimt', c: 'Am Ende noch nicht gekeimt' },
      lab: {
        x: 'Tag',
        y: 'Noch nicht gekeimt',
        lanes: 'Eine Linie pro Samen',
        ger: 'gekeimt',
        cen: 'wartet am Ende noch',
        true: 'wahre Kurve',
        m: 'Methode',
        med: 'Median (Tage)',
        avg: 'Mittelwert (Tage)',
        left: 'Nach dem Versuch übrig',
        truth: 'Wahrheit',
        cap: 'Drei Arten, dieselben Samen zu behandeln',
        h: { drop: 'Weggelassen', event: 'Letzter Tag', keep: 'Zensiert' }
      },
      q: 'Du lässt alle Samen weg, die nicht gekeimt sind, und berechnest die mittlere Zeit der anderen. Was bekommst du?',
      o: ['Eine gute Schätzung', 'Eine zu kurze Zeit', 'Eine zu lange Zeit'],
      a: 1,
      why: 'Du hast genau die langsamsten Samen entfernt. Übrig bleiben die schnellen.',
      tries: [
        'Vergleiche die drei Kurven mit der wahren. Welche folgt ihr?',
        'Beende den Versuch nach 6 Tagen, dann nach 40 Tagen. Wann kommt es am meisten darauf an, was du machst?',
        'Den letzten Tag zu notieren ergibt einen brauchbaren Median. Sieh dir den Mittelwert und das Ende der Kurve an. Was geht da schief?'
      ],
      find: 'Ein Samen, der am Tag 14 nicht gekeimt ist, ist kein fehlender Wert. Du weißt etwas über ihn: Er braucht länger als 14 Tage. Das ist eine zensierte Beobachtung. Lässt du ihn weg, wirfst du die langsamsten Samen weg, und notierst du 14 als seine Zeit, erfindest du eine Keimung, die niemand gesehen hat. Behalte ihn und markiere ihn als zensiert, dann nutzt die Methode genau das, was du weißt. (Der Mittelwert der zensierten Variante setzt voraus, dass die Wahrscheinlichkeit zu keimen jeden Tag gleich bleibt. Der Median und die Kurve brauchen das nicht.)'
    },
    '15.2': {
      tab: 'Kaplan-Meier',
      title: 'Eine Treppe, Stufe für Stufe',
      lead: 'Zehn Samen, vierzehn Tage. Ziehe das Ende einer Linie auf einen anderen Tag oder erkläre einen Samen für zensiert, und sieh, wie die Kurve entsteht.',
      params: { band: 'Das 95%-Intervall zeigen' },
      opts: { band: { no: 'Nein', yes: 'Ja' } },
      acts: { again: 'Andere Samen nehmen', all: 'Alle Samen keimen lassen' },
      reads: { ev: 'Gekeimt', cen: 'Zensiert', med: 'Median (Tage)', end: 'Bei der letzten Beobachtung noch nicht gekeimt' },
      lab: {
        lanes: 'Seed',
        seed: 'Samen {n}',
        day: 'Tag {d}',
        x: 'Tag',
        y: 'Noch nicht gekeimt',
        tog: 'Tippe auf eine Nummer, um diesen Samen zu zensieren oder es rückgängig zu machen:',
        ger: 'gekeimt',
        cen: 'zensiert (an diesem Tag zuletzt gesehen)',
        day0: 'Tag',
        risk: 'Unter Risiko',
        ev: 'Gekeimt',
        step: 'Schritt',
        s: 'Verbleibt',
        cap: 'Die Rechnung: Nur Tage mit einer Keimung zählen',
        not: 'nicht erreicht'
      },
      q: 'Ein Samen geht am Tag 6 verloren (jemand ließ den Topf fallen). Was macht die Kurve am Tag 6?',
      o: ['Sie geht eine Stufe hinunter', 'Noch nichts, aber die späteren Stufen werden größer', 'Sie beginnt von vorn'],
      a: 1,
      why: 'Nichts ist gekeimt, also gibt es keine Stufe. Aber von da an stehen weniger Samen unter Risiko, und jede weitere Keimung wiegt schwerer.',
      tries: [
        'Folge der Tabelle von oben nach unten und multipliziere die Brüche selbst.',
        'Zensiere einen frühen Samen und vergleiche die späteren Stufen davor und danach.',
        'Lass den letzten Samen keimen oder nicht. Wo endet die Kurve jeweils?',
        'Zeige das Intervall. Warum wird es nach rechts breiter?'
      ],
      find: 'An jedem Tag, an dem etwas passiert, fragst du: Wie viele standen noch unter Risiko, und welcher Anteil davon kam durch? Die Kurve ist das Produkt all dieser Brüche. Ein zensierter Samen zählt zu denen unter Risiko bis zu dem Tag, an dem du ihn zuletzt gesehen hast, und verlässt dann still die Rechnung (der kleine Strich auf der Kurve). So nutzt die Methode alle, solange sie beobachtet wurden. Rechts sind nur wenige Samen übrig, und dort ist die Kurve am unsichersten.'
    },
    '15.3': {
      tab: 'Zwei Kurven',
      title: 'Wer ist zuerst da?',
      lead: 'Eingeweichte (geprimte) Samen keimen schneller als unbehandelte, sagt jedenfalls der Samenhandel. Zwei Kurven, ein Test und eine Zahl für den Unterschied.',
      params: { a: 'Mittlere Zeit, unbehandelt (Tage)', b: 'Mittlere Zeit, eingeweicht (Tage)', n: 'Samen pro Gruppe', end: 'Ende des Versuchs (Tag)' },
      acts: { again: 'Neu aussäen', many: 'Versuch 100-mal wiederholen' },
      reads: {
        ma: 'Median, unbehandelt (Tage)',
        mb: 'Median, eingeweicht (Tage)',
        lr: 'p, Log-Rank-Test',
        hr: 'Hazard Ratio, unbehandelt gegen eingeweicht',
        pw: 'Versuche mit p unter 0,05'
      },
      lab: { x: 'Tag', y: 'Noch nicht gekeimt', a: 'unbehandelt', b: 'eingeweicht', hr: 'Hazard Ratio, mit 95%-Intervall', est: 'unbehandelt gegen eingeweicht' },
      q: 'Die Hazard Ratio von unbehandelten gegen eingeweichte Samen ist 0,5. Was bedeutet das?',
      o: [
        'Unbehandelte Samen brauchen halb so viel Zeit',
        'Ein unbehandelter Samen, der noch wartet, hat in jedem Moment die halbe Chance zu keimen',
        'Die Hälfte der unbehandelten Samen keimt'
      ],
      a: 1,
      why: 'Der Hazard ist die Chance, dass es jetzt passiert, für die, bei denen es noch nicht passiert ist. Die Ratio vergleicht das zwischen den Gruppen.',
      tries: [
        'Gib beiden Gruppen dieselbe mittlere Zeit und wiederhole den Versuch 100-mal. Wie oft ist der Unterschied signifikant, und wie oft sollte er es sein?',
        'Nimm 7 Tage für die eingeweichten Samen. Wie viele Samen brauchst du, um das zu zeigen?',
        'Beende den Versuch am Tag 4. Was verlierst du, und ist es so viel, wie du erwartet hast?'
      ],
      find: 'Der Log-Rank-Test vergleicht zwei ganze Kurven: Er prüft an jedem Tag, ob sich die Keimungen so auf die Gruppen verteilen, wie du es nach den Zahlen unter Risiko erwarten würdest. Er liefert einen p-Wert und keine Größe. Das Cox-Modell liefert eine Größe, die Hazard Ratio, und kann auch andere Variablen berücksichtigen. Lies sie wie in Modul 9: 1 bedeutet kein Unterschied, und unter 1 bedeutet langsamer (hier eine langsamere Keimung, in einer Sterblichkeitsstudie ein längeres Leben). Das Modell setzt voraus, dass die Ratio während des ganzen Versuchs gleich bleibt, und das tut sie hier, denn wir haben es so simuliert.'
    },
    '15.4': {
      tab: 'Schuldhafte Zensierung',
      title: 'Wer geht, und warum?',
      lead: 'In einer Toxizitätsstudie verschwinden Tiere vor dem Ende. Manchmal hat das nichts mit ihrer Gesundheit zu tun (ein anderes Projekt brauchte den Käfig). Manchmal nimmt man sie heraus, weil sie so krank sind. Der Computer behandelt beides gleich.',
      params: { why: 'Warum verlassen Tiere die Studie?', q: 'Anteil, der geht (%)', n: 'Tiere' },
      opts: { why: { random: 'Aus einem anderen Grund', sick: 'Weil sie im Sterben liegen' } },
      acts: { again: 'Andere Tiere nehmen' },
      reads: {
        out: 'Vor dem Ende herausgenommen',
        mt: 'Wahre mediane Überlebenszeit (Tage)',
        me: 'Geschätzte mediane Überlebenszeit (Tage)',
        st: 'Am Tag 14 wirklich am Leben',
        se: 'Am Tag 14 laut Schätzung am Leben'
      },
      lab: { x: 'Tag', y: 'Noch am Leben', full: 'was ohne Herausnehmen passiert wäre', est: 'Kaplan-Meier-Schätzung' },
      q: 'Tiere, die kurz vor dem Tod stehen, werden herausgenommen und als zensiert notiert. Wie sieht die Kurve aus?',
      o: ['Zu optimistisch', 'Zu pessimistisch', 'Richtig, denn die Methode kann mit Zensierung umgehen'],
      a: 0,
      why: 'Ihr Tod erscheint nie in den Daten. Die Methode nimmt an, dass es ihnen so gut ergangen wäre wie den anderen.',
      tries: [
        'Vergleiche die beiden Gründe bei gleichem Anteil herausgenommener Tiere. Was passiert mit der schwarzen Kurve?',
        'Lass 80% aus einem anderen Grund gehen. Ist die Kurve jetzt falsch oder nur unsicher?',
        'Nimm 500 Tiere, die gehen, weil sie im Sterben liegen. Hilft eine größere Studie?'
      ],
      find: 'Kaplan-Meier setzt voraus, dass ein zensiertes Tier dieselben Aussichten hatte wie die Tiere, die blieben. Hat der Grund des Ausscheidens mit dem Ergebnis zu tun, stimmt das nicht, und die Kurve liegt systematisch falsch, egal wie groß die Studie ist. Nichts in der Ausgabe warnt dich, und kein Befehl repariert es. Notiere also, warum jedes Individuum ausschied, zähle einen humanen Endpunkt als Ereignis, wenn er für den Tod steht, und berichte, wie viele aus welchem Grund ausschieden.'
    },
    '16.1': {
      tab: 'Bootstrap',
      title: 'Sich an den eigenen Daten hochziehen',
      lead: 'Du hast eine Stichprobe und willst ein Intervall für ihren Median. Eine einfache Formel gibt es nicht. Dann ziehe eine neue Stichprobe aus deiner Stichprobe, mit Zurücklegen, und noch eine, und noch eine...',
      params: { stat: 'Statistik', n: 'Größe deiner Stichprobe' },
      opts: { stat: { median: 'Median', mean: 'Mittelwert', sd: 'Standardabweichung', iqr: 'Interquartilsabstand' } },
      acts: { one: 'Einmal neu ziehen', many: '1 000-mal neu ziehen', again: 'Andere Stichprobe nehmen' },
      reads: { obs: 'In deiner Stichprobe', b: 'Neuziehungen', se: 'Standardfehler', ci: '95%-Intervall', true: 'In der Population (die du nie kennst)' },
      lab: {
        mine: 'Deine einzige Stichprobe',
        res: 'Die letzte Neuziehung (gestapelt: mehr als einmal gezogen)',
        start: 'Ziehe einmal neu und sieh, welche Werte mehr als einmal gezogen werden und welche gar nicht.',
        count: 'Neuziehungen',
        s: { median: 'Median der Neuziehung', mean: 'Mittelwert der Neuziehung', sd: 'Standardabweichung der Neuziehung', iqr: 'Interquartilsabstand der Neuziehung' },
        kb: 'Neuziehungen',
        ko: 'deine Stichprobe',
        kc: 'mittlere 95%'
      },
      q: 'Warum musst du mit Zurücklegen ziehen?',
      o: ['Sonst bekommst du jedes Mal deine eigene Stichprobe zurück', 'Sonst dauert es zu lange', 'Es macht keinen Unterschied'],
      a: 0,
      why: 'Ziehst du 25 Werte aus 25 ohne Zurücklegen, hast du wieder dieselben 25 und denselben Median.',
      tries: [
        'Ziehe einige Male einzeln neu. Wie viele deiner Werte fehlen jedes Mal?',
        'Ziehe 1 000-mal neu und vergleiche das Intervall mit dem wahren Wert.',
        'Vergleiche die Form des Histogramms für den Median und für den Mittelwert. Warum sieht das für den Median wie ein kaputter Kamm aus?',
        'Nimm eine Stichprobe von 100. Was passiert mit dem Intervall?'
      ],
      find: 'In Modul 1 konntest du beliebig oft aus der ganzen Population ziehen. Im echten Leben geht das nicht, also dient deine Stichprobe als Ersatz für die Population. Die Streuung der Neuziehungen zeigt, wie sehr deine Statistik von Stichprobe zu Stichprobe schwanken würde, und die mittleren 95% sind ein Intervall. Für einen Median, ein Verhältnis oder einen selbst erfundenen Index funktioniert es genauso. Das Histogramm liegt um den Wert deiner Stichprobe, nicht um die Wahrheit: Eine seltsame Stichprobe ergibt ein seltsames Intervall.'
    },
    '16.2': {
      tab: 'Permutation',
      title: 'Misch die Etiketten',
      lead: 'Zwei Gruppen unterscheiden sich. Bewirkt die Behandlung nichts, bedeuten auch die Etiketten „Kontrolle“ und „behandelt“ nichts, und du darfst sie mischen. Wie oft ergibt das Mischen allein einen so großen Unterschied wie deinen?',
      params: { b: 'Wahrer Mittelwert der behandelten Gruppe (Kontrolle: 5)', shape: 'Form der Daten', n: 'Beobachtungen pro Gruppe' },
      opts: { shape: { skew: 'Schief', normal: 'Normal' } },
      acts: { one: 'Einmal mischen', many: '1 000-mal mischen', again: 'Andere Daten nehmen' },
      reads: { d: 'Beobachteter Unterschied', k: 'Mischungen', pp: 'p, Permutationstest', pt: 'p, t-Test', pw: 'p, Mann-Whitney-Test' },
      lab: {
        real: 'Deine Daten',
        shuf: 'Nach der letzten Mischung',
        a: 'Kontrolle',
        b: 'behandelt',
        start: 'Mische einmal: Jeder Wert bleibt, nur die Etiketten wandern.',
        dx: 'Unterschied nach dem Mischen',
        count: 'Mischungen',
        ko: 'dein Unterschied',
        kf: 'mindestens so weit von 0'
      },
      q: 'Von 1 000 Mischungen ergeben 30 einen mindestens so großen Unterschied wie deinen, egal in welcher Richtung. Wie groß ist der p-Wert?',
      o: ['0.30', '0.03', '0.97'],
      a: 1,
      why: 'Der p-Wert ist der Anteil der Mischungen, die mindestens so gut abschneiden wie deine Daten: 30 von 1 000.',
      tries: [
        'Mische einzeln und verfolge die Farben: Sie zeigen, woher jeder Wert kam.',
        'Mische 1 000-mal und vergleiche die drei p-Werte.',
        'Stelle den wahren Mittelwert der behandelten Gruppe auf 5 und nimm einige Male andere Daten. Kommen noch kleine p-Werte vor?',
        'Nimm 4 Beobachtungen pro Gruppe. Wie klein kann der p-Wert bestenfalls werden?'
      ],
      find: 'Das Histogramm ist die sichtbar gemachte Nullhypothese: alles, was passieren kann, wenn die Etiketten keine Rolle spielen. Der p-Wert ist der Teil davon, der mindestens so weit von 0 liegt wie dein eigener Unterschied. Eine Normalverteilung oder eine Formel brauchst du nicht. Nötig ist aber, dass die Beobachtungen unter der Nullhypothese hätten vertauscht werden können und dass sie unabhängig sind. Für zwei Gruppen von 4 gibt es nur 70 Arten, die Etiketten zu verteilen, also kann der p-Wert nicht kleiner als etwa 0,03 werden.'
    },
    '16.3': {
      tab: 'Fünf Punkte',
      title: 'Genau, und sehr oft falsch',
      lead: 'Der Bootstrap liefert auch für eine Stichprobe von fünf ein Intervall. Aber hält er sein Versprechen? Lass den Computer 100 Studien durchführen und zähle, wie viele Intervalle die Wahrheit enthalten.',
      params: { stat: 'Statistik', n: 'Größe jeder Stichprobe' },
      opts: { stat: { mean: 'Mittelwert', median: 'Median' } },
      acts: { go: '100 Studien durchführen', clear: 'Neu beginnen' },
      reads: { cov: 'Intervalle, die die Wahrheit enthalten', k: 'Bisherige Studien', w: 'Mittlere Breite des Intervalls', true: 'Wahrer Wert' },
      lab: {
        start: 'Führe 100 Studien durch. Jede nimmt ihre eigene Stichprobe und bildet ihr eigenes Bootstrap-Intervall.',
        last: 'Die ersten 40 der letzten 100 Studien',
        x: 'Intervall jeder Studie',
        nx: 'Größe der Stichprobe',
        cov: 'Enthält die Wahrheit',
        mean: 'Mittelwert',
        median: 'Median',
        miss: 'verfehlt die Wahrheit',
        true: 'Wahrheit, und das Versprechen von 95%'
      },
      q: 'Du bootstrappst den Mittelwert einer Stichprobe von 5 aus einer schiefen Population. Wie viele der „95%-Intervalle“ enthalten den wahren Mittelwert?',
      o: ['Etwa 95%', 'Deutlich weniger', 'Mehr als 95%'],
      a: 1,
      why: 'Fünf Werte können nicht zeigen, wie weit der Schwanz der Population reicht. Die Neuziehungen wiederholen nur diese fünf, also ist das Intervall zu schmal.',
      tries: [
        'Führe einige hundert Studien mit 5 Werten durch, dann mit 12, 30 und 50. Sieh zu, wie die rechte Grafik wächst.',
        'Auf welcher Seite liegen die roten Intervalle meist daneben? Was hat das mit der schiefen Population zu tun?',
        'Mach dasselbe für den Median. Verhält er sich genauso?'
      ],
      find: 'Bei sehr wenigen Werten verspricht der Bootstrap mehr, als er hält. Für den Mittelwert von 5 schiefen Werten enthalten etwa 80% der Intervalle die Wahrheit statt 95%, und es braucht rund 30 Werte oder mehr, um nahe heranzukommen. Der Median schneidet hier besser ab, aber sieh dir seine Intervalle an: Sie reichen einfach etwa vom kleinsten bis zum größten Wert, denn bei 5 Punkten gibt es wenig andere Auswahl. Der Computer erzeugt keine neue Information, er wiederholt nur, was du hast.'
    },
    '16.4': {
      tab: 'Verzerrte Stichprobe',
      title: 'Müll hinein, Gewissheit heraus',
      lead: 'Dein Netz lässt die Kleinen durch, also gelangt der unterste Teil der Population nie in deine Stichprobe. Merkt der Bootstrap das?',
      params: { cut: 'Teil der Population, den du nie siehst (%)', n: 'Größe der Stichprobe' },
      acts: { again: 'Andere Stichprobe nehmen' },
      reads: { true: 'Wahrer Median', est: 'Median deiner Stichprobe', ci: '95%-Bootstrap-Intervall', ok: 'Enthält die Wahrheit' },
      lab: {
        pic: 'Die Population und die Stichprobe',
        x: 'Messwert',
        in: 'kann gefangen werden',
        out: 'nie gefangen',
        true: 'wahrer Median',
        ix: 'Median, mit 95%-Intervall',
        ci: 'Bootstrap-Intervall, n = {n}',
        yes: 'ja',
        no: 'nein'
      },
      q: 'Die Hälfte der Population gelangt nie in deine Stichprobe. Du gehst von 25 auf 400 Beobachtungen. Was passiert mit dem Intervall?',
      o: ['Es rückt zur Wahrheit hin', 'Es wird schmaler um den falschen Wert', 'Es wird breiter, als Warnung'],
      a: 1,
      why: 'Mehr von denselben verzerrten Daten machen dich sicherer, nicht richtiger.',
      tries: [
        'Stelle den unsichtbaren Teil auf 0 und nimm einige Stichproben. Wie oft enthält das Intervall die Wahrheit?',
        'Erhöhe ihn jetzt Schritt für Schritt, für 25 und für 400 Beobachtungen. Welche der beiden liegt zuerst falsch?',
        'Sieh dir nur das Intervall an, so wie es andere lesen werden. Kannst du sehen, dass etwas nicht stimmt?'
      ],
      find: 'Das Neuziehen wiederholt, was in der Stichprobe steckt, samt der Verzerrung. Das Intervall sagt dir nur, wie sehr dein Ergebnis schwanken würde, wenn du dieselbe Studie mit demselben Netz wiederholtest. Es sagt nichts darüber, wer nie gefangen wurde. Das war die Botschaft des allerersten Moduls, und sie ist ein guter Schluss: Keine noch so kluge Methode ersetzt eine gute Stichprobe. Denk also zuerst über das Netz nach.'
    },
    own: {
      describe: {
        tab: 'Eine Variable beschreiben',
        title: 'Wie sieht sie aus?',
        lead: 'Sieh hin, bevor du rechnest. Gibt es einen Gipfel, gibt es einen Schwanz, gibt es einen Wert, der nicht dazugehört?',
        need: 'Braucht eine Spalte mit Zahlen',
        roles: { y: 'Variable' },
        params: { bins: 'Anzahl der Balken', scale: 'Skala' },
        opts: { scale: { raw: 'Ursprünglich', log: 'Logarithmus' } },
        reads: { n: 'Werte', mean: 'Mittelwert', median: 'Median', sd: 'Standardabweichung', iqr: 'Interquartilsabstand', range: 'Kleinster bis größter' },
        mind: 'Ein Mittelwert weit weg vom Median deutet auf Schiefe oder Ausreißer hin. Gib dann den Median und den Interquartilsabstand an oder arbeite mit Logarithmen. Gibt es zwei Gipfel, beschreibt keine einzelne Zahl deine Daten.'
      },
      compare: {
        tab: 'Gruppen vergleichen',
        title: 'Unterscheiden sich die Gruppen?',
        lead: 'Jeder Punkt ist eine Zeile deiner Tabelle. Das Intervall sagt, wie groß der Unterschied zwischen den Mittelwerten sein könnte.',
        need: 'Braucht eine Spalte mit Zahlen und eine Spalte mit Gruppen',
        roles: { y: 'Variable', g: 'Gruppen' },
        params: { scale: 'Skala' },
        opts: { scale: { raw: 'Ursprünglich', log: 'Logarithmus' } },
        reads: { diff: 'Unterschied zwischen den Mittelwerten', t: 't-Test (Welch), p', w: 'Mann-Whitney, p', f: 'ANOVA', k: 'Kruskal-Wallis, p' },
        mind: 'Diese Tests behandeln jede Zeile als ein anderes Individuum. Gibt es mehrere Zeilen pro Tier, Pflanze oder Person? Dann wähle „Wiederholte Messungen“. Und ist der Unterschied groß genug, um zu zählen? Das beantwortet dir kein Test.'
      },
      shuffle: {
        tab: 'Misch die Etiketten',
        title: 'Was, wenn die Etiketten nichts bedeuteten?',
        lead: 'Du mischst die Gruppenetiketten über deine eigenen Werte und siehst, wie große Unterschiede der Zufall erzeugt.',
        need: 'Braucht eine Spalte mit Zahlen und eine Spalte mit zwei Gruppen',
        roles: { y: 'Variable', g: 'Zwei Gruppen' },
        acts: { one: 'Einmal mischen', many: '1000-mal mischen' },
        reads: { d: 'Dein Unterschied zwischen den Mittelwerten', k: 'Mischungen', pp: 'Anteil mindestens so weit von null (p)' },
        mind: 'Keine Formel und keine Normalverteilung, aber doch eine Annahme: dass die Zeilen voneinander unabhängig sind.'
      },
      boot: {
        tab: 'Bootstrap',
        title: 'Wie unsicher ist deine Zahl?',
        lead: 'Du ziehst neue Stichproben aus deinen eigenen Daten und siehst, wie sehr das Ergebnis schwankt.',
        need: 'Braucht eine Spalte mit Zahlen',
        roles: { y: 'Variable' },
        params: { stat: 'Was willst du wissen?' },
        opts: { stat: { median: 'Median', mean: 'Mittelwert', sd: 'Standardabweichung', iqr: 'Interquartilsabstand' } },
        acts: { one: 'Eine Stichprobe ziehen', many: '1000 Stichproben ziehen' },
        reads: { obs: 'In deinen Daten', b: 'Gezogene Stichproben', se: 'Standardfehler', ci: '95%-Intervall' },
        mind: 'Der Bootstrap kennt nur, was in deiner Stichprobe steckt. Bei weniger als etwa 20 Werten ist das Intervall zu schmal, und eine verzerrte Stichprobe bleibt verzerrt.'
      },
      relate: {
        tab: 'Zwei Zahlen in Beziehung setzen',
        title: 'Gehen sie miteinander einher?',
        lead: 'Eine Gerade durch deine eigenen Punkte, mit ihrer Steigung, und die Residuen, die dir sagen, ob die Gerade sinnvoll ist.',
        need: 'Braucht zwei Spalten mit Zahlen',
        roles: { x: 'Waagrecht (x)', y: 'Senkrecht (y)' },
        params: { scale: 'Skala', show: 'Zeigen' },
        opts: { scale: { raw: 'Ursprünglich', log: 'Logarithmus von beiden' }, show: { line: 'Die Gerade', resid: 'Die Residuen' } },
        reads: {
          r: 'Pearson-Korrelation',
          rho: 'Spearman-Korrelation',
          slope: 'Steigung (95%-Intervall)',
          int: 'Achsenabschnitt',
          p: 'p-Wert der Steigung',
          r2: 'R²',
          sw: 'Normale Residuen? Shapiro-Wilk, p',
          bp: 'Gleiche Streuung? Breusch-Pagan, p'
        },
        mind: 'Eine Korrelation ist keine Ursache, eine Kurve braucht mehr als eine Gerade, und außerhalb des Bereichs deiner Punkte ist die Gerade eine Vermutung.'
      },
      counts: {
        tab: 'Zwei Kategorien verbinden',
        title: 'Hängen die beiden Kategorien zusammen?',
        lead: 'Du zählst, wie oft jede Kombination vorkommt, und vergleichst das mit dem, was du erwarten würdest, wenn beide nichts miteinander zu tun hätten.',
        need: 'Braucht zwei Spalten mit Kategorien',
        roles: { g: 'Zeilen', h: 'Spalten' },
        reads: { x: 'Chi-Quadrat', p: 'p-Wert', fi: 'Exakter Test nach Fisher, p', low: 'Kleinste erwartete Häufigkeit' },
        mind: 'Jedes Individuum darf nur einmal gezählt werden. Liegt eine erwartete Häufigkeit unter etwa 5, dann vertraue dem exakten Test nach Fisher und nicht dem Chi-Quadrat-Test.'
      },
      yesno: {
        tab: 'Ja oder nein',
        title: 'Bei welchem Wert kippt es?',
        lead: 'Die Wahrscheinlichkeit für ein Ja folgt einer S-förmigen Kurve. Das ist logistische Regression mit deinen eigenen Daten.',
        need: 'Braucht eine Spalte mit Zahlen und eine Spalte mit zwei Antworten',
        roles: { x: 'Einflussgröße (x)', y: 'Ja oder nein' },
        acts: { turn: 'Ja und nein vertauschen' },
        reads: { or: 'Odds Ratio pro Einheit von x (95%-Intervall)', p: 'p-Wert', half: 'Die Hälfte sagt ja bei' },
        mind: 'Eine Odds Ratio multipliziert die Odds, nicht die Wahrscheinlichkeit. Und achte auf die Größe einer Einheit von x: Eine Odds Ratio pro Millimeter liegt näher bei 1 als eine pro Zentimeter.'
      },
      survival: {
        tab: 'Zeit, bis es passiert',
        title: 'Wie lange dauert es?',
        lead: 'Eine Kaplan-Meier-Kurve deiner eigenen Daten, mit den Individuen, bei denen noch nichts passiert ist.',
        need: 'Braucht eine Spalte mit Zeiten und eine Spalte, die sagt, ob es passiert ist',
        roles: { t: 'Zeit', e: 'Ist es passiert?', g: 'Gruppen' },
        params: { band: '95%-Band' },
        opts: { band: { no: 'Nein', yes: 'Ja' } },
        acts: { turn: 'Ja und nein vertauschen' },
        reads: { ev: 'Ereignisse', lr: 'Log-Rank-Test, p', hr: 'Hazard Ratio, zweite Gruppe gegen die erste' },
        mind: 'Behalte die Individuen, bei denen nichts passiert ist, in der Tabelle, mit dem letzten Tag, an dem du sie gesehen hast. Schieden sie aus, weil es ihnen schlecht ging, ist die Kurve zu optimistisch.'
      },
      repeat: {
        tab: 'Wiederholte Messungen',
        title: 'Individuen oder Messungen?',
        lead: 'Mehrere Messungen pro Individuum: Was passiert, wenn du jede davon zählst, und was, wenn du es richtig machst?',
        need: 'Braucht eine Spalte mit Zahlen, eine Spalte mit zwei Gruppen und eine Spalte, die sagt, welches Individuum es war',
        roles: { y: 'Variable', g: 'Zwei Gruppen', id: 'Individuum' },
        reads: {
          n: 'Messungen / Individuen',
          naive: 'Jede Messung zählt',
          honest: 'Jedes Individuum zählt',
          est: 'Unterschied (95%-Intervall)',
          sd: 'SD zwischen / innerhalb der Individuen'
        },
        mind: 'Mehr Messungen machen jedes Individuum genauer, geben dir aber nicht mehr Individuen.'
      },
      twoway: {
        tab: 'Zwei Faktoren',
        title: 'Hängt der eine Effekt vom anderen ab?',
        lead: 'Zwei Faktoren mit je zwei Stufen. Parallele Linien bedeuten, dass jeder seine Arbeit tut, egal was der andere macht.',
        need: 'Braucht eine Spalte mit Zahlen und zwei Spalten mit je zwei Gruppen',
        roles: { y: 'Variable', g: 'Erster Faktor (Linien)', h: 'Zweiter Faktor (waagrecht)' },
        reads: { int: 'Interaktion', a: 'Erster Faktor', b: 'Zweiter Faktor' },
        mind: 'Lies zuerst die Interaktion. Zählt sie, dann gibt es „den“ Effekt eines Faktors nicht: Sage, was er auf jeder Stufe des anderen bewirkt.'
      },
      many: {
        tab: 'Viele Variablen',
        title: 'Die beste Aussicht auf all deine Variablen',
        lead: 'Hauptkomponentenanalyse (PCA) deiner eigenen Tabelle. Jeder Punkt ist eine Zeile.',
        need: 'Braucht mindestens drei Spalten mit Zahlen',
        roles: { v: 'Variablen', g: 'Farbe' },
        params: { sc: 'Variablen skalieren' },
        opts: { sc: { yes: 'Ja', no: 'Nein' } },
        reads: { p1: 'PC1 zeigt', p2: 'PC1 und PC2 zusammen', n: 'Zeilen × Variablen' },
        mind: 'Lass Spalten weg, die nur ein Etikett sind, etwa eine Zeilennummer. Gruppen, die du hier siehst, sind eine Idee, kein Beweis. Färbe auch nach Charge oder Tag, bevor du an Biologie glaubst.'
      }
    }
  }
};
