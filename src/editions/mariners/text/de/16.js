'use strict';
merge(LANG.de.exp, {
  '16.1': {
    lead: 'Du hast eine Stichprobe von Wartezeiten (Stunden) auf einer Reede und willst ein Intervall für ihren Median. Eine einfache Formel gibt es nicht. Dann zieh eine neue Stichprobe aus deiner Stichprobe, mit Zurücklegen, und noch eine, und noch eine...'
  },
  '16.2': {
    lead: 'Ein Hafen führt ein neues Buchungssystem ein, und du vergleichst die Wartezeiten (Stunden) unter beiden Systemen. Macht das System keinen Unterschied, bedeuten auch die Etiketten „alt“ und „neu“ nichts, und du darfst sie mischen. Wie oft ergibt das Mischen allein einen so großen Unterschied wie deinen?',
    params: { b: 'Wahrer Mittelwert mit dem neuen System (alt: 5)', n: 'Schiffe pro Gruppe' },
    lab: { a: 'altes System', b: 'neues System' },
    tries: ['Mische einzeln und verfolge die Farben: Sie zeigen, woher jeder Wert kam.', 'Mische 1 000-mal und vergleiche die drei p-Werte.', 'Setze den wahren Mittelwert des neuen Systems auf 5 und nimm ein paarmal andere Daten. Kommen noch kleine p-Werte vor?', 'Nimm 4 Schiffe pro Gruppe. Wie klein kann der p-Wert bestenfalls werden?']
  },
  '16.4': {
    lead: 'Du bittest Schiffe, ihre Wartezeit zu melden, und nur wer lange gewartet hat, macht sich die Mühe. Der unterste Teil der Grundgesamtheit erreicht deine Stichprobe also nie. Merkt der Bootstrap das?',
    params: { n: 'Anzahl der Meldungen' },
    lab: { x: 'Wartezeit (h)', in: 'kann gemeldet werden', out: 'nie gemeldet' },
    find: 'Resampling wiederholt, was in der Stichprobe steckt, die Verzerrung eingeschlossen. Das Intervall sagt dir nur, wie stark dein Ergebnis schwanken würde, wenn du dieselbe Studie mit demselben Formular wiederholtest. Es sagt nichts darüber, wer es nie ausgefüllt hat. Das war die Botschaft des allerersten Moduls, und mit ihr lässt sich gut aufhören: Keine Methode, so schlau sie auch ist, ersetzt eine gute Stichprobe. Denk also zuerst an die Schiffe, die schweigen.'
  }
});
