'use strict';
merge(LANG.de.exp, {
  '7.1': {
    lead: 'Mit der neuen Stausoftware schlägt ein Kran 103 Container pro Schicht um, mit der alten 100. Beide Zahlen stimmen, und das bleibt so. Wähle jetzt, wo die Achse beginnt.',
    params: { a: 'Alte Software', b: 'Neue Software' },
    reads: { look: 'Neuer Balken, verglichen mit dem alten' },
    lab: { c: 'alt', t: 'neu' },
    tries: ['Schiebe den Anfang der Achse von 0 auf 99. Ab welchem Punkt würdest du die Grafik irreführend nennen?', 'Lass die alte Software gewinnen: 103 gegen 100. Funktioniert der Trick in beide Richtungen?', 'Öffne den R-Code. Warum darf eine Grafik mit Punkten bei 95 beginnen?']
  },
  '7.2': {
    find: 'Ein Signifikanzniveau von 5% gilt für einen Test. In einer Reihe wächst die Wahrscheinlichkeit für mindestens einen Fehlalarm schnell: 1 − 0,95 hoch der Anzahl der Tests, also 64% bei 20 Tests. Niemand hat also einen Fehler gemacht, wenn einer der 20 Trends, die du verfolgst, signifikant ist. Genau das solltest du erwarten, wenn überhaupt nichts los ist. Das nächste Experiment zeigt zwei Wege, das zu berücksichtigen.'
  },
  '7.3': {
    title: 'Zehntausend Sensoren und eine ehrliche Liste',
    lead: 'Eine Flotte schickt die Messwerte von 10 000 Sensorkanälen ins Büro. Du vergleichst Motoren mit einem beginnenden Schaden mit gesunden. Nur ein paar Kanäle ändern sich wirklich (orange). Jeder Punkt ist ein Kanal: je weiter seitlich, desto größer die Änderung, und je höher, desto kleiner sein p-Wert.',
    params: { real: 'Kanäle, die sich wirklich ändern', n: 'Motoren pro Gruppe' },
    reads: { found: 'Kanäle auf deiner Liste' },
    lab: { kreal: 'Kanal, der sich wirklich ändert' },
    q: 'Wie viele der 9 800 Kanäle, die sich nicht ändern, landen ohne jede Korrektur ungefähr auf deiner Liste?',
    tries: ['Vergleiche die drei Zeilen der Tabelle. Welche Liste würdest du einem Ingenieur schicken, der jeden Kanal an Bord prüfen muss?', 'Setze die Anzahl der echten Kanäle auf 0. Welche Methoden geben dir trotzdem eine Liste?', 'Nimm 4 Motoren pro Gruppe. Welche Methode leidet am meisten?', 'Und mit 20 Motoren pro Gruppe?'],
    find: 'Ohne Korrektur ist der größte Teil der Liste falsch. Bonferroni teilt das Niveau durch die Anzahl der Tests: Kaum ein Fehlalarm kommt durch, aber auch viele echte Kanäle gehen verloren. Benjamini–Hochberg verspricht etwas anderes: dass im Mittel höchstens etwa 5% der Liste falsch sind. Damit findet es viel mehr echte Kanäle, zum Preis von ein paar falschen. Für eine Liste, die jemand an Bord überprüfen wird, ist das meist das bessere Geschäft. Eine Besatzung, die Hunderte Fehlalarme bekommt, schaut bald nicht mehr hin.'
  },
  '7.4': {
    lead: 'Ein Brennstoffzusatz tut überhaupt nichts. Aber der erste Test enttäuscht dich, also schaust du ein bisschen weiter: eine andere Messgröße, nur ein Motortyp, nur eine Route… Jeder Schritt fühlt sich vernünftig an.',
    params: { n: 'Schiffe pro Gruppe' },
    acts: { again: 'Andere Schiffe nehmen' },
    lab: { y0: 'Verbrauch', y1: 'Abgastemperatur', y2: 'Ruß', name: { all: 'Verbrauch, alle Schiffe', var: '{a}, alle Schiffe', sp: '{b}, nur Motortyp {a}', plot: '{b}, nur Route {a}' }, paper: 'Deine Broschüre: „Der Zusatz hat einen signifikanten Effekt ({t}, {p}).“ Niemand wird wissen, dass es weitere Tests gab, es sei denn, du sagst es.' },
    q: 'Der Zusatz tut nichts. Du probierst drei Messgrößen, zwei Motortypen, drei Routen und drei Monate. Wie oft findest du etwas mit p < 0,05?',
    tries: ['Gehe die Schritte einzeln durch. Bei welchem Schritt findest du dein erstes signifikantes Ergebnis?', 'Wiederhole 500-mal bei Schritt 0 und noch einmal bei Schritt 5.', 'Mehr Schiffe müssen helfen. Oder doch nicht? Versuch es mit 60 pro Gruppe.'],
    find: 'Die Schritte sind: (1) zwei weitere Messgrößen, (2) jeder Motortyp, (3) jede Route, (4) jeder Monat, (5) Ausreißer weglassen. Keiner davon ist Betrug, und jede Zahl ist echt. Aber wer weitersucht, bis etwas auftaucht, findet fast immer etwas, und mehr Schiffe ändern daran nichts. Nur den Gewinner zu berichten ist Rosinenpickerei. So zu tun, als hättest du ihn vorhergesagt, ist HARKing: hypothesizing after the results are known. Erkunden ist erlaubt, solange du sagst, wie viele Tests du gemacht hast, und den Fund an neuen Daten noch einmal testest. Wenn dir also ein Lieferant eine großartige Grafik zeigt, frag, wie viele Grafiken gemacht wurden.'
  },
  '7.5': {
    lead: 'Eine neue Kühlungseinstellung senkt die Laufbuchsentemperatur, und du weißt, um wie viel, denn du hast sie selbst eingestellt. Ein kleiner Versuch mit 4 Motoren pro Gruppe findet „keinen signifikanten Effekt“. Was darfst du daraus schließen? (Erfundene Zahlen, und keine Betriebsgrenzen.)',
    params: { d: 'Wahrer Effekt (°C)', n: 'Motoren pro Gruppe', need: 'Kleinster Effekt, der zählt (°C)' },
    acts: { again: 'Andere Motoren nehmen', many: 'Wie oft würde dieser Versuch ihn finden?' },
    reads: { pw: 'Versuche, die p < 0,05 erreichen würden' },
    lab: { y: 'Laufbuchsentemperatur (°C)', c: 'alte Einstellung', t: 'neue Einstellung', x: 'Absenkung der Laufbuchsentemperatur (°C)' },
    q: 'Acht Motoren, p = 0,30. Was schließt du daraus?',
    o: ['Die neue Einstellung wirkt nicht', 'Dieser Versuch kann nicht sagen, ob die Einstellung wirkt', 'Die Einstellung wirkt, aber nur ein bisschen'],
    why: 'Mit so wenigen Motoren geht selbst ein beträchtlicher Effekt meist im Rauschen unter. Schau auf das Intervall: Es enthält die Null, aber auch Effekte, die zählen.',
    tries: ['Nimm ein paarmal andere Motoren. Wie oft findest du den Effekt?', 'Wie viele Motoren pro Gruppe braucht es, um ihn fast immer zu finden?', 'Setze den wahren Effekt auf 0. Wie viele Motoren braucht es, bis du sagen kannst, dass es keinen Effekt gibt, der zählt?'],
    find: 'Nicht signifikant bedeutet, dass du keinen Unterschied entdeckt hast. Das ist eine Aussage über deinen Versuch, nicht über die Kühlung. Schau lieber auf das Intervall. Ist es breit und reicht in die Effekte hinein, die zählen, dann ist der ehrliche Schluss, dass du es nicht weißt. Nur ein schmales Intervall, das unter allem bleibt, was zählt, erlaubt dir zu sagen, dass es keinen relevanten Effekt gibt, und dafür braucht es meist einen großen Versuch. Ein Unfallbericht, der keine Ursache fand, hat nicht gezeigt, dass es keine gab.'
  }
});
