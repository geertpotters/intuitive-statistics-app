'use strict';
merge(LANG.de.exp, {
  '2.1': {
    lead: 'Jeder Punkt ist der Brennstoffverbrauch eines Tages, wie er in einem Mittagsbericht steht, auf ein Lineal gesetzt. Zieh einen Tag an eine andere Stelle (oder wähl ihn aus und nimm die Pfeiltasten) und sieh, was Mittelwert und Median tun.',
    params: { sp: 'Schiff', n: 'Anzahl der Mittagsberichte' },
    opts: { sp: { sym: 'Ein Linienschiff, jeden Tag dieselbe Geschwindigkeit', tail: 'Ein Trampschiff, manchmal in Eile' } },
    acts: { twig: 'Tippfehler machen oder korrigieren', again: 'Andere Mittagsberichte nehmen' },
    lab: { x: 'Brennstoffverbrauch (t pro Tag)', leaf: 'Ein Tag mit {v} t' },
    q: 'Jemand tippt in einem Mittagsbericht 320 statt 32. Welches Maß für die Mitte verschiebt sich am meisten?',
    why: 'Der Mittelwert ist der Punkt, an dem das Lineal im Gleichgewicht ist, also zieht ein Gewicht weit außen kräftig. Der Median fragt nur, welcher Tag in der Mitte der Reihe steht.',
    tries: ['Zieh den durstigsten Tag weiter nach rechts. Wann merkt der Median etwas?', 'Vergleich die beiden Schiffe mit 41 Mittagsberichten. Bei welchem gehen Mittelwert und Median auseinander?', 'Mach den Tippfehler und vergleich alle vier Zahlen vorher und nachher. Welche zwei bewegen sich kaum?'],
    find: 'Der Mittelwert nutzt die Größe jedes Werts, der Median nur die Reihenfolge. Das macht den Median (und den Interquartilsabstand) robust und den Mittelwert (und die Standardabweichung) empfindlich für extreme Werte. Der Abstand zwischen Mittelwert und Median ist für sich schon nützlich: Ein Mittelwert weit über dem Median deutet auf einen Ausläufer rechts, einer weit darunter auf einen Ausläufer links. Gib bei einer schiefen Variable, etwa einer Verspätung oder einer Reparaturzeit, den Median mit dem Interquartilsabstand an.'
  },
  '2.2': {
    title: 'Tonnen im Quadrat',
    lead: 'Wie weit liegen diese Tage von ihrem Mittelwert? Jeder Abstand ist als echtes Quadrat gezeichnet. Zieh einen Tag und sieh, welche Quadrate wachsen.',
    params: { n: 'Anzahl der Mittagsberichte' },
    acts: { again: 'Andere Mittagsberichte nehmen' },
    reads: { dev: 'Abweichungen vom Mittelwert (t)' },
    lab: { x: 'Brennstoffverbrauch (t pro Tag)', mean: 'Mittelwert {m} t', leaf: 'Ein Tag mit {v} t', sq: 'quadrierte Abweichung eines Tages' },
    q: 'Ein Tag liegt doppelt so weit vom Mittelwert wie ein anderer. Wie viel mehr trägt er zur Varianz bei?',
    tries: ['Versuche, die Summe der Abweichungen auf etwas anderes als null zu bringen.', 'Leg alle Tage dicht zusammen und zieh dann einen weit weg. Welcher Teil der gesamten Fläche gehört zu diesem einen Tag?', 'Was ist die Einheit der Varianz? Hat jemals jemand so eine Einheit gebunkert?'],
    find: 'Abweichungen über und unter dem Mittelwert heben sich immer auf, denn der Mittelwert ist der Gleichgewichtspunkt. Quadrate heben sich nicht auf, und sie lassen entfernte Tage schwer wiegen. Die Varianz ist das mittlere Quadrat (mit n − 1 unter dem Strich, siehe das nächste Experiment), in Quadrattonnen. Ihre Wurzel bringt dich zurück zu Tonnen: die Standardabweichung, grob der typische Abstand zwischen einem Tag und dem Mittelwert.'
  },
  '2.3': {
    title: 'Der fehlende Tag',
    lead: 'Die wahre Varianz des Tagesverbrauchs dieses Schiffs ist 16 t². Zieh viele kleine Stichproben von Mittagsberichten, berechne die Varianz jeder Stichprobe auf zwei Arten und sieh, wo die Mittelwerte landen.',
    params: { n: 'Mittagsberichte pro Stichprobe, n' },
    lab: { y: 'Mittlere Schätzung der Varianz (t²)' },
    why: 'Du misst die Abstände zum Mittelwert der Stichprobe selbst, und kein anderer Punkt liegt näher an diesen Tagen. Die Abstände zum wahren Mittelwert wären etwas größer.',
    tries: ['Zieh 1000 Stichproben mit 2 Tagen und dann mit 30. Wo kommt es auf die Korrektur an?', 'Vergleiche den Fehlbetrag für n = 5 mit der Anzeige. Errätst du die Regel?'],
    find: 'Teilen durch n gibt eine zu kleine Varianz, im Mittel um den Bruchteil 1/n. Der Grund ist, dass der Stichprobenmittelwert an die Stichprobe angepasst ist. Teilen durch n − 1 behebt genau das. Bei 2 Mittagsberichten verdoppelt die Korrektur das Ergebnis, bei 50 merkst du sie kaum. R teilt immer durch n − 1.'
  },
  '2.4': {
    lead: 'Drei Streuungsmaße für dasselbe Schiff: die Spannweite, die Standardabweichung und der Interquartilsabstand. Du sammelst immer mehr Mittagsberichte, während sich das Schiff und sein Dienst nicht ändern.',
    params: { n: 'Anzahl der Mittagsberichte', out: 'Tippfehler von 320 t' },
    acts: { again: 'Andere Mittagsberichte nehmen' },
    lab: { x: 'Anzahl der Mittagsberichte (logarithmische Skala)', y: 'Streuung (t)' },
    q: 'Du liest 1000 Mittagsberichte statt 10, vom selben Schiff. Was geschieht mit der Spannweite?',
    why: 'Die Spannweite beruht auf den zwei extremsten Tagen. Je mehr Tage du sammelst, desto größer ist die Chance auf einen außergewöhnlichen Sturm oder eine außergewöhnliche Flaute.',
    tries: ['Wiederhol die Ziehung ein paarmal. Welche der drei Linien ist die ruhigste, sobald du 100 Tage hast?', 'Füg 50 Mittagsberichten einen Tippfehler hinzu, und dann 1000. Welches Maß leidet am meisten, und welches kümmert sich nicht darum?', 'Wie viele Tippfehler brauchst du bei 10 Mittagsberichten, bis der Interquartilsabstand nachgibt?'],
    find: 'Die Spannweite hängt nur von zwei Werten ab, und sie kriecht mit dem Umfang deiner Stichprobe nach oben, während das Schiff gleich bleibt. Die Standardabweichung kommt zur Ruhe, aber ein paar extreme Werte blähen sie auf. Der Interquartilsabstand beschreibt die mittlere Hälfte der Daten und bemerkt Extreme kaum, bis sie etwa ein Viertel der Stichprobe ausmachen.'
  },
  '2.5': {
    find: 'Ein Boxplot ist hervorragend, um Gruppen zu vergleichen, aber er zeigt fünf Zahlen und keine Form. Bei zwei Gipfeln kann sein Median sogar eine Stelle markieren, an der es keine Daten gibt. Das Histogramm und der Violinplot zeigen die Gipfel. Die Zahl der Klassen ist wichtig: Zu wenige verbergen die Struktur, zu viele machen aus Zufall Struktur. Probier also ein paar aus. Zwei Gipfel bedeuten oft, dass deine Stichprobe zwei Populationen enthält, etwa Tage auf See und Tage vor Anker.'
  },
  '2.7': {
    title: 'Ein paar sehr große Ölunfälle',
    lead: 'Die Größe von 500 simulierten Ölunfällen in einer Region. Die meisten sind klein, etwa ein Schlauch, der beim Bunkern leckte, und ein paar sind gewaltig. Was ist hier ein typischer Ölunfall?',
    opts: { scale: { raw: 'Rohes Volumen' } },
    acts: { again: 'Andere Ölunfälle ziehen' },
    reads: { below: 'Ölunfälle unter dem Mittelwert', top: 'Anteil des gesamten Öls, der aus den 25 größten Ölunfällen stammt' },
    lab: { x: 'Ausgelaufenes Volumen (Liter)', xlog: 'log10 des Volumens' },
    q: 'Wie viele der Ölunfälle liegen auf der rohen Skala unter dem Mittelwert?',
    why: 'Eine Handvoll sehr großer Ölunfälle zieht den Mittelwert nach oben, weg von den gewöhnlichen. Die Hälfte der Ölunfälle liegt per Definition unter dem Median, aber weit mehr als die Hälfte liegt unter dem Mittelwert.',
    tries: ['Wechsle zur Log-Skala. Was passiert mit dem Abstand zwischen Mittelwert und Median?', 'Kürze den Ausläufer auf 0,1. Brauchst du dann noch einen Logarithmus?', 'Mach den Ausläufer so lang wie möglich. Welcher Teil des gesamten Öls stammt aus 25 Ölunfällen?'],
    find: 'Die Größe von Ölunfällen, Havarien und Schadensforderungen hat meist einen langen Ausläufer nach rechts, und dann beschreibt der rohe Mittelwert kaum einen einzelnen Fall. Der Logarithmus zieht den Ausläufer ein. Die Verteilung wird ungefähr symmetrisch, und der Mittelwert fällt auf den typischen Ölunfall zurück. Das macht die großen Ölunfälle nicht unwichtig: Das meiste Öl stammt aus ihnen. Die Skala wählst du nach der Form der Daten, und die Frage entscheidet, welche Zahl du angibst.'
  }
});
