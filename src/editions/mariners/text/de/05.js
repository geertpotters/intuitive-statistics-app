'use strict';
merge(LANG.de.exp, {
  '5.1': {
    lab: { say: { pair: { sep: 'Verschiedene Schiffe (oder Motoren, oder Menschen)', same: 'Dieselben, zweimal' } }, note: { PT: 'Jedes Schiff ist seine eigene Kontrolle, also fällt die Variation zwischen Schiffen weg. Der Test rechnet mit den Differenzen.' }, case: { fert: 'Du vergleichst 15 Motoren mit einem neuen Zylinderöl und 15 andere mit dem alten. Nach 1000 Betriebsstunden misst du den Verschleiß, der ungefähr normalverteilt aussieht.', hearts: 'Du misst den Verbrauch von 12 Schiffen auf derselben Route, vor und nach dem Polieren des Propellers. Die Änderungen sehen ungefähr normalverteilt aus.', sites: 'Du notierst, wie lange Schiffe in drei Häfen auf einen Liegeplatz warten, 12 Schiffe pro Hafen. Die meisten warten ein paar Stunden, manche warten Tage.', light: 'Du testest drei Öle an 60 Motoren, 20 pro Öl, und misst den Verschleiß der Laufbuchsen. Die Werte sehen ungefähr normalverteilt aus.', mass: 'Du kennst Geschwindigkeit und Tagesverbrauch von 40 vergleichbaren Schiffen in einem engen Geschwindigkeitsbereich und willst wissen, wie viele Tonnen ein zusätzlicher Knoten kostet.', flowers: 'Du notierst für 80 kontrollierte Schiffe, ob sie älter oder jünger als 15 Jahre sind und ob der Inspektor einen Mangel fand. Jede Zelle der Tabelle hat mindestens 10 Schiffe.', rare: 'Du notierst für 16 Rettungsbootübungen, ob sie bei Tag oder bei Nacht stattfanden und ob etwas schiefging. In einer der Zellen erwartest du nur 4 Übungen.', parasites: 'Du zählst die Alarme pro Wache in 15 Wachen mit dem einen Alarmsystem und in 15 Wachen mit einem anderen. Ein paar Wachen waren extrem laut.', depth: 'Du misst das Licht in vielen Tiefen unter einem Forschungsschiff. Es nimmt erst schnell ab, dann immer langsamer. Wie eng hängen Tiefe und Licht zusammen?' } },
    q: 'Du vergleichst die Wartezeit von Schiffen in zwei Häfen, und ein paar Schiffe warteten extrem lange. Welcher Test?',
    tries: ['Lass dir einige Studien geben und finde zu jeder den Test.', 'Geh den Baum für eine Frage von deinem eigenen Schiff durch. Gibt es eine Frage, die du noch nicht beantworten kannst?', 'Welche Frage fehlt in diesem Baum? (Um sie geht es in Experiment 5.5.)'],
    find: 'Fast niemand kennt alle Tests auswendig, und das ist auch nicht nötig. Ist deine Frage ein Vergleich, ein Zusammenhang oder eine Verbindung zwischen Kategorien? Ist die Antwort eine Zahl oder eine Kategorie, und sieht sie normalverteilt aus? Ein paar Antworten bringen dich zum Test. Eines nimmt der Baum an, ohne zu fragen: dass jede Messung von einer unabhängigen Einheit kommt, etwa von einem anderen Schiff. Stimmt das nicht, ist kein Ast richtig. Zählungen, Ja-Nein-Daten und zensierte Zeiten haben ihre eigenen Modelle (Module 9 und 15).'
  },
  '5.2': {
    lead: 'Motoren laufen mit drei Zylinderölen, und du misst, wie schnell ihre Laufbuchsen verschleißen. Links siehst du jeden Motor, rechts die drei Unterschiede zwischen den Ölen, mit korrigierten Intervallen. (Die Zahlen sind erfunden.)',
    params: { a: 'Wahrer Mittelwert, Öl A (µm pro 1000 h)', b: 'Wahrer Mittelwert, Öl B (µm pro 1000 h)', c: 'Wahrer Mittelwert, Öl C (µm pro 1000 h)', sd: 'Standardabweichung innerhalb einer Gruppe (µm)', n: 'Motoren pro Öl' },
    acts: { again: 'Andere Motoren testen' },
    reads: { ba: 'Öl B − Öl A', ca: 'Öl C − Öl A', cb: 'Öl C − Öl B' },
    lab: { y: 'Verschleiß der Laufbuchse (µm pro 1000 h)', low: 'Öl A', medium: 'Öl B', high: 'Öl C', dx: 'Unterschied im Verschleiß (µm pro 1000 h)' },
    o: ['Alle drei Öle unterscheiden sich', 'Mindestens ein Öl unterscheidet sich von einem anderen', 'Öl A ist das beste'],
    tries: ['Alle drei Unterschiede sind echt. Teste ein paarmal andere Motoren: Welcher kommt und geht immer wieder?', 'Erhöhe die Anzahl der Motoren auf 80. Zeigt sich dieser Unterschied jetzt jedes Mal?', 'Setze alle drei wahren Mittelwerte gleich und ziehe immer wieder neue Motoren. Wie oft gibt die ANOVA einen Fehlalarm?', 'Erhöhe die Streuung innerhalb der Gruppen von 10 auf 30 µm. Was passiert mit F?'],
    find: 'F vergleicht die Variation zwischen den Gruppen mit der Variation innerhalb der Gruppen. Ein großes F bedeutet, dass mindestens ein Mittelwert heraussticht. Tukey schaut sich dann alle Paare an und macht die Intervalle etwas breiter, um für die vielen Vergleiche zu bezahlen. Und diese Intervalle sagen dir, wie groß jeder Unterschied ist. Ein Paar, dessen Intervall die Null enthält, ist nicht als gleich bewiesen: Mit 20 Motoren pro Öl bleibt ein echter Unterschied von 5 µm oft verborgen.'
  },
  '5.3': {
    lead: 'Wartezeiten von Schiffen, zweimal: links so, wie du sie notiert hast, rechts als Ränge (der kleinste Wert bekommt 1, der nächste 2). Der eine Test nutzt die Werte, der andere nur die Ränge.',
    params: { k: 'Häfen', n: 'Schiffe pro Hafen', out: 'Ein extremer Wert in Hafen A' },
    lab: { y: 'Wartezeit (h)', a: 'Hafen A', b: 'Hafen B', c: 'Hafen C' },
    q: 'Eine Wartezeit in Hafen A erweist sich als zehnmal zu groß. Was passiert mit dem Test auf den Rängen?',
    why: 'Der größte Wert hat den höchsten Rang, ob das Schiff nun eine Stunde länger wartete als die anderen oder einen Monat.'
  },
  '5.4': {
    title: 'Alte Schiffe, junge Schiffe und der Inspektor',
    lead: 'Ein Inspektor besucht 80 Schiffe und notiert bei jedem, ob es älter oder jünger als 15 Jahre ist und ob es einen Mangel gibt. Hängen die beiden zusammen? Die vollen Kreise sind deine Anzahlen. Die Ringe zeigen, was du erwarten würdest, wenn das Alter egal wäre. (Die Anzahlen sind erfunden.)',
    params: { a: 'Älter, Mangel', b: 'Älter, keiner', c: 'Jünger, Mangel', d: 'Jünger, keiner' },
    reads: { share: 'Mit Mangel, älter / jünger' },
    lab: { r0: 'älter', r1: 'jünger', c0: 'Mangel', c1: 'keiner' },
    q: 'Von den älteren Schiffen haben 75% einen Mangel. Wann erwartest du ein Chi-Quadrat von null?',
    o: ['Wenn alle vier Häufigkeiten gleich sind, und nur dann', 'Wenn auch 75% der jüngeren Schiffe einen haben', 'Wenn keines der jüngeren Schiffe einen Mangel hat'],
    why: 'Der Test vergleicht Anteile. Ist der Anteil der Schiffe mit Mangel in beiden Gruppen gleich, sagt dir das Alter nichts über Mängel.',
    tries: ['Ändere die Zeile der jüngeren Schiffe, bis Kreise und Ringe zusammenfallen. Wie sehen die zwei Anteile aus?', 'Teile alle Häufigkeiten durch fünf (6, 2, 3, 5). Die Anteile bleiben gleich. Was passiert mit p?', 'Sieh dir diese kleinen Häufigkeiten noch einmal an. Wie weit liegen der Chi-Quadrat-Test und der exakte Test nach Fisher auseinander?'],
    find: 'Die erwarteten Anzahlen folgen allein aus den Zeilen- und Spaltensummen, als hätten Alter und Mängel nichts miteinander zu tun. Jede Zelle fügt ihren eigenen Abstand zwischen beobachtet und erwartet hinzu, und Chi-Quadrat ist die Summe. Der Stichprobenumfang zählt genauso wie das Muster: Dieselben Anteile mit weniger Schiffen beweisen weniger. Fällt eine erwartete Anzahl unter etwa 5, wird Chi-Quadrat wackelig, und der exakte Test nach Fisher ist sicherer. (R wendet auf eine Zwei-mal-zwei-Tabelle eine kleine Korrektur an, und wir auch.)'
  },
  '5.5': {
    title: 'Zwei Schiffe und 240 Mittagsberichte',
    lead: 'Ein Schiff bekommt einen Brennstoffzusatz, ein anderes nicht. Du nimmst 120 Mittagsberichte von jedem Schiff und berechnest den Verbrauch pro Seemeile. In diesem Experiment tut der Zusatz überhaupt nichts.',
    params: { fish: 'Schiffe pro Gruppe', read: 'Mittagsberichte pro Schiff', sf: 'Standardabweichung zwischen Schiffen (kg pro Seemeile)' },
    acts: { again: 'Andere Schiffe nehmen' },
    reads: { naive: 'p, jeder Mittagsbericht gezählt', fair: 'p, ein Mittelwert pro Schiff', n: 'Mittagsberichte / Schiffe pro Gruppe', m1: 'Fehlalarme in 500 Studien, jeder Mittagsbericht', m2: 'Fehlalarme in 500 Studien, pro Schiff' },
    lab: { y: 'Brennstoff (kg pro Seemeile)', c: 'ohne Zusatz', t: 'Zusatz', key: 'Jede Wolke ist ein Schiff. Die Linie ist der Mittelwert dieses Schiffs.', none: 'mit nur einem Schiff nicht möglich' },
    q: 'Du nimmst 120 Mittagsberichte von einem Schiff mit dem Zusatz und 120 von einem Schiff ohne. Wie groß ist deine Stichprobe pro Gruppe?',
    why: 'Der Zusatz ging an ein einziges Schiff. Die 120 Mittagsberichte sagen dir viel über dieses Schiff und fast nichts über Schiffe im Allgemeinen.',
    tries: ['Schau auf den ersten p-Wert und denk daran, dass der Zusatz nichts tut. Nimm dann ein paarmal andere Schiffe.', 'Führe 500 Studien durch. Wie oft gibt der naive Test einen Fehlalarm?', 'Vergleiche 3 Schiffe mit 120 Mittagsberichten und 20 Schiffe mit 5 Mittagsberichten. Welcher Studie vertraust du?', 'Setze die Variation zwischen Schiffen auf 0. Liegt der naive Test immer noch falsch?'],
    find: 'Mittagsberichte desselben Schiffs ähneln einander. Ein Test, der jeden Bericht als eigenes Schiff zählt, glaubt viel mehr zu wissen, als er weiß, und mit einem Schiff pro Gruppe gibt er in den meisten Studien einen Fehlalarm. Die Abhilfe ist einfach: Frage, auf welche Einheit du die Behandlung angewendet hast (das Schiff, den Motor, den Zylinder), und analysiere einen Wert pro Einheit. Mehr Mittagsberichte machen jedes Schiff genauer. Nur mehr Schiffe sagen dir etwas über Schiffe. (Modul 14 zeigt, wie du alle Mittagsberichte ehrlich nutzt.)'
  }
});
