/* German texts of the parts around the experiments: teaching mode, test guide, your data, exercises. */
Object.assign(LANG.de.ui, {
  menu: 'Menü',
  nav: { home: 'Module', guide: 'Welcher Test?', data: 'Deine Daten', exercises: 'Übungen' },
  withown: 'Mit deinen eigenen Daten ausprobieren',
  work: 'Übungen zu Modul {n}',
  teach: {
    open: 'Unterrichtsmodus',
    ask: 'Frage',
    qr: 'QR-Code',
    full: 'Vollbild',
    close: 'Schließen',
    scan: 'Scannen, um dieses Experiment mit diesen Einstellungen zu öffnen.'
  },
  share: {
    title: 'Link und QR-Code',
    what: 'Wer diesen Link öffnet, sieht dasselbe Experiment, mit deinen Einstellungen und denselben Zufallszahlen. Punkte, die du von Hand verschoben hast, sind nicht enthalten.',
    big: 'Im Unterrichtsmodus öffnen',
    lang: 'Sprache:',
    own: 'die der Leserin oder des Lesers',
    copy: 'Link kopieren',
    svg: 'Als SVG speichern (für den Druck)',
    png: 'Als PNG speichern',
    close: 'Schließen'
  }
});
LANG.de.guide = {
  title: 'Welchen Test nehme ich?',
  lead: 'Geh von deinem Versuchsplan und deinen Daten aus. Einige Antworten führen dich zu einer Methode, zu den Experimenten, die sie erklären, und zum R-Code.',
  check: 'Zuerst prüfen',
  other: 'Wenn das nicht passt',
  see: 'Sieh, wie es funktioniert',
  own: 'Mit eigenen Daten probieren',
  code: 'In R',
  names: 'Ersetze my_data und die Spaltennamen (y, x, group, individual) durch deine eigenen.',
  clear: 'Neu beginnen',
  ask: {
    aim: 'Was willst du tun?',
    cwhat: 'Was hast du an jedem Individuum gemessen?',
    rwhat: 'Was willst du erklären oder vorhersagen?',
    factors: 'Wie viele Faktoren vergleichst du auf einmal?',
    nrep: 'Wie viele Messungen hast du pro Individuum?',
    trep: 'Wie viele Messungen hast du pro Individuum?',
    groups: 'Wie viele Gruppen vergleichst du?',
    shape2: 'Wie sehen die Messungen innerhalb der Gruppen aus?',
    shape3: 'Wie sehen die Messungen innerhalb der Gruppen aus?',
    pshape: 'Wie sehen die Unterschiede innerhalb der Paare aus?',
    crep: 'Wie viele Antworten hast du pro Individuum?',
    cells: 'Welche kleinsten Häufigkeiten würdest du in deiner Tabelle erwarten?',
    corep: 'Wie viele Zählungen hast du pro Individuum?',
    spread: 'Wie stark schwanken die Zählungen?',
    raim: 'Was willst du über die zwei Variablen sagen?',
    line: 'Wie sieht der Zusammenhang aus?',
    rrep: 'Wie viele Messungen hast du pro Individuum?',
    npred: 'Mit wie vielen Variablen sagst du vorher?',
    curve: 'Wie sieht der Zusammenhang aus?',
    lrep: 'Wie viele Antworten hast du pro Individuum?'
  },
  hint: {
    factors: 'Ein Faktor ist etwas, das du variierst oder wonach du sortierst, etwa Behandlung, Geschlecht oder Temperatur.',
    nrep: 'Ein Individuum ist, was die Behandlung unabhängig bekommen hat: eine Pflanze, ein Becken, eine Person. Zehn Messungen an einem Fisch sind zehn Messungen an einem Individuum.',
    trep: 'Ein Individuum ist, was die Behandlung unabhängig bekommen hat: eine Pflanze, ein Becken, eine Person.',
    shape2: 'Zeichne sie. Ab 30 pro Gruppe verträgt der t-Test einiges an Schiefe.',
    shape3: 'Zeichne die Residuen. Ein formaler Test auf Normalität ersetzt das Hinsehen nicht.',
    crep: 'Kommen mehrere Antworten vom selben Tier, von derselben Pflanze oder Person?',
    corep: 'Kommen mehrere Zählungen vom selben Tier, von derselben Parzelle oder Person?',
    cells: 'Erwartete Häufigkeit: Zeilensumme × Spaltensumme / Gesamtsumme.',
    spread: 'Vergleiche innerhalb einer Gruppe die Varianz der Zählungen mit ihrem Mittelwert.',
    rrep: 'Kommen mehrere Punkte vom selben Tier, von derselben Pflanze oder Person?',
    lrep: 'Kommen mehrere Antworten vom selben Tier, von derselben Pflanze oder Person?'
  },
  say: {
    aim: {
      compare: 'Gruppen vergleichen',
      relate: 'Eine Zahl mit etwas anderem in Beziehung setzen',
      many: 'Ein Muster in vielen Variablen finden',
      plan: 'Planen, wie viele Individuen ich brauche'
    },
    cwhat: {
      number: 'Eine Messung (Länge, Gewicht, Aktivität)',
      yesno: 'Ja oder nein, oder eine Kategorie',
      count: 'Eine Anzahl (Kolonien, Parasiten)',
      time: 'Die Zeit, bis etwas passiert'
    },
    rwhat: {
      number: 'Eine Messung (Länge, Gewicht, Aktivität)',
      yesno: 'Ja oder nein (tot oder lebendig)',
      count: 'Eine Anzahl (Kolonien, Parasiten)',
      time: 'Die Zeit, bis etwas passiert'
    },
    factors: { one: 'Einen', two: 'Zwei und ihre Interaktion' },
    nrep: { once: 'Einen', pair: 'Zwei: eine unter jeder Bedingung', more: 'Mehr als das' },
    trep: { once: 'Einen', more: 'Mehrere' },
    groups: { two: 'Zwei', more: 'Drei oder mehr' },
    shape2: { normal: 'Annähernd normal', skew: 'Schief oder mit Ausreißern', odd: 'Ich traue hier keiner Formel' },
    shape3: { normal: 'Annähernd normal', skew: 'Schief oder mit Ausreißern' },
    pshape: { normal: 'Annähernd normal', skew: 'Schief oder mit Ausreißern' },
    crep: { once: 'Einen', more: 'Mehrere' },
    cells: { big: 'Alle etwa 5 oder mehr', small: 'Mindestens eine unter etwa 5' },
    corep: { once: 'Einen', more: 'Mehrere' },
    spread: { same: 'Die Varianz ist etwa gleich dem Mittelwert', wide: 'Die Varianz ist deutlich größer als der Mittelwert' },
    raim: { strength: 'Wie stark sie miteinander einhergehen', predict: 'Wie sehr sich y mit x ändert' },
    line: { straight: 'Annähernd eine Gerade', bent: 'Er steigt oder fällt immer weiter, aber nicht gerade' },
    rrep: { once: 'Einen', more: 'Mehrere' },
    npred: { one: 'Einen', more: 'Zwei oder mehr' },
    curve: { straight: 'Annähernd eine Gerade', power: 'Er krümmt sich, und beide Variablen umfassen mehrere Größenordnungen' },
    lrep: { once: 'Einen', more: 'Mehrere' }
  },
  leaf: {
    T: {
      name: 't-Test für zwei Stichproben (Welch)',
      what: 'Er vergleicht die Mittelwerte zweier getrennter Gruppen und liefert den Unterschied mit einem Intervall. Berichte beides und nicht nur den p-Wert.',
      check: 'Jeder Wert stammt von einem anderen Individuum, und kein einzelner Wert beherrscht seine Gruppe.',
      other: 'Bei klaren Ausreißern vergleiche die Ränge (Mann-Whitney). Kommen dieselben Individuen in beiden Gruppen vor, nimm den gepaarten t-Test.'
    },
    PT: {
      name: 'Gepaarter t-Test',
      what: 'Jedes Individuum ist seine eigene Kontrolle, also fällt die Variation zwischen den Individuen weg. Der Test arbeitet mit den Unterschieden.',
      check: 'Zeichne die Unterschiede, nicht die beiden Messreihen: Die Unterschiede sollten annähernd normal aussehen.',
      other: 'Bei schiefen Unterschieden nimm den Wilcoxon-Vorzeichen-Rang-Test. Bei mehr als zwei Messungen pro Individuum nimm ein gemischtes Modell.'
    },
    PW: {
      name: 'Wilcoxon-Vorzeichen-Rang-Test',
      what: 'Das Gegenstück zum gepaarten t-Test, auf den Rängen der Unterschiede. Ein einzelner extremer Unterschied kann nicht alles bestimmen.',
      check: 'Die Unterschiede sollten sich mehr oder weniger gleichmäßig um ihre Mitte verteilen.',
      other: 'Macht ein Logarithmus die Unterschiede normal, liefert der gepaarte t-Test auf den Logarithmen einen Effekt, der sich leichter berichten lässt.'
    },
    MW: {
      name: 'Mann-Whitney-U-Test',
      what: 'Er vergleicht die Ränge zweier getrennter Gruppen. Er beantwortet die Frage, ob die Werte in der einen Gruppe eher höher sind als in der anderen.',
      check: 'Jeder Wert stammt von einem anderen Individuum. Unterscheiden sich die Gruppen auch in der Form, nenne es nicht einen Unterschied zwischen Medianen.',
      other: 'Hast du etwas gezählt? Ein Modell für Zählungen sagt dir mehr: wie viele Male so viel.'
    },
    PERM: {
      name: 'Permutationstest',
      what: 'Du mischst die Etiketten tausende Male und siehst, wie oft der Zufall einen so großen Unterschied wie deinen erzeugt. Du darfst die Statistik selbst wählen, zum Beispiel den Median.',
      check: 'Die Individuen müssen unabhängig sein, denn das Mischen setzt voraus, dass jedes Etikett bei jedem von ihnen hätte landen können.',
      other: 'Willst du wissen, wie unsicher deine Schätzung ist, und nicht, ob es einen Unterschied gibt, nimm ein Bootstrap-Intervall.'
    },
    ANOVA: {
      name: 'ANOVA, gefolgt von Tukey',
      what: 'Die ANOVA sagt dir, ob es irgendwo einen Unterschied gibt. Tukey sagt dir, welche Gruppen sich unterscheiden, mit Intervallen, die für die Zahl der Vergleiche korrigiert sind.',
      check: 'Die Residuen: keine starke Schiefe und etwa dieselbe Streuung in allen Gruppen.',
      other: 'Bei ungleicher Streuung macht oneway.test(), was Welch für zwei Gruppen macht. Bei Ausreißern nimm den Kruskal-Wallis-Test.'
    },
    KW: {
      name: 'Kruskal-Wallis-Test, gefolgt von korrigierten paarweisen Tests',
      what: 'Eine ANOVA auf Rängen. Der erste Test sagt, dass nicht alle Gruppen gleich sind, der zweite, welche Paare sich unterscheiden.',
      check: 'Jeder Wert stammt von einem anderen Individuum. Bei sehr wenigen Werten pro Gruppe können Ränge kaum etwas zeigen.',
      other: 'Behebt ein Logarithmus die Schiefe, hat eine ANOVA auf den Logarithmen mehr Teststärke, und ihre Effekte lassen sich leichter erklären.'
    },
    TWOWAY: {
      name: 'Zweifaktorielle ANOVA mit Interaktion',
      what: 'Sie stellt drei Fragen auf einmal: Zählt der erste Faktor, zählt der zweite, und hängt der Effekt des einen vom anderen ab? Lies diese letzte Zeile zuerst.',
      check: 'Die Residuen, wie bei einer gewöhnlichen ANOVA. Hast du in jeder Kombination gleich viele Individuen? Wenn nicht, kommt es auf die Reihenfolge der Faktoren an (Typ I, II und III).',
      other: 'Zählt die Interaktion, vergleiche die Stufen des einen Faktors innerhalb jeder Stufe des anderen (einfache Effekte).'
    },
    LMM: {
      name: 'Gemischtes Modell',
      what: 'Das Modell weiß, welche Messungen zum selben Individuum gehören. Du nutzt sie alle, ohne so zu tun, als wären sie unabhängig.',
      check: 'Zähle die Individuen, nicht die Messungen. Bei weniger als etwa fünf Individuen pro Gruppe kann dich kein Modell retten.',
      other: 'Bei gleich vielen Messungen pro Individuum liefert ein Test auf einem Mittelwert pro Individuum fast dieselbe Antwort, nur einfacher.'
    },
    CHI: {
      name: 'Chi-Quadrat-Test',
      what: 'Er vergleicht deine Häufigkeiten mit denen, die du erwarten würdest, wenn die beiden Kategorien nichts miteinander zu tun hätten.',
      check: 'Jedes Individuum steht in nur einer Zelle. Alle erwarteten Häufigkeiten sind etwa 5 oder mehr.',
      other: 'Bei kleinen erwarteten Häufigkeiten nimm den exakten Test nach Fisher. Hast du mehr Einflussgrößen, nimm die logistische Regression.'
    },
    FISHER: {
      name: 'Exakter Test nach Fisher',
      what: 'Er stellt dieselbe Frage wie der Chi-Quadrat-Test und funktioniert auch bei kleinen Häufigkeiten.',
      check: 'Jedes Individuum steht in nur einer Zelle.',
      other: 'Bei großen Häufigkeiten liefert der Chi-Quadrat-Test dieselbe Antwort schneller.'
    },
    GLMM: {
      name: 'Gemischte logistische Regression',
      what: 'Ein Modell für ja oder nein, das weiß, welche Antworten vom selben Individuum stammen. Die Effekte sind Odds Ratios.',
      check: 'Konvergiert das Modell? Sind alle Antworten einer Gruppe gleich, gibt es nichts mehr zu schätzen.',
      other: 'Bei einer Antwort pro Individuum reicht die gewöhnliche logistische Regression.'
    },
    POIS: {
      name: 'Poisson-Regression',
      what: 'Ein Modell für Zählungen. Seine Effekte multiplizieren sich: Ein Ratenverhältnis von 1,5 bedeutet anderthalbmal so viel.',
      check: 'Teile die residuale Devianz durch ihre Freiheitsgrade. Weit über 1 heißt, dass die Zählungen stärker schwanken, als dieses Modell erlaubt.',
      other: 'Tun sie das, nimm das negativ binomiale Modell. Hast du nicht gleich lange oder über gleich große Flächen beobachtet, füge einen Offset hinzu.'
    },
    NB: {
      name: 'Negativ binomiale Regression',
      what: 'Ein Modell für Zählungen, die stärker schwanken als durch Zufall allein, wie es Zählungen in der Biologie meist tun. Seine Effekte sind Ratenverhältnisse.',
      check: 'Vergleiche die Standardfehler mit denen des Poisson-Modells. Ein großer Unterschied zeigt, dass du dieses hier gebraucht hast.',
      other: 'Liegt die Varianz nahe beim Mittelwert, sagt die Poisson-Regression dasselbe mit einem Parameter weniger.'
    },
    CMM: {
      name: 'Gemischtes Modell für Zählungen',
      what: 'Ein Poisson-Modell (oder ein negativ binomiales), das weiß, welche Zählungen vom selben Individuum oder von derselben Parzelle stammen.',
      check: 'Zähle die Individuen oder Parzellen, nicht die Zählungen. Schwanken die Zählungen stärker, als Poisson erlaubt? Dann nimm die negativ binomiale Variante.',
      other: 'Du kannst die Zählungen pro Individuum auch addieren und ein gewöhnliches Modell für Zählungen verwenden.'
    },
    SURV: {
      name: 'Kaplan-Meier-Kurven und der Log-Rank-Test',
      what: 'Die Kurven zeigen, welcher Anteil noch wartet, und der Test vergleicht sie. Individuen, bei denen noch nichts passiert ist, zählen auch, so lange du sie beobachtet hast.',
      check: 'Warum sind manche Individuen früher ausgeschieden? Hat das mit dem Ergebnis zu tun, führen die Kurven in die Irre.',
      other: 'Für die Größe des Effekts oder für mehr Einflussgrößen füge eine Cox-Regression hinzu.'
    },
    COX: {
      name: 'Cox-Regression',
      what: 'Sie setzt die Rate, mit der etwas passiert, in Beziehung zu deinen Einflussgrößen, einer oder mehreren. Die Effekte sind Hazard Ratios.',
      check: 'Bleibt die Ratio die ganze Zeit gleich? Kurven, die sich kreuzen, sind eine Warnung.',
      other: 'Für einen einfachen Vergleich von Gruppen beginne mit Kaplan-Meier-Kurven und dem Log-Rank-Test.'
    },
    PEARSON: {
      name: 'Pearson-Korrelation',
      what: 'Eine Zahl zwischen −1 und 1 für die Stärke und die Richtung eines linearen Zusammenhangs. Über die Ursache sagt sie nichts.',
      check: 'Zeichne die Grafik. Eine Kurve, ein Ausreißer oder zwei getrennte Wolken machen die Zahl bedeutungslos.',
      other: 'Steigt der Zusammenhang immer weiter, krümmt sich aber, nimm die Rangkorrelation nach Spearman.'
    },
    SPEARMAN: {
      name: 'Spearman-Rangkorrelation',
      what: 'Die Korrelation der Ränge. Sie fragt, ob y mit x immer weiter steigt (oder fällt), egal in welcher Form.',
      check: 'Zeichne die Grafik. Geht die Kurve hinauf und wieder hinunter, versagt auch diese Zahl.',
      other: 'Macht ein Logarithmus aus der Kurve eine Gerade, sagt dir die Regression auf den Logarithmen mehr.'
    },
    REG: {
      name: 'Lineare Regression',
      what: 'Eine Gleichung mit einem Effekt in echten Einheiten: so viel mehr y für jede Einheit von x, mit einem Intervall.',
      check: 'Die Residuen (LINE): linear, unabhängig, normal, gleiche Streuung. Und sage nicht außerhalb des gemessenen Bereichs vorher.',
      other: 'Bei einer Krümmung oder wachsender Streuung probiere Logarithmen. Ist die Zielgröße ja oder nein, nimm die logistische Regression.'
    },
    MREG: {
      name: 'Regression mit mehreren Einflussgrößen',
      what: 'Jeder Koeffizient sagt dir, was eine Einflussgröße bewirkt, während die anderen konstant bleiben. So kannst du eine gemessene Störgröße berücksichtigen.',
      check: 'Die Residuen, und ob deine Einflussgrößen so stark miteinander einhergehen, dass sich ihre Effekte nicht trennen lassen.',
      other: 'Eine Störgröße, die du nicht gemessen hast, bleibt, wo sie ist. Dagegen hilft nur die Zuteilung nach dem Los.'
    },
    POWERLAW: {
      name: 'Regression auf Logarithmen (ein Potenzgesetz)',
      what: 'Auf logarithmischen Skalen wird ein Potenzgesetz zu einer Geraden, und die Steigung ist der Exponent. So hängen Körpermasse und Stoffwechselrate zusammen.',
      check: 'Sieh dir die Residuen nach dem Logarithmieren an: Ist die Krümmung weg, und ist die Streuung gleich?',
      other: 'Wächst nur y um einen festen Prozentsatz pro Schritt von x, nimm nur den Logarithmus von y.'
    },
    LOGIT: {
      name: 'Logistische Regression',
      what: 'Die Wahrscheinlichkeit für ein Ja folgt einer S-förmigen Kurve. Der Effekt ist eine Odds Ratio, und du kannst berechnen, bei welchem x die Hälfte reagiert (LD50).',
      check: 'Hast du über einen Bereich gemessen, in dem beide Antworten vorkommen? Sonst hängt die Kurve in der Luft.',
      other: 'Kommen mehrere Antworten vom selben Individuum, nimm die Variante mit einem zufälligen Effekt.'
    },
    PCA: {
      name: 'Hauptkomponentenanalyse (PCA)',
      what: 'Sie macht aus vielen Variablen einige wenige neue Achsen, die möglichst viel der Variation zeigen. Sie ist eine Art hinzusehen, kein Test.',
      check: 'Skaliere die Variablen, wenn sie verschiedene Einheiten haben. Und färbe die Grafik sowohl nach Charge als auch nach Gruppe.',
      other: 'Hast du in der Grafik Gruppen gesehen? Teste das an neuen Daten oder mit einer Methode, die dafür gemacht ist.'
    },
    POWER: {
      name: 'Berechnung der Teststärke',
      what: 'Du entscheidest, welcher Unterschied zählen würde, schätzt die Streuung und berechnest, wie viele Individuen du brauchst, um ihn zu finden, bevor du anfängst.',
      check: 'Woher kommt deine Standardabweichung? Nimm sie aus früheren Arbeiten, und lieber zu groß als zu klein.',
      other: 'Steht die Anzahl fest? Dann dreh die Frage um: Welchen Unterschied könntest du noch entdecken?'
    }
  }
};
LANG.de.data = {
  title: 'Deine Daten',
  lead: 'Öffne eine eigene Tabelle und sieh deine Messungen in den Experimenten des Kurses. Die Datei bleibt auf diesem Gerät: Nichts wird verschickt, und nichts wird behalten, wenn du die Seite schließt.',
  file: 'CSV-Datei öffnen',
  paste: 'Oder eine Tabelle einfügen',
  pastehow: 'Markiere die Zellen in Excel (mit den Spaltennamen), kopiere sie und füge sie hier ein.',
  use: 'Diese Tabelle verwenden',
  noown: 'Keine Daten zur Hand?',
  howto: 'Wie deine Tabelle aussehen soll',
  how: [
    'Eine Zeile pro Beobachtung, eine Spalte pro Variable und die Namen der Spalten in der ersten Zeile.',
    'Speichere sie als CSV: Wähle in Excel Datei, Speichern unter, CSV. Kommas, Semikolons und Tabulatoren funktionieren alle, und Dezimalkommas auch.',
    'Lass eine Zelle leer oder schreibe NA, wenn ein Wert fehlt.',
    'Hast du dasselbe Individuum mehr als einmal gemessen? Füge eine Spalte hinzu, die sagt, welches Individuum es war.'
  ],
  example: { perch: 'Barsche aus drei Seen', heart: 'Herzfrequenzen von zwölf Zebrafischen', seeds: 'Achtzig keimende Samen' },
  savecsv: 'Diese Tabelle speichern',
  otherdata: 'Andere Daten',
  size: '{n} Zeilen, {k} Spalten',
  peek: 'Tabelle ansehen',
  isnum: 'Zahlen',
  iscat: 'Kategorien',
  peekwhy: 'Wird eine Spalte mit Zahlen für Kategorien gehalten? Dann steht irgendwo eine Zelle mit Text darin.',
  err: {
    short: 'Hier steckt keine Tabelle drin. Es braucht eine Zeile mit Namen und mindestens zwei Zeilen Daten.',
    head: 'Die erste Zeile soll die Namen der Spalten enthalten. Entferne Überschriften über der Tabelle.',
    big: 'Diese Tabelle ist zu groß für diese Seite (höchstens 20 000 Zeilen und 200 Spalten).',
    excel: 'Das ist eine Tabellenkalkulation, keine CSV-Datei. Speichere sie zuerst als CSV (Datei, Speichern unter, CSV) oder kopiere die Zellen und füge sie unten ein.',
    read: 'Diese Datei ließ sich nicht lesen. Du kannst die Tabelle auch unten einfügen.'
  },
  noview: 'Keine der Spalten ist verwendbar: Eine Grafik braucht mindestens eine Spalte mit Zahlen oder zwei Spalten mit Kategorien.',
  ask: 'Was willst du sehen?',
  none: '(keine)',
  lost: '{n} Zeilen sind weggelassen, weil ein Wert fehlt.',
  mind: 'Behalte im Kopf',
  learn: 'Wie es funktioniert',
  toguide: 'Nicht sicher, welcher Test passt? Beantworte ein paar Fragen.',
  count: 'Anzahl',
  mean: 'Mittelwert',
  median: 'Median',
  sd: 'SD',
  nolog: 'Ein Logarithmus braucht Werte über null, also siehst du die ursprünglichen Werte.',
  fewgroups: 'Jede Gruppe braucht mindestens zwei Werte.',
  fewpoints: 'Es gibt zu wenige verschiedene Werte, um daraus etwas zu zeichnen.',
  bar: 'Die Linie zeigt den Mittelwert jeder Gruppe.',
  diff: 'Unterschied in {y}, mit 95%-Intervall',
  dropped: '{n} Gruppen werden nicht gezeigt: Sie enthalten nur einen Wert, oder es sind mehr als acht.',
  yours: 'Deine Daten',
  yoursx: 'Deine Daten: {x}',
  shuffled: 'Dieselben Werte, Etiketten gemischt',
  startshuffle: 'Mische die Etiketten. Spielen die Gruppen keine Rolle, hätte jedes Etikett an jedem Wert hängen können.',
  observed: 'was du gefunden hast',
  farther: 'mindestens so weit von null',
  resample: 'Eine neue Stichprobe, aus deinen eigenen Daten gezogen',
  startboot: 'Ziehe eine neue Stichprobe aus deinen Daten: genauso viele Werte, und jeder darf noch einmal gezogen werden.',
  statof: '{s} von {x}',
  mid95: 'mittlere 95%',
  residkey: 'Links willst du eine formlose Wolke, rechts Punkte entlang der Geraden.',
  emptyrow: 'Eine Zeile oder eine Spalte der Tabelle ist leer.',
  share: 'Anteil von {x}',
  expected: 'Deine Häufigkeiten (und was du ohne Zusammenhang erwarten würdest)',
  chance: 'Wahrscheinlichkeit, dass {y}',
  each: 'ein Individuum (oben: ja, unten: nein)',
  slice: 'Anteil ja in einer Scheibe der Daten',
  curve: 'angepasste Kurve',
  noconv: 'Es lässt sich keine Kurve anpassen: Die beiden Antworten überlappen sich nicht, oder eine davon kommt kaum vor.',
  outside: 'außerhalb deines Bereichs',
  negtime: 'In dieser Spalte stehen negative Zeiten.',
  without: 'Noch nicht: {e}',
  events: 'Ereignisse',
  medtime: 'mediane Zeit',
  all: 'alle',
  notyet: 'nicht erreicht',
  tick: 'Ein kleiner Strich auf einer Kurve ist ein Individuum, das du nicht weiter beobachtet hast, bevor etwas passierte.',
  norepeat: 'Es gibt einen Wert pro Individuum, also wiederholt sich nichts. Wähle „Gruppen vergleichen“.',
  manyid: '{n} Individuen: zu viele, um sie einzeln zu zeichnen. Die Zahlen neben der Grafik stimmen.',
  naive: 'jede Messung zählt',
  honest: 'jedes Individuum zählt',
  k: {
    between: 'Jedes Individuum gehört zu einer Gruppe. Das gemischte Modell vergleicht die Individuen, nicht die Messungen.',
    within: 'Jedes Individuum wurde in beiden Gruppen gemessen. Die Linie verbindet seine beiden Mittelwerte, und der Test nutzt die Unterschiede.',
    mix: 'Manche Individuen kommen in beiden Gruppen vor und andere in einer. Ein gemischtes Modell in R kann das (siehe Code), diese Seite nicht.'
  },
  fewid: 'Es gibt zu wenige Individuen für einen Vergleich.',
  emptycell: 'Jede Kombination der beiden Faktoren braucht mindestens zwei Werte.',
  means: 'Mittelwerte',
  unbalanced: 'Die Kombinationen enthalten nicht gleich viele Werte, also verwendet diese Tabelle Quadratsummen vom Typ II.',
  scree: 'Anteil an der Varianz',
  rest: 'andere',
  loadings: 'Ladungen'
};
LANG.de.work = {
  title: 'Übungen',
  lead: 'Die Zahlen und die Geschichten ändern sich jedes Mal, du kannst also weiterüben. Eine falsche Antwort sagt dir, was schiefgegangen sein könnte.',
  module: 'Modul',
  answers: 'Antworten',
  answer: 'Deine Antwort',
  check: 'Prüfen',
  show: 'Zeig mir die Antwort',
  new: 'Noch eine',
  exp: 'Siehe Experiment {n}',
  score: 'Auf Anhieb richtig: {n}×',
  right: 'Richtig.',
  wrong: 'Noch nicht.',
  number: 'Tippe eine Zahl, mit Punkt oder Komma.'
};
LANG.de.ex = {
  '1.a': {
    t: 'Von Fischen zu Mittelwerten',
    q: 'Die Gewichte der Barsche in einem See haben eine Standardabweichung von {sd} g. Du fängst {n} davon. Wie groß ist der Standardfehler des Mittelwerts?',
    hint: 'Der Standardfehler ist die Standardabweichung geteilt durch die Quadratwurzel der Stichprobengröße.',
    ok: '{sd} / √{n} = {sd} / {root} = {se} g. So stark würde der Mittelwert deines Fangs von einer Ausfahrt zur nächsten schwanken.',
    w: {
      sd: 'Das ist die Streuung der Fische selbst. Ein Mittelwert von {n} Fischen schwankt weniger als einzelne Fische.',
      n: 'Du hast durch {n} geteilt. Die Stichprobengröße gehört unter eine Quadratwurzel.'
    }
  },
  '1.b': {
    t: 'Der Preis der Genauigkeit',
    q: 'Die Standardabweichung ist {sd} g, und du willst einen Standardfehler von {se} g. Wie viele Fische brauchst du?',
    hint: 'Um welchen Faktor muss der Mittelwert stabiler sein als ein einzelner Fisch? Die Stichprobengröße ist das Quadrat dieses Faktors.',
    ok: '{sd} / {se} = {k}, und {k}² = {n} Fische. Doppelt so genau bräuchte viermal so viele.',
    w: {
      root: '{k} ist der Faktor, den du an Genauigkeit gewinnst. An Fischen brauchst du sein Quadrat.',
      twice: 'Die Genauigkeit wächst mit der Quadratwurzel der Stichprobengröße: Quadriere den Faktor, verdopple ihn nicht.'
    }
  },
  '1.c': {
    t: 'Daneben oder wackelig?',
    q: '{s} Was macht das mit den Mittelwerten wiederholter Stichproben?',
    hint: 'Stell dir hundert Stichproben vor. Rücken ihre Mittelwerte gemeinsam zu einem falschen Wert, oder liegen sie weiter auseinander?',
    o: { centre: 'Sie liegen um einen falschen Wert (Verzerrung)', spread: 'Sie liegen weiter auseinander (Rauschen)' },
    w: {
      centre: 'Die Mittelwerte liegen immer noch um die Wahrheit. Sie schwanken nur stärker.',
      spread: 'Jede Stichprobe liegt in derselben Richtung falsch, also rücken die Mittelwerte gemeinsam. Mehr Daten würden nicht helfen.'
    },
    s: {
      scale: 'Deine Waage zeigt für jeden Fisch 20 g zu viel an.',
      small: 'Du hast pro Ausfahrt nur Zeit, vier Fische zu wiegen.',
      net: 'Kleine Fische schlüpfen durch die Maschen deines Netzes.',
      clumsy: 'Du liest das Lineal nachlässig ab, mal zu hoch, mal zu niedrig.',
      reply: 'Du schickst einen Fragebogen an eine zufällige Stichprobe von Bauernhöfen, und meist antworten die zufriedenen.',
      blank: 'Du hast vergessen, die Leerprobe von all deinen Absorbanzen abzuziehen.'
    },
    ok: {
      scale: 'Jeder Mittelwert ist 20 g zu hoch: Die Mitte rückt, und die Streuung bleibt gleich. Mehr Fische zu wiegen ändert daran nichts.',
      small: 'Ein Mittelwert von vier Fischen schwankt stark, aber im Mittel stimmt er. Hier würden mehr Fische helfen.',
      net: 'Die Stichprobe enthält immer zu viele große Fische, also ist jeder Mittelwert zu hoch.',
      clumsy: 'Fehler in beide Richtungen heben sich im Mittel auf. Sie machen jeden Mittelwert ungenauer.',
      reply: 'Wer antwortet, unterscheidet sich von denen, die es nicht tun. Eine größere Stichprobe wiederholt denselben Fehler.',
      blank: 'Jeder Wert ist um gleich viel zu hoch, also auch jeder Mittelwert.'
    }
  },
  '2.a': {
    t: 'Ein Zweig zwischen den Blättern',
    q: 'Du hast {n} Blätter gemessen. Einer der Werte ist ein falsch beschrifteter Zweig. Wie groß ist der Median?',
    hint: 'Bring die Werte zuerst in die richtige Reihenfolge. Der Median ist der mittlere.',
    ok: 'Der Größe nach steht {med} mm in der Mitte. Der Zweig von {out} mm zieht den Mittelwert auf {mean} mm hoch, und der Median merkt nichts.',
    w: {
      mean: 'Das ist der Mittelwert. Der Zweig von {out} mm hat ihn hochgezogen.',
      place: 'Du hast die Mitte der Liste genommen, wie sie dasteht. Bring die Werte zuerst in die richtige Reihenfolge.'
    }
  },
  '2.b': {
    t: 'Ausnahmsweise von Hand',
    q: 'Wie groß ist die Standardabweichung dieser vier Blätter?',
    hint: 'Mittelwert, Abweichungen vom Mittelwert, Quadrate, Summe. Teile durch n − 1 und zieh die Quadratwurzel.',
    ok: 'Der Mittelwert ist {m} mm, und die quadrierten Abweichungen ergeben zusammen {ss}. Geteilt durch n − 1 = 3 gibt das eine Varianz von {v} mm², und die Wurzel daraus ist {sd} mm.',
    w: {
      n: 'Du hast durch 4 geteilt. Der Mittelwert stammt von denselben vier Blättern, also teile durch n − 1 = 3.',
      var: 'Das ist die Varianz, in mm². Zieh die Quadratwurzel, um wieder zu Millimetern zu kommen.',
      ss: 'Das ist die Summe der Quadrate. Teile durch n − 1 und zieh die Quadratwurzel.'
    }
  },
  '2.c': {
    t: 'Welche Zusammenfassung?',
    q: '{s} Wie fasst du diese Daten zusammen?',
    hint: 'Wird es einen langen Schwanz oder Ausreißer geben? Sie ziehen am Mittelwert und an der Standardabweichung.',
    o: { mean: 'Mittelwert und Standardabweichung', median: 'Median und Interquartilsabstand' },
    w: {
      mean: 'Einige große Werte würden den Mittelwert hochziehen, und er würde keinen typischen Fall mehr beschreiben.',
      median: 'Das geht, aber du würdest Information wegwerfen: Diese Daten sind symmetrisch.'
    },
    s: {
      trees: 'Du hast die Höhe von Bäumen in einer Pflanzung gemessen, in der alle im selben Jahr gepflanzt wurden.',
      seeds: 'Du hast in einer wilden Population die Samen pro Frucht gezählt. Die meisten Früchte enthalten wenige, manche sehr viele.',
      wound: 'Du hast notiert, wie viele Tage es dauerte, bis eine Wunde verheilt war. Bei einigen dauerte es Monate.',
      leaves: 'Du hast 200 Blätter gemessen, und das Histogramm ist eine schöne Glocke.',
      genes: 'Du hast die Expression von 500 Genen gemessen. Eine Handvoll davon ist tausendmal lauter als der Rest.',
      scale: 'Du hast dieselbe Probe 40-mal gewogen, um herauszufinden, wie genau deine Waage ist.'
    },
    ok: {
      trees: 'Bäume gleichen Alters schwanken symmetrisch um einen Mittelwert.',
      seeds: 'Zählungen mit langem Schwanz: Der Median sagt, was eine typische Frucht enthält.',
      wound: 'Wartezeiten haben fast immer einen Schwanz nach rechts. Diese wenigen Monate würden den Mittelwert strecken.',
      leaves: 'Bei einer Glockenform erzählen Mittelwert und Standardabweichung die ganze Geschichte.',
      genes: 'Diese wenigen Gene würden den Mittelwert allein bestimmen. Ein Logarithmus wäre auch eine gute Idee.',
      scale: 'Messfehler gehen in beide Richtungen, also sind die Werte symmetrisch.'
    }
  },
  '2.d': {
    t: 'Lies den Schwanz',
    q: 'Wo erwartest du in diesem Histogramm den Mittelwert?',
    hint: 'Der Mittelwert ist der Punkt, an dem das Histogramm im Gleichgewicht wäre.',
    x: 'Messwert',
    o: { above: 'Über dem Median', same: 'Etwa gleich dem Median', below: 'Unter dem Median' },
    ok: {
      above: 'Der Schwanz rechts zieht den Mittelwert hoch. Der Median zählt nur, wie viele Werte auf jeder Seite liegen.',
      same: 'Ohne Schwanz auf einer der Seiten teilen sich Mittelwert und Median die Mitte.',
      below: 'Der Schwanz links zieht den Mittelwert hinunter. Der Median zählt nur, wie viele Werte auf jeder Seite liegen.'
    },
    w: {
      above: 'Rechts gibt es keinen langen Schwanz, der den Mittelwert hochziehen könnte.',
      same: 'Sieh dir beide Seiten an: Ein Schwanz ist länger als der andere, und er zieht am Mittelwert.',
      below: 'Links gibt es keinen langen Schwanz, der den Mittelwert hinunterziehen könnte.'
    }
  },
  '3.a': {
    t: 'Rate die Korrelation',
    q: 'Welche Korrelation gehört zu dieser Wolke?',
    hint: 'Zuerst die Richtung, dann, wie eng die Punkte einer Geraden folgen. Wie steil die Gerade ist, spielt keine Rolle.',
    ok: 'r = {r}. Das Vorzeichen gibt die Richtung an, die Zahl sagt, wie eng die Punkte einer Geraden folgen.',
    w: {
      sign: 'Achte auf die Richtung: Steigt oder fällt y, wenn x steigt?',
      loose: 'Die Punkte folgen einer Geraden viel enger als das.',
      tight: 'Bei einem so hohen Wert lägen die Punkte fast auf einer Geraden.',
      zero: 'In dieser Wolke steckt eine Richtung. Bei r = 0 könntest du nicht sagen, ob sie steigt oder fällt.'
    }
  },
  '3.b': {
    t: 'Wer steckt dahinter?',
    q: '{s} Das eine verursacht nicht das andere. Was könnte hinter beidem stecken?',
    hint: 'Such etwas, das beides beeinflusst.',
    o: {
      smoke: 'Rauchen',
      warm: 'Warmes Wetter',
      age: 'Alter',
      rural: 'Wie ländlich eine Region ist',
      size: 'Die Größe des Ereignisses',
      ill: 'Wie krank die Erkrankten waren'
    },
    w: {
      smoke: 'Würde Rauchen beides verändern?',
      warm: 'Würde das Wetter beides verändern?',
      age: 'Würde das Alter beides verändern?',
      rural: 'Würde es für beides eine Rolle spielen, ob es auf dem Land geschieht?',
      size: 'Welches Ereignis wäre das?',
      ill: 'Welche Erkrankten wären das?'
    },
    s: {
      coffee: 'Menschen, die viel Kaffee trinken, bekommen häufiger Lungenkrebs.',
      ice: 'In Wochen, in denen viel Eis verkauft wird, ertrinken mehr Menschen.',
      shoes: 'Kinder mit größeren Füßen lesen besser.',
      storks: 'Regionen mit mehr Störchen haben mehr Geburten.',
      fire: 'Je mehr Feuerwehrleute zu einem Brand kommen, desto größer der Schaden.',
      drug: 'Erkrankte, die das neue Medikament bekamen, starben häufiger als die anderen.'
    },
    ok: {
      coffee: 'Wer rauchte, trank mehr Kaffee. Vergleiche nur unter Rauchenden und nur unter Nichtrauchenden, und der Zusammenhang verschwindet fast.',
      ice: 'An warmen Tagen essen Menschen Eis und gehen schwimmen.',
      shoes: 'Ältere Kinder haben größere Füße, und sie sind länger zur Schule gegangen.',
      storks: 'Auf dem Land gibt es mehr Störche, und die Familien sind größer.',
      fire: 'Ein großer Brand bringt viele Feuerwehrleute her und richtet viel Schaden an.',
      drug: 'Das Medikament bekamen diejenigen, denen es am schlechtesten ging. Deshalb testet man Medikamente mit einer Zuteilung nach dem Los.'
    }
  },
  '3.c': {
    t: 'Was erlaubt dir, „weil“ zu sagen?',
    q: '{s} Was würde dir erlauben zu sagen, dass {x} die Ursache für {y} ist?',
    hint: 'Was davon stellt sicher, dass sich die Gruppen sonst in nichts systematisch unterscheiden?',
    s: {
      coral: 'Riffe mit mehr lebenden Korallen haben mehr Fischarten.',
      coralx: 'die Korallenbedeckung',
      coraly: 'die Artenzahl',
      nitrogen: 'Pflanzen mit mehr Stickstoff in den Blättern wachsen schneller.',
      nitrogenx: 'Stickstoff',
      nitrogeny: 'das Wachstum',
      sleep: 'Mäuse, die länger schlafen, lernen schneller.',
      sleepx: 'Schlaf',
      sleepy: 'das Lernen'
    },
    o: {
      assign: 'Auslosen, wer mehr davon bekommt, und dann den Unterschied messen',
      more: 'Viel mehr Fälle beobachten',
      adjust: 'Für alle anderen gemessenen Variablen korrigieren',
      precise: 'Beides mit besseren Instrumenten messen'
    },
    ok: 'Entscheidet das Los, verteilt sich alles andere gleichmäßig auf die Gruppen, auch das, woran du nie gedacht hast. Dann bleiben nur der Zufall und {x}.',
    w: {
      more: 'Mehr Fälle machen die Korrelation sicherer, nicht ihre Erklärung.',
      adjust: 'Das hilft, aber nur für das, was du gemessen hast. Woran du nicht gedacht hast, bleibt drin.',
      precise: 'Du würdest die Korrelation genauer kennen und immer noch nicht wissen, woher sie kommt.'
    }
  },
  '4.a': {
    t: 'Bau das Intervall',
    q: 'Du hast {n} Fische gewogen: ein Mittelwert von {m} g und eine Standardabweichung von {sd} g. Wie hoch ist die obere Grenze des 95%-Konfidenzintervalls? (Nimm 2 als Faktor.)',
    hint: 'Zuerst der Standardfehler, SD / √n. Das Intervall reicht von zwei davon unter dem Mittelwert bis zwei darüber.',
    ok: 'Der Standardfehler ist {sd} / √{n} = {se} g. Das Intervall reicht von {low} bis {up} g.',
    w: {
      sd: 'Du hast die Standardabweichung genommen. Sie beschreibt die Fische; für den Mittelwert brauchst du den Standardfehler.',
      low: 'Das ist die untere Grenze.',
      once: 'Du hast einen Standardfehler addiert. Für 95% brauchst du etwa zwei.',
      half: 'Das ist die halbe Breite des Intervalls. Addiere sie zum Mittelwert.'
    }
  },
  '4.b': {
    t: 'Sag es richtig',
    q: 'Mit Dünger werden Pflanzen höher: Das 95%-Konfidenzintervall für den Unterschied reicht von {lo} bis {hi} cm. Welcher Satz stimmt?',
    hint: 'Die 95% gehören zur Methode, die Intervalle macht, nicht zu diesem einen Intervall.',
    o: {
      method: 'Diese Methode fängt den wahren Unterschied in 95% aller Studien',
      prob: 'Mit 95% Wahrscheinlichkeit liegt der wahre Unterschied zwischen {lo} und {hi} cm',
      plants: '95% der Pflanzen werden zwischen {lo} und {hi} cm höher',
      repeat: 'In 95% neuer Studien wird der Unterschied zwischen {lo} und {hi} cm liegen'
    },
    ok: 'Der wahre Unterschied steht fest und springt nicht umher. Was sich von Studie zu Studie ändert, ist das Intervall, und 95% dieser Intervalle enthalten die Wahrheit.',
    w: {
      prob: 'Verlockend, und fast alle sagen es so. Aber der wahre Unterschied ist eine feste Zahl: Er liegt in diesem Intervall oder nicht.',
      plants: 'Beim Intervall geht es um den mittleren Unterschied, nicht um einzelne Pflanzen. Die schwanken viel stärker.',
      repeat: 'Eine neue Studie hat auch ihren eigenen Fehler, also fällt ihr Ergebnis häufiger als so aus diesem Intervall heraus.'
    }
  },
  '4.c': {
    t: 'Echt und auch relevant?',
    q: 'Ein Unterschied von {m} cm oder mehr wäre in der Praxis von Bedeutung. Das 95%-Intervall reicht von {a} bis {b} cm. Was schließt du daraus?',
    hint: 'Vergleiche das Intervall mit zwei Werten: mit null und mit {m} cm.',
    x: 'Unterschied (cm)',
    rel: 'relevant',
    o: {
      big: 'Es gibt einen Unterschied, und er ist groß genug, um zu zählen',
      small: 'Es gibt einen Unterschied, aber er ist zu klein, um zu zählen',
      open: 'Das lässt sich noch nicht sagen: Es braucht mehr Daten',
      none: 'Wenn es einen Unterschied gibt, ist er zu klein, um zu zählen'
    },
    ok: {
      big: 'Das ganze Intervall liegt über {m} cm. Selbst der kleinste Wert würde zählen.',
      small: 'Das Intervall schließt null aus, also ist der Unterschied signifikant. Aber es bleibt unter {m} cm: echt und unwichtig.',
      open: 'Null ist noch möglich, ein relevanter Unterschied auch. „Nicht signifikant“ ist nicht dasselbe wie „kein Effekt“.',
      none: 'Null ist möglich, und alles jenseits von {m} cm ist ausgeschlossen. So zeigst du, dass etwas keine Rolle spielt.'
    },
    w: {
      big: 'Liegt das ganze Intervall über {m} cm?',
      small: 'Für diesen Schluss muss null außerhalb des Intervalls liegen und {m} cm darüber.',
      open: 'Das Intervall schließt eines von beiden durchaus aus: null oder einen relevanten Unterschied.',
      none: 'Für diesen Schluss muss null im Intervall liegen und {m} cm außerhalb.'
    }
  },
  '4.d': {
    t: 'Der halbe Effekt',
    q: 'Um einen Unterschied von {d} cm zu finden (SD {sd} cm, Teststärke 80%), brauchst du {n} Pflanzen pro Gruppe. Wie viele brauchst du etwa für einen Unterschied von {h} cm?',
    hint: 'Die Stichprobengröße hängt vom Quadrat des Effekts ab.',
    ok: 'Etwa viermal so viele: {n4} pro Gruppe. Der halbe Effekt kostet viermal so viele Pflanzen, deshalb sind kleine Effekte so teuer.',
    w: {
      twice: 'Verdoppeln reicht nicht. Der Effekt zählt im Quadrat.',
      half: 'Ein kleinerer Effekt ist schwerer zu finden, also brauchst du mehr Pflanzen.',
      same: 'Mit derselben Anzahl würde deine Teststärke weit unter 80% fallen.'
    }
  },
  '5.a': {
    t: 'Nenne den Test',
    q: '{s} Welche Methode wählst du?',
    hint: 'Ein Vergleich, ein Zusammenhang oder Häufigkeiten in Kategorien? Wie viele Gruppen? Und stammen die Werte von denselben Individuen?',
    s: {
      wings: 'Du vergleichst die Flügellänge von 20 männlichen und 20 weiblichen Sperlingen. Die Werte sehen normal aus.',
      patients: 'Du misst bei zehn Erkrankten ein Enzym, vor und nach einer Behandlung. Die Veränderungen sehen normal aus.',
      temps: 'Du hältst je 60 Larven bei drei Temperaturen und zählst, wie viele überleben.',
      soil: 'Du willst wissen, um wie viel die Pflanzenhöhe mit jedem zusätzlichen Gramm Stickstoff im Boden steigt.',
      mites: 'Du zählst Milben auf 14 Hühnern von einem Hof und 14 von einem anderen. Einige Hühner sind übersät davon.',
      diets: 'Du gibst vier Gruppen von 15 Fischen vier verschiedene Futtersorten und vergleichst ihr Wachstum. Die Werte sehen normal aus.',
      larvae: 'Du vergleichst das Gewicht von Larven auf drei Wirtspflanzen, zehn pro Pflanze. In jeder Gruppe gibt es ein paar Riesen.',
      sides: 'Du behandelst das linke Blatt von 16 Pflanzen mit einem Hormon und das rechte Blatt derselben Pflanzen mit Wasser. Die Unterschiede sehen normal aus.',
      moss: 'Du notierst für 120 Bäume, ob Moos auf ihnen wächst und ob sie in einem Tal oder an einem Hang stehen.',
      width: 'Du vergleichst die Schalenbreite von 25 Muscheln aus dem Hafen mit 25 aus dem offenen Meer. Die Werte sehen normal aus.'
    },
    ok: {
      wings: 'Zwei getrennte Gruppen mit einer annähernd normalen Messung: der t-Test für zwei Stichproben.',
      patients: 'Zweimal dieselben zehn Erkrankten: der gepaarte t-Test, auf den Veränderungen.',
      temps: 'Du zählst Larven in Kategorien (lebendig oder tot, drei Temperaturen): der Chi-Quadrat-Test.',
      soil: '„Um wie viel“ fragt nach einer Steigung: Regression.',
      mites: 'Zwei Gruppen mit einigen extremen Zählungen: der Mann-Whitney-Test auf den Rängen. (Ein Modell für Zählungen würde dir noch mehr sagen.)',
      diets: 'Vier Gruppen mit einer normalen Messung: ANOVA, und Tukey, um herauszufinden, welche Futtersorten sich unterscheiden.',
      larvae: 'Drei Gruppen mit Ausreißern: der Kruskal-Wallis-Test, gefolgt von korrigierten Paaren.',
      sides: 'Beide Blätter hängen an derselben Pflanze, sie bilden also ein Paar: der gepaarte t-Test.',
      moss: 'Zwei Kategorien, pro Baum gezählt: der Chi-Quadrat-Test.',
      width: 'Zwei getrennte Gruppen mit einer annähernd normalen Messung: der t-Test für zwei Stichproben.'
    },
    w: {
      T: 'Dieser Test vergleicht die Mittelwerte zweier getrennter Gruppen mit annähernd normalen Werten.',
      PT: 'Dieser Test braucht Paare: dasselbe Individuum, zweimal gemessen.',
      MW: 'Dieser Test vergleicht zwei getrennte Gruppen über ihre Ränge, für schiefe Daten.',
      ANOVA: 'Das ist für drei oder mehr Gruppen mit annähernd normalen Messungen.',
      KW: 'Das ist für drei oder mehr Gruppen mit schiefen Daten oder Ausreißern.',
      CHI: 'Dieser Test braucht Häufigkeiten in Kategorien, keine Messungen.',
      REG: 'Das ist dafür, wie sich eine gemessene Variable mit einer anderen ändert.',
      PEARSON: 'Das sagt dir, wie stark zwei gemessene Variablen miteinander einhergehen, und sonst nichts.'
    }
  },
  '5.b': {
    t: 'Wie viele sind es wirklich?',
    q: '{s}: {c} insgesamt, mit je {f} Messungen. Der Artikel gibt n = {t} an. Wie viele unabhängige Individuen gibt es?',
    hint: 'Wie viele hätten anders ausfallen können, unabhängig voneinander?',
    s: {
      coral: 'Eine Studie zum Korallenwachstum verfolgte Kolonien',
      leaves: 'Eine Studie zu Blattschäden untersuchte Eichen',
      cells: 'Eine Studie zur Zellgröße verwendete Mäuse'
    },
    ok: 'n = {c}. Messungen an demselben Individuum ähneln einander. Sie machen seinen Wert genauer, fügen aber keine Individuen hinzu.',
    w: { all: 'Das sagt der Artikel. Aber Messungen an demselben Individuum sind nicht unabhängig.', per: 'Das ist die Zahl der Messungen an jedem Individuum.' }
  },
  '5.c': {
    t: 'Zu schön, um wahr zu sein',
    q: 'Jemand zählt {f} fast identische Messungen pro Tier als {f} Tiere. Um welchen Faktor ist der Standardfehler zu klein?',
    hint: 'Der Standardfehler enthält die Quadratwurzel aus n.',
    ok: 'Um √{f} = {r}. Die Intervalle werden {r}-mal zu schmal, und p-Werte werden viel zu klein.',
    w: { f: 'n ist {f}-mal zu groß, aber der Standardfehler enthält die Quadratwurzel daraus.', half: 'Nicht die Hälfte: die Quadratwurzel.' }
  },
  '5.d': {
    t: 'Was würdest du erwarten?',
    q: 'Du hast {a} violette Blüten in der Sonne gefunden. Wie viele würdest du dort erwarten, wenn Farbe und Standort nichts miteinander zu tun hätten?',
    hint: 'Zeilensumme × Spaltensumme / Gesamtsumme.',
    c0: 'violett',
    c1: 'weiß',
    r0: 'sonnig',
    r1: 'schattig',
    tot: 'Summe',
    ok: '{r1} × {c1} / {N} = {e}. Der Chi-Quadrat-Test zählt zusammen, wie weit alle Zellen von solchen Erwartungen entfernt sind.',
    w: {
      seen: 'Das ist, was du gefunden hast. Was würdest du ohne Zusammenhang erwarten?',
      quarter: 'Das würde stimmen, wenn beide Zeilen und beide Spalten dieselbe Summe hätten.'
    }
  },
  '6.a': {
    t: 'Vorhersagen',
    q: 'Für eine Fischart: Eier = {a} + {b} × Länge (cm). Wie viele Eier erwartest du von einem Fisch von {x} cm?',
    hint: 'Setze die Länge ein und vergiss den Achsenabschnitt nicht.',
    ok: '{a} + {b} × {x} = {y} Eier, im Mittel für Fische dieser Länge.',
    w: { noint: 'Du hast den Achsenabschnitt von {a} weggelassen.', plus: 'Achte auf das Vorzeichen des Achsenabschnitts.' }
  },
  '6.b': {
    t: 'Was die Steigung sagt',
    q: 'Für eine Fischart: Eier = {a} + {b} × Länge (cm). Wie viele Eier mehr erwartest du von einem Fisch von {z} cm als von einem von {x} cm?',
    hint: 'Die Steigung ist der Unterschied pro Zentimeter. Der Achsenabschnitt fällt weg.',
    ok: '{d} cm × {b} Eier pro cm = {y} Eier mehr.',
    w: { one: 'Das ist der Unterschied für einen Zentimeter.', whole: 'Das ist die Zahl für den größeren Fisch selbst, nicht der Unterschied.' }
  },
  '6.c': {
    t: 'Lies die Residuen',
    q: 'Du hast eine Gerade angepasst. Was sagen dir die Residuen?',
    hint: 'Such nach einer Form: Krümmt sich die Wolke, oder wird sie breiter?',
    o: { fine: 'Nichts fällt auf: Die Gerade genügt', curve: 'Der Zusammenhang ist keine Gerade', fan: 'Die Streuung ist nicht überall gleich' },
    ok: {
      fine: 'Eine formlose Wolke, überall gleich breit. Darauf hoffst du.',
      curve: 'Die Residuen sind an beiden Enden positiv und in der Mitte negativ: Die Gerade verfehlt eine Krümmung.',
      fan: 'Die Wolke öffnet sich wie ein Fächer. Die Gerade mag stimmen, ihre Intervalle aber nicht. Ein Logarithmus hilft oft.'
    },
    w: {
      fine: 'In dieser Wolke steckt eine Form. Folge ihr von links nach rechts.',
      curve: 'Die Wolke krümmt sich nicht: Ihre Mitte bleibt nahe null.',
      fan: 'Die Wolke ist links und rechts etwa gleich breit.'
    }
  },
  '6.d': {
    t: 'Zurück von der Absorbanz',
    q: 'Deine Eichgerade ist: Absorbanz = {b0} + {b1} × Konzentration. Deine unbekannte Probe ergibt {A}. Wie hoch ist ihre Konzentration?',
    hint: 'Dreh die Gleichung um: Zieh den Achsenabschnitt ab und teile durch die Steigung.',
    ok: '({A} − {b0}) / {b1} = {c} mg/ml. Das gilt nur im Bereich deiner Standards.',
    w: {
      blank: 'Du hast vergessen, die Leerprobe abzuziehen, den Achsenabschnitt von {b0}.',
      forward: 'Du hast die Absorbanz als Konzentration eingesetzt. Dreh die Gleichung um.'
    }
  },
  '7.a': {
    t: 'Zähle die Phantome',
    q: 'Du testest {m} Gene auf dem 5%-Niveau. In Wirklichkeit bewirkt kein einziges etwas. Wie viele signifikante Ergebnisse erwartest du?',
    hint: 'Jeder Test löst in 5% der Fälle einen Fehlalarm aus.',
    ok: '5% von {m} sind {e}. Sie sind alle falsch, und sie sehen alle wie Entdeckungen aus.',
    w: {
      none: 'Schön wäre es. Jeder Test löst in 5% der Fälle einen Fehlalarm aus.',
      one: 'Einer ist bei so vielen Tests viel zu optimistisch.',
      right: 'Das sind die Tests, die zu Recht still bleiben.'
    }
  },
  '7.b': {
    t: 'Mindestens einer',
    q: 'Du machst {m} unabhängige Tests auf dem 5%-Niveau, und es ist nichts los. Wie groß ist die Wahrscheinlichkeit für mindestens einen Fehlalarm?',
    hint: 'Berechne zuerst die Wahrscheinlichkeit, dass alle still bleiben: 0,95 hoch {m}.',
    ok: 'Die Wahrscheinlichkeit, dass alle {m} still bleiben, ist 0,95 hoch {m}, also {none}%. Die Wahrscheinlichkeit für mindestens einen Fehlalarm ist damit {p}%.',
    w: {
      sum: 'Du hast die Wahrscheinlichkeiten addiert. Das passt ungefähr bei wenigen Tests und kann bei vielen über 100% hinausgehen.',
      five: 'Das ist die Wahrscheinlichkeit für einen einzelnen Test.',
      none: 'Das ist die Wahrscheinlichkeit für gar keinen Fehlalarm.'
    }
  },
  '7.c': {
    t: 'Streng',
    q: 'Du hast {m} Tests gemacht, mit diesen p-Werten. Wie viele bleiben nach der Bonferroni-Korrektur signifikant (Gesamtniveau 5%)?',
    hint: 'Teile 0,05 durch die Zahl der Tests und vergleiche jeden p-Wert damit.',
    ok: 'Die Grenze ist 0,05 / {m} = {lim}. Anzahl der p-Werte darunter: {b}.',
    w: { raw: 'Das ist die Anzahl unter 0,05, ganz ohne Korrektur.' }
  },
  '7.d': {
    t: 'Eine Liste mit ein paar Fehlern',
    q: 'Du hast {m} Tests gemacht, mit diesen p-Werten, der Größe nach. Wie viele bleiben mit der Methode von Benjamini und Hochberg (False Discovery Rate 5%)?',
    hint: 'Vergleiche den ersten p-Wert mit 0,005, den zweiten mit 0,010, den dritten mit 0,015 und so weiter. Such den letzten, der unter seiner Grenze bleibt. Alles bis dahin zählt.',
    ok: 'Nummer {h} in der Liste ist der letzte unter seiner Grenze ({at} gegen {lim}). Also bleiben die ersten {h}: mehr als mit Bonferroni, weil du in Kauf nimmst, dass etwa 5% deiner Liste falsch sein können.',
    w: { raw: 'Das ist die Anzahl unter 0,05, ganz ohne Korrektur.', bonf: 'Das ist, was Bonferroni übrig lässt. Diese Methode ist weniger streng.' }
  },
  '7.e': {
    t: 'Was ging hier schief?',
    q: '{s} Welche Falle ist das?',
    hint: 'Geht es darum, was berichtet wurde, wann die Idee kam, wie die Grafik aussieht, wann die Studie aufhörte oder was „nicht signifikant“ bedeutet?',
    o: {
      select: 'Nur berichten, was geklappt hat',
      hark: 'Eine Idee aus den Daten so darstellen, als wäre sie zuerst da gewesen',
      axis: 'Eine Grafik, die übertreibt',
      absence: '„Nicht signifikant“ für „kein Effekt“ halten',
      peek: 'Unterwegs testen und im günstigen Moment aufhören'
    },
    s: {
      three: 'Ein Artikel berichtet drei signifikante Variablen. Der Anhang erwähnt, dass fünfzehn gemessen wurden.',
      story: 'Beim Stöbern in den Daten fällt dir auf, dass nur die Weibchen reagieren. Im Artikel schreibst du: „Wir erwarteten, dass Weibchen reagieren würden.“',
      bar: 'Ein Balkendiagramm beginnt bei 98 statt bei 0, und ein Balken sieht dreimal so hoch aus wie der andere.',
      none: '„Der Wirkstoff hat keinen Effekt auf den Blutdruck (p = 0,40, sechs Tiere pro Gruppe).“',
      dual: 'Zwei Linien in einer Grafik laufen schön parallel. Jede hat ihre eigene Achse, so lange gewählt, bis es gut aussah.',
      stop: 'Du testest nach 10, 15 und 20 Tieren und hörst auf, sobald p unter 0,05 fällt.',
      group: 'In der ganzen Studie kam nichts heraus, wohl aber bei Rauchenden über sechzig. Die Einleitung handelt jetzt von Rauchenden über sechzig.',
      six: '„Beide Populationen sind identisch, denn der Unterschied war nicht signifikant (n = 8).“'
    },
    ok: {
      three: 'Bei fünfzehn Variablen ist ein Fehlalarm wahrscheinlicher als keiner. Berichte alle fünfzehn und korrigiere dafür.',
      story: 'Die Daten haben dir die Idee geliefert, also können sie sie nicht auch noch testen. Nenne es explorativ und teste es an neuen Tieren.',
      bar: 'Balken liest man an ihrer Länge ab, also beginnen sie bei null.',
      none: 'Sechs Tiere pro Gruppe können einen großen Effekt übersehen. Gib das Intervall an: Es zeigt, was noch möglich ist.',
      dual: 'Mit zwei Achsen kannst du alles parallel laufen lassen. Zeichne zwei Grafiken oder die eine Variable gegen die andere.',
      stop: 'Jedes Hinsehen ist eine weitere Chance auf einen Fehlalarm. Lege die Zahl der Tiere vorher fest.',
      group: 'Wer lange genug sucht, findet immer eine Untergruppe, die etwas hergibt. Es ist eine Idee für eine nächste Studie.',
      six: 'Mit acht pro Gruppe findest du nur große Unterschiede. Das Intervall zeigt, wie groß ein Unterschied noch sein kann.'
    },
    w: {
      select: 'Hier wurde nichts im Bericht weggelassen.',
      hark: 'Das Problem ist nicht, wann die Idee kam.',
      axis: 'Mit einer Grafik ist hier alles in Ordnung.',
      absence: 'Niemand schließt hier, dass es keinen Effekt gibt.',
      peek: 'Es steht nicht da, dass unterwegs getestet wurde.'
    }
  },
  '8.a': {
    t: 'Was nun?',
    q: '{s} Was ist dein nächster Schritt?',
    hint: 'Frage, Versuchsplan, hinsehen, prüfen, testen, deuten, erzählen.',
    o: {
      hyp: 'Eine überprüfbare Hypothese daraus machen',
      design: 'Den Versuchsplan und die Zahl der Individuen festlegen',
      look: 'Die Daten zeichnen',
      assume: 'Die Voraussetzungen des Tests prüfen',
      interpret: 'Die Größe des Effekts und sein Intervall ansehen',
      report: 'Aufschreiben, was du gefunden hast, auch was unsicher bleibt'
    },
    s: {
      idea: 'Du hast das Gefühl, dass dieser Dünger „etwas macht“.',
      hyp: 'Du erwartest, dass sich die mittlere Höhe zwischen gedüngten Pflanzen und Kontrollen unterscheidet.',
      data: 'Die letzte Pflanze ist gemessen, und die Tabelle ist vollständig.',
      looked: 'Du hast deine Daten gezeichnet, und du weißt, welchen Test du geplant hast.',
      test: 'Der Test ergibt p = 0,003.',
      result: 'Du weißt, wie groß der Unterschied ist, wie unsicher er ist und ob er im Anbau zählt.'
    },
    ok: {
      idea: 'Welche Variable, an welchen Pflanzen, verglichen womit? Ohne das kannst du nichts planen.',
      hyp: 'Wie viele Pflanzen, wie teilst du die Behandlungen zu, was ist die unabhängige Einheit? Das ist der letzte Moment, in dem du das noch ändern kannst.',
      data: 'Sieh zuerst hin: Tippfehler, Ausreißer, Schiefe. Ein Test sieht nichts davon.',
      looked: 'Lassen die Residuen es zu? Prüfst du erst nach dem p-Wert, gerätst du in Versuchung.',
      test: 'p sagt dir, dass der Zufall eine unwahrscheinliche Erklärung ist. Es sagt nicht, ob der Unterschied zählt.',
      result: 'Effekt, Intervall, Versuchsplan und was du nicht gefunden hast. Und leg die Daten und den Code dazu.'
    },
    w: {
      hyp: 'Das hast du schon, oder du hättest es längst haben sollen.',
      design: 'Das kommt vor der ersten Messung und nach der Hypothese.',
      look: 'Es gibt noch nichts zu zeichnen, oder du hast es schon getan.',
      assume: 'Das kommt zwischen dem Ansehen der Daten und dem Lesen des p-Werts.',
      interpret: 'Dafür brauchst du zuerst ein Ergebnis.',
      report: 'So weit bist du noch nicht.'
    }
  },
  '8.b': {
    t: 'Wie groß ist es?',
    q: 'Die Kontrollen wiegen im Mittel {c} g, die behandelten Pflanzen {t} g. Um wie viel Prozent sind die behandelten Pflanzen schwerer?',
    hint: 'Teile den Unterschied durch den Mittelwert der Kontrollen.',
    ok: 'Der Unterschied ist {d} g, und {d} / {c} = {q}%. Damit lässt sich im Anbau mehr anfangen als mit einem p-Wert.',
    w: {
      diff: 'Das ist der Unterschied in Gramm. Vergleiche ihn mit den Kontrollen.',
      other: 'Du hast durch die behandelten Pflanzen geteilt. Die Kontrollen sind der Bezug.',
      ratio: 'Das ist ihr Gewicht in Prozent der Kontrollen. Wie viel kommt dazu?'
    }
  },
  '8.c': {
    t: 'Der ehrliche Satz',
    q: 'Mit {n} Pflanzen pro Gruppe findest du einen Unterschied von {m} g (95%-Intervall {lo} bis {hi} g, p = {p}). Was schreibst du?',
    hint: 'Welche Werte sind laut Intervall noch möglich?',
    o: {
      open: 'Wir konnten keinen Unterschied zeigen; alles zwischen {lo} und {hi} g ist noch möglich',
      none: 'Die Behandlung hat keinen Effekt',
      trend: 'Es gibt einen klaren Trend zu einem Effekt',
      same: 'Die beiden Gruppen sind gleich (p = {p})'
    },
    ok: 'Du sagst, was du gefunden hast und was möglich bleibt. Beim Lesen wird klar, dass diese kleine Studie es nicht entscheiden konnte.',
    w: {
      none: 'Das Intervall enthält auch beträchtliche Effekte. Die hast du nicht ausgeschlossen.',
      trend: 'Einen p-Wert von {p} erzeugt der Zufall ständig. Ein Trend steckt da nicht drin.',
      same: 'Ein hoher p-Wert beweist keine Gleichheit. Er sagt nur, dass du keinen Unterschied zeigen konntest.'
    }
  },
  '9.a': {
    t: 'Finde die LD50',
    q: 'Für Zellen unter einem Gift: Log-Odds des Überlebens = {b0} − {b1} × Dosis (mg/l). Bei welcher Dosis überlebt die Hälfte?',
    unit: 'mg/l',
    hint: 'Bei einer Wahrscheinlichkeit von einem Halb sind die Odds 1 und die Log-Odds 0. Für welche Dosis ergibt die Gleichung null?',
    ok: '{b0} − {b1} × Dosis = 0, also ist die Dosis {b0} / {b1} = {x} mg/l.',
    w: {
      sign: 'Richtige Größe, falsches Vorzeichen: Eine Dosis kann nicht negativ sein.',
      turned: 'Du hast verkehrt herum geteilt.',
      int: 'Das ist der Achsenabschnitt: die Log-Odds bei Dosis null.'
    }
  },
  '9.b': {
    t: 'Von Log-Odds zur Wahrscheinlichkeit',
    q: 'Für Zellen unter einem Gift: Log-Odds des Überlebens = {b0} − {b1} × Dosis. Wie groß ist die Wahrscheinlichkeit, bei Dosis {d} zu überleben? (Zwischen 0 und 1.)',
    hint: 'Zuerst die Log-Odds e. Dann ist die Wahrscheinlichkeit 1 / (1 + exp(−e)).',
    ok: 'Die Log-Odds sind {e}, die Odds sind exp({e}) = {o}, und die Wahrscheinlichkeit ist Odds / (1 + Odds) = {p}. In R: type = "response".',
    w: {
      log: 'Das sind die Log-Odds. Die liefert dir auch predict(), wenn du type = "response" vergisst.',
      odds: 'Das sind die Odds. Teile sie durch 1 + Odds.',
      pct: 'Richtig, aber in Prozent. Gib es als Zahl zwischen 0 und 1 an.'
    }
  },
  '9.c': {
    t: 'So viele Male so viel',
    q: 'In einer Poisson-Regression ist der Koeffizient für das Mutagen {b}. Um wie viel Prozent steigt die Zahl der Mutationen?',
    hint: 'Der Koeffizient ist ein Logarithmus. Wie groß ist exp({b})?',
    ok: 'exp({b}) = {r}: {r}-mal so viele Mutationen, also {q}% mehr.',
    w: {
      raw: 'Du hast den Koeffizienten als Prozentsatz gelesen. Er steht auf einer logarithmischen Skala.',
      ratio: 'Das ist die neue Zahl in Prozent der alten. Wie viel kommt dazu?',
      plain: 'Das ist das Ratenverhältnis. Wie viel Prozent kommen damit dazu?'
    }
  },
  '9.d': {
    t: 'Welche Familie?',
    q: '{s} Welches Modell wählst du?',
    hint: 'Ja oder nein, eine Anzahl oder eine Messung? Und wenn es eine Anzahl ist: Schwankt sie stärker als ihr Mittelwert?',
    o: { bin: 'Binomial (logistische Regression)', pois: 'Poisson', nb: 'Negativ binomial', gauss: 'Normal (gewöhnliche Regression)' },
    s: {
      eggs: 'Du notierst, wie viele Eier in jedem Gelege schlüpfen.',
      plate: 'Du zählst die Kolonien auf Platten aus einer gut gemischten Suspension. Die Varianz ist gleich dem Mittelwert.',
      site: 'Du notierst an 80 Standorten, ob eine Käferart dort vorkommt.',
      reads: 'Du zählst die Sequenzier-Reads pro Gen bei verschiedenen Tieren. Die Varianz ist zehnmal so groß wie der Mittelwert.',
      mass: 'Du wiegst Keimlinge bei verschiedenen Temperaturen, und die Residuen sehen normal aus.',
      lice: 'Du zählst die Läuse pro Fisch. Die meisten haben keine, ein paar haben fünfzig.',
      decay: 'Du zählst die Impulse einer radioaktiven Quelle pro Minute, in verschiedenen Abständen.',
      enzyme: 'Du misst die Geschwindigkeit eines Enzyms bei verschiedenen pH-Werten, mit überall gleicher Streuung.'
    },
    ok: {
      eggs: 'So viele von so vielen: binomial, mit geschlüpft und nicht geschlüpft.',
      plate: 'Zählungen unabhängiger Ereignisse, mit einer Varianz gleich dem Mittelwert: Poisson.',
      site: 'Vorhanden oder nicht ist ja oder nein: binomial.',
      reads: 'Zählungen, die viel stärker schwanken als ihr Mittelwert: negativ binomial. Poisson würde überall „Effekte“ finden.',
      mass: 'Eine Messung mit normalen Residuen: gewöhnliche Regression.',
      lice: 'Parasiten sitzen gehäuft auf wenigen Wirten. Solche Zählungen brauchen das negativ binomiale Modell.',
      decay: 'Impulse kommen unabhängig voneinander: Poisson.',
      enzyme: 'Eine Messung mit gleicher Streuung: gewöhnliche Regression, mit einer Kurve, wenn nötig.'
    },
    w: {
      bin: 'Das ist für ja oder nein oder für so viele von so vielen.',
      pois: 'Das ist für Zählungen, deren Varianz etwa gleich ihrem Mittelwert ist.',
      nb: 'Das ist für Zählungen, die stärker schwanken als ihr Mittelwert.',
      gauss: 'Das ist für Messungen mit normalen Residuen und gleicher Streuung.'
    }
  },
  '10.a': {
    t: 'Finde das wahre n',
    q: 'Du vergleichst zwei Bedingungen, mit je {b} Mäusen. Du misst {k} Gene, und du misst jede Probe {t}-mal. Das ergibt {tot} Werte. Für ein einzelnes Gen: Wie groß ist n pro Bedingung?',
    hint: 'Was hat die Behandlung unabhängig bekommen?',
    ok: 'n = {b} Mäuse. Nimm zuerst den Mittelwert der {t} technischen Messungen. Die anderen Gene sind andere Fragen, nicht mehr Mäuse.',
    w: {
      tech: 'Du hast die technischen Messungen gezählt. Sie zeigen, wie genau das Gerät ist, nicht, wie sehr sich Mäuse unterscheiden.',
      all: 'Das ist die Zahl der Werte in der Tabelle.',
      both: 'Das ist die Gesamtzahl der Mäuse. Wie viele sind es pro Bedingung?',
      half: 'Das sind alle Werte einer Bedingung, für alle Gene und mit allen technischen Messungen.'
    }
  },
  '10.b': {
    t: 'Drei Läufe',
    q: 'Du hast {t} behandelte und {t} Kontrollproben, und das Sequenziergerät fasst {n} pro Lauf. Welche Aufteilung ist die beste?',
    hint: 'Wenn ein Lauf höhere Werte liefert als ein anderer, kannst du die Behandlungen dann noch vergleichen?',
    run: 'Lauf {i}: {a} behandelt, {b} Kontrolle.',
    ok: 'Jeder Lauf enthält gleich viele von beiden. Weicht ein Lauf ab, weichen behandelte Proben und Kontrollen gemeinsam ab, und der Vergleich bleibt fair.',
    w: {
      split: 'Liefert der erste Lauf höhere Werte, hältst du das für einen Effekt der Behandlung.',
      slope: 'Besser als getrennte Läufe, aber die Läufe unterscheiden sich noch im Anteil behandelter Proben. Das geht auch ohne.',
      first: 'Der erste Lauf enthält nur behandelte Proben. Bei denen kannst du den Lauf nicht von der Behandlung unterscheiden.'
    }
  },
  '10.c': {
    t: 'Wie sehr hängt es davon ab?',
    q: 'Um wie viel größer ist der Effekt des Wirkstoffs in der Mutante als im Wildtyp?',
    hint: 'Berechne zuerst den Effekt des Wirkstoffs in jeder Zeile und dann den Unterschied zwischen den beiden Effekten.',
    c0: 'Kontrolle',
    c1: 'Wirkstoff',
    r0: 'Wildtyp',
    r1: 'Mutante',
    cap: 'Mittlere Reaktion',
    ok: 'Im Wildtyp fügt der Wirkstoff {d1} hinzu, in der Mutante {d2}. Die Interaktion ist {d2} − {d1} = {i}: Die Linien in einer Grafik wären nicht parallel.',
    w: {
      main: 'Das ist der mittlere Effekt des Wirkstoffs. Er verdeckt, dass die beiden Genotypen verschieden reagieren.',
      second: 'Das ist der Effekt in der Mutante selbst. Vergleiche ihn mit dem Effekt im Wildtyp.',
      first: 'Das ist der Effekt im Wildtyp.',
      sign: 'Richtige Größe, aber dreh die Subtraktion um: Mutante minus Wildtyp.'
    }
  },
  '10.d': {
    t: 'Was brauchst du hier?',
    q: '{s} Was löst das?',
    hint: 'Bekannte Unterschiede, unbekannte Unterschiede, zu wenige Individuen oder jemand, der beim Beobachten zu viel weiß?',
    o: {
      random: 'Nach dem Los zuteilen',
      block: 'Blöcke verwenden: jede Behandlung in jeder Gruppe',
      repl: 'Mehr unabhängige Individuen',
      blind: 'Wer beobachtet, soll die Behandlung nicht kennen'
    },
    s: {
      days: 'Du kannst nur acht Platten pro Tag verarbeiten, und du weißt, dass sich Tage unterscheiden.',
      litter: 'Deine Mäuse kommen aus fünf Würfen, und Wurfgeschwister ähneln einander.',
      order: 'Die ersten zehn Mäuse, die du fängst, würden zu Kontrollen. Das könnten gut die langsamsten sein.',
      bench: 'Deine Töpfe stehen auf einem Tisch, und du vermutest, dass nicht jeder Platz gleich viel Licht bekommt, weißt aber nicht, wo.',
      mouse: 'Du hast eine behandelte Maus und eine Kontrollmaus je hundertmal gemessen.',
      plate: 'Du hast 24 Proben aus demselben Kolben genommen.',
      judge: 'Du beurteilst nach Augenmaß, wie stark die Blätter geschädigt sind, und du hoffst, dass die Behandlung wirkt.',
      score: 'Wer das Verhalten beurteilt, hat auch die Injektionen gegeben.'
    },
    ok: {
      days: 'Leg jede Behandlung auf jeden Tag. Dann kannst du die Unterschiede zwischen den Tagen aus dem Vergleich herausnehmen.',
      litter: 'Gib jede Behandlung an Mäuse aus jedem Wurf. Der Wurf ist dann ein Block.',
      order: 'Lass sample() entscheiden, nicht die Reihenfolge, in der du sie fängst.',
      bench: 'Für etwas, das du nicht kennst, kannst du keine Blöcke bilden. Das Los verteilt es auf die Behandlungen.',
      mouse: 'Hundert Messungen an einer Maus bleiben eine Maus.',
      plate: 'Der Kolben ist das Individuum. Setz mehr Kolben an.',
      judge: 'Ohne es zu wollen, siehst du, was du hoffst. Gib den Blättern einen Code und lass ihn erst danach auflösen.',
      score: 'Lass jemand anderen beurteilen oder verbirg die Behandlung.'
    },
    w: {
      random: 'Das solltest du immer tun, aber es löst dieses Problem nicht.',
      block: 'Für Blöcke brauchst du eine bekannte Quelle von Unterschieden, mit mehreren Behandlungen in jedem Block.',
      repl: 'Mehr Individuen würden diesen Fehler nicht beseitigen.',
      blind: 'Hier spielt niemandes Urteil eine Rolle.'
    }
  },
  '11.a': {
    t: 'Wie viele Achsen?',
    q: 'Wie viele Komponenten brauchst du, um mindestens {t}% der Varianz zu behalten?',
    y: 'Anteil an der Varianz',
    hint: 'Zähle die Anteile von links zusammen, bis du {t}% erreichst.',
    ok: '{k} Komponenten zusammen zeigen {c}%. Mit einer weniger hättest du {before}%.',
    w: { less: 'Das reicht noch nicht: {before}%.', all: 'Das sind alle, 100%. Es geht mit weniger.' }
  },
  '11.b': {
    t: 'Wem folgt PC1?',
    q: 'Jeder Punkt ist eine Probe. Was trennt sie entlang der waagrechten Achse?',
    key: 'Blau: Kontrolle. Orange: behandelt. Kreise: Charge 1. Quadrate: Charge 2.',
    hint: 'Vergleiche links und rechts: Siehst du einen Unterschied in der Farbe oder in der Form?',
    o: { group: 'Der Behandlung', batch: 'Der Charge', none: 'Keinem von beiden' },
    ok: {
      group: 'Blau und Orange liegen auseinander, und Kreise und Quadrate sind gemischt. Darauf hoffst du.',
      batch: 'Kreise und Quadrate liegen auseinander, und die Farben sind gemischt. Der größte Unterschied in deinen Daten kommt aus dem Labor, nicht von der Behandlung.',
      none: 'Farben und Formen sind gemischt. PC1 zeigt die größte Variation, und das muss nicht die sein, die du suchst.'
    },
    w: {
      group: 'Blau und Orange liegen auf beiden Seiten.',
      batch: 'Kreise und Quadrate liegen auf beiden Seiten.',
      none: 'Sieh noch einmal hin: Es gibt einen klaren Unterschied zwischen links und rechts.'
    }
  },
  '11.c': {
    t: 'Anteil an der Varianz',
    q: 'Das sind die Standardabweichungen entlang der Komponenten. Wie viel der Varianz zeigt PC1?',
    hint: 'Varianzen darf man addieren, Standardabweichungen nicht. Quadriere zuerst.',
    ok: '{a}² / ({sum}) = {sq} / {t} = {q}%.',
    w: { sd: 'Du hast die Standardabweichungen verglichen. Quadriere sie zuerst, um Varianzen zu bekommen.' }
  },
  '12.a': {
    t: 'Räum sie auf',
    q: 'Diese Tabelle enthält {r} Pflanzen, mit einer Spalte pro Woche ({t} Wochen). Wie viele Zeilen hat sie, wenn sie tidy ist, mit einer Zeile pro Beobachtung?',
    plant: 'Pflanze',
    week: 'Woche {i}',
    hint: 'Eine Beobachtung ist eine Pflanze in einer Woche.',
    ok: '{r} Pflanzen × {t} Wochen = {n} Zeilen, mit den Spalten plant, week und height. In R: pivot_longer().',
    w: {
      rows: 'Das ist die Zahl der Pflanzen, so wie jetzt. Jede Pflanze wurde mehr als einmal gemessen.',
      cols: 'Das ist die Zahl der Wochen.',
      cells: 'Du hast die Spalte mit den Namen der Pflanzen mitgezählt.'
    }
  },
  '12.b': {
    t: 'Zweimal dasselbe?',
    q: 'Du führst diesen Code von oben nach unten aus. Liefern beide Zeilen denselben Mittelwert?',
    hint: 'Ein Seed legt fest, wo die Reihe der Zufallszahlen beginnt. Danach läuft die Reihe einfach weiter.',
    o: { yes: 'Ja', no: 'Nein' },
    ok: {
      same: 'Beide Male beginnt die Reihe an derselben Stelle, also bekommst du dieselben zehn Zahlen.',
      twice: 'Die zweite Zeile macht dort weiter, wo die erste aufgehört hat. Aber führe das ganze Skript noch einmal aus, und du bekommst wieder dieselben zwei Mittelwerte.',
      none: 'Ohne Seed ist jedes Mal alles anders, auch morgen.',
      other: 'Ein anderer Seed ist ein anderer Startpunkt.'
    },
    w: { yes: 'Wo beginnt die Reihe der Zufallszahlen für die zweite Zeile?', no: 'Sieh dir den Seed über jeder der beiden Zeilen an.' }
  },
  '12.c': {
    t: 'Wo gehört es hin?',
    q: '{s} In welches Archiv legst du das?',
    hint: 'Sequenzen, Beobachtungen von Arten, Strukturen oder alles andere?',
    o: { geo: 'GEO (Genexpression)', gbif: 'GBIF (Beobachtungen von Arten)', pdb: 'Protein Data Bank (Strukturen)', zenodo: 'Zenodo (Code, Tabellen, Abbildungen)' },
    s: {
      rna: 'Du hast RNA-seq-Daten von 24 Proben.',
      birds: 'Du hast zehn Jahre Vogelzählungen, mit Ort und Datum.',
      code: 'Du hast die R-Skripte und die Abbildungen deines Artikels.',
      herb: 'Du hast die Fundorte von 4 000 getrockneten Pflanzen digitalisiert.',
      chip: 'Du hast die Genexpression mit Microarrays gemessen.',
      table: 'Du hast eine Tabelle mit Wachstumsmessungen, für die es kein spezialisiertes Archiv gibt.',
      fold: 'Du hast die Struktur eines Enzyms bestimmt.',
      crystal: 'Du hast die Koordinaten aller Atome in einem Proteinkristall.'
    },
    ok: {
      rna: 'GEO bewahrt die Zählungen auf, zusammen mit der Beschreibung der Proben (und gibt die rohen Reads an SRA weiter).',
      birds: 'In GBIF können andere deine Beobachtungen nach Art und nach Ort finden.',
      code: 'Zenodo gibt dem Ganzen eine DOI, damit andere es zitieren und wiederfinden können.',
      herb: 'Fundorte von Arten gehören in GBIF.',
      chip: 'GEO hat mit Microarrays angefangen.',
      table: 'Ein allgemeines Archiv wie Zenodo genügt, mit einer Beschreibung jeder Spalte.',
      fold: 'Strukturen von Proteinen kommen in die Protein Data Bank.',
      crystal: 'Koordinaten von Proteinen kommen in die Protein Data Bank.'
    },
    w: {
      geo: 'Das ist für Genexpression.',
      gbif: 'Das ist dafür, wo und wann eine Art gefunden wurde.',
      pdb: 'Das ist für die dreidimensionale Struktur von Proteinen.',
      zenodo: 'Das ginge, aber es gibt ein spezialisiertes Archiv, in dem andere danach suchen werden.'
    }
  },
  '13.a': {
    t: 'Ein Effekt nach dem anderen',
    q: 'Wie groß ist der Effekt der Nährstoffe {at}?',
    hint: 'Bleib in einer Zeile: reich minus arm.',
    poor: 'armer Boden',
    rich: 'reicher Boden',
    low: 'wenig Wasser',
    high: 'viel Wasser',
    cap: 'Mittleres Wachstum (cm)',
    s: { low: 'bei wenig Wasser', high: 'bei viel Wasser' },
    ok: '{x} − {y} = {e} cm. Das ist ein einfacher Effekt: der Effekt des einen Faktors auf einer Stufe des anderen.',
    w: {
      main: 'Das ist der Mittelwert über beide Wassermengen, der Haupteffekt.',
      other: 'Das ist der Effekt bei der anderen Wassermenge.',
      inter: 'Das ist die Interaktion: der Unterschied zwischen den beiden Effekten.'
    }
  },
  '13.b': {
    t: 'Lies die Linien',
    q: 'Was zeigt diese Grafik? (Lass den Zufall außer Acht.)',
    hint: 'Sind die Linien parallel? Wenn ja: Haben sie eine Steigung, und liegen sie auseinander?',
    y: 'Wachstum (cm)',
    n0: 'armer Boden',
    n1: 'reicher Boden',
    low: 'wenig Wasser',
    high: 'viel Wasser',
    o: { a: 'Nur das Wasser zählt', b: 'Nur die Nährstoffe zählen', both: 'Beide zählen, unabhängig voneinander', inter: 'Der Effekt der Nährstoffe hängt vom Wasser ab' },
    ok: {
      a: 'Die Linien sind flach (Nährstoffe bewirken nichts) und liegen auseinander (Wasser bewirkt etwas).',
      b: 'Die Linien steigen oder fallen (Nährstoffe bewirken etwas) und liegen fast aufeinander (Wasser bewirkt nichts).',
      both: 'Die Linien haben eine Steigung, liegen auseinander und sind parallel: Jeder Faktor fügt seinen eigenen Teil hinzu.',
      inter: 'Die Linien sind nicht parallel. Der Effekt der Nährstoffe ist bei viel Wasser anders, also berichte nicht einen einzigen Effekt.'
    },
    w: {
      a: 'Folge einer Linie von links nach rechts: Bleibt sie flach? Und verlaufen die beiden gleich?',
      b: 'Vergleiche die beiden Linien: Liegen sie durchgehend aufeinander?',
      both: 'Dafür müssen beide Linien dieselbe Steigung haben und auseinanderliegen.',
      inter: 'Die Linien sind parallel oder fast parallel.'
    }
  },
  '13.c': {
    t: 'Welche Quadratsummen?',
    q: '{s} Welchen Typ verwendest du?',
    hint: 'Bei gleichen Anzahlen stimmen alle Typen überein. Bei ungleichen kommt es darauf an, ob die Interaktion zählt.',
    o: { one: 'Typ I', two: 'Typ II', three: 'Typ III, mit Summe-null-Kontrasten', any: 'Es macht keinen Unterschied' },
    s: {
      balanced: 'Du hast zehn Pflanzen in jeder der vier Kombinationen.',
      lost: 'Du hast ein paar Pflanzen verloren, also sind die Anzahlen ungleich. Nichts deutet auf eine Interaktion hin.',
      order: 'Deine Anzahlen sind ungleich, es gibt keine Interaktion, und deine Ergebnisse ändern sich mit der Reihenfolge, in der du die Faktoren eintippst.',
      inter: 'Deine Anzahlen sind ungleich, die Interaktion ist stark, und eine Zeitschrift verlangt trotzdem einen Test der Haupteffekte.',
      default: 'Deine Anzahlen sind ungleich, und du willst Haupteffekte testen, gemittelt über die Stufen des anderen Faktors, trotz einer Interaktion.'
    },
    ok: {
      balanced: 'Bei gleichen Anzahlen sind die Faktoren unabhängig voneinander, und Typ I, II und III liefern dieselbe Antwort.',
      lost: 'Typ II testet jeden Faktor nach dem anderen und hat ohne Interaktion die größte Teststärke.',
      order: 'Das ist Typ I, die Voreinstellung von aov(). Typ II hängt nicht von der Reihenfolge ab.',
      inter: 'Dann Typ III, aber nur mit contr.sum. Mit den voreingestellten Kontrasten von R würdest du etwas anderes testen. Und sieh dir zuerst die einfachen Effekte an.',
      default: 'Das ist die Frage, die Typ III beantwortet, sofern du die Kontraste auf contr.sum stellst.'
    },
    w: {
      one: 'Bei Typ I hängt die Antwort von der Reihenfolge der Faktoren ab.',
      two: 'Typ II setzt voraus, dass es keine Interaktion gibt, und macht nur bei ungleichen Anzahlen einen Unterschied.',
      three: 'Dafür brauchst du ungleiche Anzahlen und eine Interaktion, die zählt.',
      any: 'Das gilt nur bei gleichen Anzahlen in allen Kombinationen.'
    }
  },
  '14.a': {
    t: 'Zieh ihn zur Mitte',
    q: 'Alle Fische zusammen haben eine mittlere Herzfrequenz von {M}. Dieser Fisch hat einen Mittelwert von {m}, aus nur wenigen Messungen. Laut Modell verdienen seine eigenen Messungen ein Gewicht von {w}. Was schätzt das gemischte Modell für diesen Fisch?',
    hint: 'Geh vom Gesamtmittelwert aus und leg {wp} des Wegs zum eigenen Mittelwert des Fisches zurück.',
    ok: '{M} + {w} × ({d}) = {e}. Je weniger Messungen ein Fisch hat, desto mehr leiht er sich von den anderen.',
    w: {
      own: 'Das ist sein eigener Mittelwert. Ganz traut das Modell ihm nicht.',
      all: 'Das ist der Gesamtmittelwert. Seine eigenen Messungen zählen aber auch etwas.',
      turned: 'Du hast die Gewichte vertauscht: {w} gehört zum Fisch selbst.'
    }
  },
  '14.b': {
    t: 'Wer leiht am meisten?',
    q: 'Drei Fische liegen gleich weit vom Gesamtmittelwert entfernt. Welchen zieht das gemischte Modell am stärksten zur Mitte?',
    hint: 'Welchem Mittelwert traust du am wenigsten?',
    fish: 'Fisch {f}',
    eq: 'Alle drei gleich stark',
    id: 'Fisch',
    n: 'Messungen',
    own: 'Eigener Mittelwert',
    overall: 'Gesamtmittelwert',
    ok: { why: 'Fisch {few}, mit nur 2 Messungen. Sein Mittelwert kann durch Zufall weit danebenliegen, also stützt sich das Modell stärker auf die anderen Fische.' },
    w: {
      k0: 'Dieser hat mehr Messungen, also ist sein Mittelwert vertrauenswürdiger.',
      k1: 'Dieser hat mehr Messungen, also ist sein Mittelwert vertrauenswürdiger.',
      k2: 'Dieser hat mehr Messungen, also ist sein Mittelwert vertrauenswürdiger.',
      eq: 'Sie liegen gleich weit entfernt, haben aber nicht gleich viele Messungen.'
    }
  },
  '14.c': {
    t: 'Welche Formel?',
    q: '{s} Welches Modell passt?',
    hint: 'Gibt es mehrere Messungen pro Individuum? Bekam jedes Individuum beide Behandlungen? Ist die Zielgröße ja oder nein?',
    s: {
      half: 'Du liest die Herzfrequenz von 12 Fischen je zehnmal ab. Sechs Fische bekamen den Wirkstoff, sechs nicht.',
      both: 'Du hast 15 Fische viele Male gemessen, mit und ohne Wirkstoff. Du erwartest, dass sie nicht alle gleich reagieren.',
      alive: 'Du testest 20 Ratten je fünfmal: Finden sie den Ausgang des Labyrinths oder nicht? Die Hälfte bekam einen Wirkstoff.',
      once: 'Du hast 40 Mäuse gewogen, jede einmal. Die Hälfte bekam ein anderes Futter.',
      leaves: 'Du hast an jedem von 16 Bäumen zehn Blätter gemessen. Acht Bäume waren gedüngt.',
      diet: 'Zwölf Schafe bekamen nacheinander beide Futtersorten, mit mehreren Wägungen pro Futter. Manche scheinen viel mehr davon zu haben als andere.',
      trap: 'Du hast 30 Fallen in sieben Nächten kontrolliert: Sitzt ein Käfer darin oder nicht? Die Hälfte der Fallen hat einen Köder.'
    },
    ok: {
      half: 'Mehrere Messungen pro Fisch, und jeder Fisch bekam nur eine Behandlung: ein Ausgangsniveau pro Fisch (zufälliger Achsenabschnitt).',
      both: 'Jeder Fisch bekam beides, also kannst du eine eigene Reaktion pro Fisch schätzen (zufällige Steigung).',
      alive: 'Ja oder nein, wiederholt pro Ratte: logistisch, mit zufälligem Achsenabschnitt.',
      once: 'Ein Wert pro Maus: Nichts wiederholt sich, also reicht gewöhnliche Regression.',
      leaves: 'Der Baum wurde gedüngt, nicht das Blatt: ein Ausgangsniveau pro Baum.',
      diet: 'Jedes Schaf bekam beide Futtersorten, und die Reaktionen unterscheiden sich: eine zufällige Steigung.',
      trap: 'Ja oder nein, wiederholt pro Falle: logistisch, mit zufälligem Achsenabschnitt.'
    },
    w: {
      lm: 'Dieses Modell nimmt alle Messungen als unabhängig.',
      int: 'Dieses Modell gibt jedem Individuum sein eigenes Ausgangsniveau, für eine gemessene Zielgröße, und allen dieselbe Reaktion.',
      slope: 'Dieses Modell braucht Individuen, die beide Behandlungen bekamen, und zwar mehrmals.',
      glmer: 'Dieses Modell ist für ja oder nein.'
    }
  },
  '15.a': {
    t: 'Schritt für Schritt',
    q: 'Das sind die Tage, an denen {n} Samen keimten. Ein Plus bedeutet, dass du diesen Samen an dem Tag nicht weiter beobachtet hast, bevor er gekeimt war. Welcher Anteil ist nach Kaplan und Meier direkt nach Tag {day} noch nicht gekeimt?',
    hint: 'Für jeden Tag mit einer Keimung: (noch wartende Samen − 1) / noch wartende Samen. Multipliziere diese Brüche. Ein Samen mit Plus zählt danach nicht mehr mit.',
    ok: '{f} = {s}%. Die Samen mit Plus ergeben keine Stufe, aber sie senken die Zahl derer, die noch warten.',
    w: {
      event: 'Du hast die Samen mit Plus behandelt, als wären sie gekeimt.',
      drop: 'Du hast die Samen mit Plus ganz weggelassen. Bis zu dem Tag haben sie dir aber etwas gesagt: noch nicht.',
      turned: 'Das ist der Anteil, der gekeimt ist.'
    }
  },
  '15.b': {
    t: 'Lies die Kurve',
    q: 'Wie groß ist die mediane Keimzeit in diesem Versuch?',
    unit: 'Tage',
    x: 'Tag',
    y: 'Noch nicht gekeimt',
    hint: 'Geh auf der senkrechten Achse zu 50%, dann nach rechts, bis du auf die Kurve triffst, und dann hinunter.',
    ok: 'Die Kurve fällt am Tag {m} unter 50%: Bis dahin war die Hälfte der Samen gekeimt.',
    w: { half: 'Das ist die Hälfte der Zeit, die du beobachtet hast. Sieh auf die Hälfte der Samen: 50% auf der senkrechten Achse.' }
  },
  '15.c': {
    t: 'Was sagt die Ratio?',
    q: 'Für eingeweichte Samen gegen unbehandelte ergibt eine Cox-Regression der Keimung eine Hazard Ratio von {h} (95%-Intervall {a} bis {b}). Was bedeutet das?',
    hint: 'Eine Ratio von 1 bedeutet kein Unterschied. Liegt 1 im Intervall? Wenn nicht, auf welcher Seite?',
    o: {
      faster: 'In jedem Moment keimt ein wartender eingeweichter Samen eher',
      slower: 'In jedem Moment keimt ein wartender eingeweichter Samen weniger leicht',
      open: 'Es lässt sich nicht sagen, in welche Richtung der Effekt geht',
      days: 'Eingeweichte Samen brauchen {h}-mal so viele Tage'
    },
    ok: {
      faster: 'Über 1, und das ganze Intervall auch: Eingeweichte Samen keimen mit der {h}-fachen Rate.',
      slower: 'Unter 1, und das ganze Intervall auch: Eingeweichte Samen keimen mit der {h}-fachen Rate, also langsamer.',
      open: 'Das Intervall enthält 1, also kann das Einweichen die Sache beschleunigen oder bremsen.'
    },
    w: {
      faster: 'Dafür muss das ganze Intervall über 1 liegen.',
      slower: 'Dafür muss das ganze Intervall unter 1 liegen.',
      open: 'Das Intervall enthält 1 nicht, also ist die Richtung klar.',
      days: 'Die Ratio vergleicht Raten, nicht Zeiten. Eine höhere Rate bedeutet kürzeres Warten.'
    }
  },
  '15.d': {
    t: 'Harmlos oder nicht?',
    q: '{s} Verzerrt das die Überlebenskurve?',
    hint: 'Hat der Grund des Ausscheidens etwas mit der Überlebenschance zu tun?',
    o: { fine: 'Nein, diese Zensierung ist harmlos', guilty: 'Ja, die Kurve führt in die Irre' },
    w: {
      fine: 'Hatten die Ausgeschiedenen dieselben Aussichten wie die, die blieben?',
      guilty: 'Der Grund hat nichts damit zu tun, wie es ihnen ging. Wer bleibt, kann für sie sprechen.'
    },
    s: {
      end: 'Die Studie endete nach 60 Tagen, und 14 Tiere waren noch am Leben.',
      sick: 'Du hast die Tiere, die sehr krank aussahen, aus der Studie genommen.',
      power: 'Ein Stromausfall beendete das Experiment in einem zufällig getroffenen Raum.',
      moved: 'Erkrankte, denen es besser ging, kamen nicht mehr ins Krankenhaus.',
      drawn: 'Jede Woche hast du zwei Tiere für eine andere Studie ausgelost.',
      side: 'Erkrankte mit schweren Nebenwirkungen brachen die Behandlung ab, und du hast sie aus den Augen verloren.'
    },
    ok: {
      end: 'Am Ende waren sie alle noch am Leben, egal wie gesund. Dafür ist die Methode gemacht.',
      sick: 'Du hast die entfernt, die kurz vor dem Tod standen. Die Kurve wird viel zu optimistisch.',
      power: 'Der Stromausfall hat nicht nach Gesundheit ausgewählt.',
      moved: 'Wem es gut geht, der verschwindet, also wird die Kurve zu pessimistisch.',
      drawn: 'Das Los achtet nicht auf die Gesundheit.',
      side: 'Denen, die ausschieden, ging es wahrscheinlich schlechter, und du weißt nicht, was aus ihnen wurde.'
    }
  },
  '16.a': {
    t: 'Gemischt, und dann?',
    q: 'Du mischst die Etiketten {N}-mal. In {up} Fällen ist der Unterschied mindestens so groß wie deiner, und in {dn} Fällen ist er in der anderen Richtung mindestens so groß. Wie groß ist der p-Wert (zweiseitig)?',
    hint: 'Welcher Anteil aller Mischungen liegt mindestens so weit von null, egal in welcher Richtung?',
    ok: '({up} + {dn}) / {N} = {p}. Keine Formel und keine Normalverteilung, nur zählen.',
    w: {
      one: 'Du hast nur eine Richtung gezählt. Ein großer Unterschied in der anderen Richtung hätte dich auch überrascht.',
      two: 'Du hast nur die andere Richtung gezählt.',
      count: 'Das ist die Anzahl. Teile sie durch die Zahl der Mischungen.',
      rest: 'Das ist der Anteil, der näher bei null liegt.'
    }
  },
  '16.b': {
    t: 'Eine echte Bootstrap-Stichprobe',
    q: 'Deine Daten sind {x}. Welche davon kann eine Bootstrap-Stichprobe sein?',
    hint: 'Genauso viele Werte, aus deinen eigenen Daten gezogen, und jeder darf noch einmal gezogen werden.',
    ok: 'Sechs Werte, alle aus deinen eigenen Daten. Manche kommen zweimal vor und andere gar nicht: Das macht das Ziehen mit Zurücklegen.',
    w: {
      short: 'Diese hat weniger Werte als deine Stichprobe. Das Intervall würde dann zu einer kleineren Studie gehören.',
      alien: 'Sie enthält einen Wert, der nicht in deinen Daten steht. Der Bootstrap kennt nur, was du gemessen hast.'
    }
  },
  '16.c': {
    t: 'Welches Werkzeug?',
    q: '{s} Wozu greifst du?',
    hint: 'Willst du wissen, wie unsicher eine Schätzung ist oder ob es einen Unterschied gibt? Und hast du genug Werte, aus denen du ziehen kannst?',
    o: { boot: 'Ein Bootstrap-Intervall', perm: 'Ein Permutationstest', none: 'Keines von beiden kann helfen' },
    s: {
      index: 'Du hast aus 60 Parzellen einen Diversitätsindex berechnet und willst wissen, wie genau er ist.',
      eight: 'Du willst wissen, ob sich zwei schiefe Gruppen von acht unterscheiden.',
      ratio: 'Du willst ein Intervall für das Verhältnis zweier Mediane, mit je 50 Werten.',
      labels: 'Du willst wissen, ob eine Korrelation durch Zufall entstanden sein könnte, ohne eine Normalverteilung vorauszusetzen.',
      half: 'Deine Falle hat die kleinste Hälfte der Käfer verpasst, und du willst den wahren Median kennen.',
      three: 'Du hast drei Werte und willst ein vertrauenswürdiges 95%-Intervall für den Median.'
    },
    ok: {
      index: 'Es gibt keine Formel, aber genug Parzellen: Ziehe neue Sätze von 60 Parzellen und berechne jedes Mal den Index.',
      eight: 'Mische die Etiketten und sieh, wie oft der Zufall genauso gut abschneidet.',
      ratio: 'Wie unsicher ist eine Schätzung? Dafür ist der Bootstrap da.',
      labels: 'Mische eine der beiden Variablen und berechne jedes Mal die Korrelation.',
      half: 'Das Neuziehen wiederholt, was in deiner Stichprobe steckt, samt der Verzerrung. Du brauchst eine andere Falle.',
      three: 'Drei Werte können kaum etwas über die Schwänze zeigen. Das Intervall sähe genau aus und wäre falsch. Sammle mehr Daten.'
    },
    w: {
      boot: 'Der Bootstrap zeigt, wie unsicher eine Schätzung ist, sofern die Stichprobe fair und nicht zu klein ist.',
      perm: 'Ein Permutationstest fragt, ob es einen Unterschied oder einen Zusammenhang gibt. Ein Intervall für eine Schätzung liefert er nicht.',
      none: 'Doch, eines davon kann es: Die Stichprobe ist fair, und die Frage passt.'
    }
  }
};
