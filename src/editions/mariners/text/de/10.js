'use strict';
merge(LANG.de.exp, {
  '10.1': {
    title: 'Die Beschichtung, die ein Kalender war',
    lead: 'Vierundzwanzig Stahlplatten, davon zwölf mit einer neuen Beschichtung, gehen in zwei Läufen durch die Salzsprühkammer. Der zweite Lauf liefert andere Werte als der erste, wie das bei solchen Kammern so ist. Entscheide, welche Platten in welchen Lauf kommen, oder tippe eine Platte an, um sie zu verschieben.',
    params: { eff: 'Wahrer Effekt der neuen Beschichtung' },
    acts: { again: 'Andere Platten nehmen' },
    lab: { at: 'Platte {n} mit der neuen Beschichtung, in den anderen Lauf verschieben', ac: 'Platte {n} mit der alten Beschichtung, in den anderen Lauf verschieben', hint: 'Tippe eine Platte an, um sie in den anderen Lauf zu verschieben.', y: 'Rostunterwanderung (mm)', c: 'alte Beschichtung', t: 'neue Beschichtung' },
    q: 'Alle Platten mit der neuen Beschichtung waren in Lauf 1 und alle anderen in Lauf 2. Wie korrigierst du hinterher für den Lauf?',
    why: 'Die neue Beschichtung und „Lauf 1“ sind dieselben Platten. Jeder Unterschied kann von beidem kommen, und nichts in den Daten hält die zwei auseinander.',
    tries: ['Beginne mit den Platten, wie sie hereinkamen, und vergleiche die Schätzung mit der Wahrheit. Dreh dann den Unterschied zwischen den Läufen um.', 'Verschiebe eine einzige Platte mit der neuen Beschichtung in den anderen Lauf. Was wird möglich?', 'Wähle je Lauf die Hälfte jeder Gruppe. Spielt es noch eine Rolle, wie groß der Unterschied zwischen den Läufen ist?', 'Lass einige Male das Los entscheiden. Ist die Aufteilung immer ausgewogen?'],
    find: 'Fallen Lauf und Beschichtung zusammen, kann keine Analyse sie trennen, und der Versuch ist verloren, wie genau du auch gemessen hast. Kommen beide Gruppen in beiden Läufen vor, wird der Unterschied zwischen den Läufen zu einer Störgröße, die du ins Modell aufnehmen kannst. Losen sorgt meist dafür, und Blockbildung (die Hälfte jeder Gruppe in jedem Lauf) garantiert es. Beides kostet dich nichts außer etwas Nachdenken, bevor du anfängst. Dieselbe Falle wartet an Bord: eine neue Einstellung auf der Hinreise und die alte auf dem Heimweg.'
  },
  '10.2': {
    title: 'Vierundzwanzig Flaschen, wie viele Motoren?',
    lead: 'Du hast Geld für 24 Analysen des Eisengehalts im Schmieröl. Beprobst du 24 Motoren je einmal oder 3 Motoren je 8-mal? Jede Wolke im linken Diagramm ist ein Motor.',
    params: { wells: 'Flaschen pro Motor', sa: 'Standardabweichung zwischen Motoren', sw: 'Standardabweichung zwischen Flaschen eines Motors' },
    reads: { a: 'Anzahl der Motoren', claim: 'Standardfehler, wenn du Flaschen zählst' },
    lab: { x: 'Motor', y: 'Eisen im Öl (ppm)', wx: 'Flaschen pro Motor', kclaim: 'was du glaubst, wenn jede Flasche zählt' },
    q: 'Du zahlst immer für 24 Analysen. Welcher Plan ergibt den genauesten Mittelwert für diesen Motortyp?',
    o: ['1 Motor, 24 Flaschen', '3 Motoren, je 8 Flaschen', '24 Motoren, je 1 Flasche'],
    why: 'Die Motoren unterscheiden sich voneinander, und nur mehr Motoren können das herausmitteln. Mehr Flaschen pro Motor mitteln nur das Rauschen der Probenahme und des Labors heraus.',
    tries: ['Geh von 1 auf 24 Flaschen pro Motor und verfolge beide Linien im rechten Diagramm.', 'Setze die Variation zwischen Motoren auf 0. Unterscheiden sich die zwei Arten von Wiederholungen noch?', 'Mach die Flaschen sehr verrauscht (4) und die Motoren fast gleich (0,5). Wann zahlen sich zusätzliche Flaschen aus?'],
    find: 'Die Flaschen sind technische Wiederholungen: Sie sagen dir mehr über denselben Motor. Die Motoren sind die echten Wiederholungen, und dein Schluss handelt von Motoren. Zählst du Flaschen, bekommst du einen kleinen Standardfehler, den du nicht verdient hast. Zusätzliche Flaschen sind nützlich, wenn die Probenahme selbst verrauscht ist, aber mittle sie pro Motor, bevor du irgendetwas anderes tust. (In der Praxis kostet es mehr, einen weiteren Motor zu erreichen, als eine weitere Flasche zu füllen, also ist der beste Plan oft ein Kompromiss.)'
  },
  '10.3': {
    lead: 'Im Brückensimulator vergleichst du eine neue Anzeige mit der alten. Du kannst acht Offiziere pro Tag testen, also brauchen 24 Offiziere drei Tage. Und kein Tag gleicht dem anderen: ein anderer Ausbilder, ein anderes Szenario. Wie hältst du die Tage aus deinem Ergebnis heraus?',
    params: { eff: 'Wahrer Effekt der neuen Anzeige' },
    reads: { n: 'Offiziere mit der neuen Anzeige, pro Tag' },
    lab: { y: 'Punktzahl in der Übung', yadj: 'Punktzahl, für den Tag korrigiert', c: 'alte Anzeige', t: 'neue Anzeige', bx: 'Effekt der neuen Anzeige, mit 95%-Intervall' },
    q: 'Jeden Tag benutzen vier Offiziere die neue Anzeige und vier die alte. Du vergisst, den Tag ins Modell aufzunehmen. Was passiert?',
    tries: ['Schalte bei je vier pro Tag den Tag im Modell ein und aus. Was passiert mit der Schätzung und was mit dem Intervall?', 'Teile jetzt alle Offiziere per Los zu. Wie verteilt sich die neue Anzeige über die Tage?', 'Stelle den Unterschied zwischen den Tagen auf 0. Schadet es, den Tag im Modell zu haben?'],
    find: 'Ein Block ist eine Gruppe von Einheiten, die einander ähneln: ein Tag, ein Schiff, eine Wache. Kommt jede Behandlung in jedem Block vor, vergleichst du Gleiches mit Gleichem, und das Modell kann den Unterschied zwischen den Blöcken aus dem Rauschen nehmen. So findest du Effekte, die sonst untergehen würden. Die Faustregel: Bilde Blöcke aus dem, was du kennst, und überlass den Rest dem Los.'
  },
  '10.4': {
    lead: 'Eine neue Antifouling-Beschichtung senkt den Mehrverbrauch, den ein bewachsener Rumpf kostet, auf Schiffen, die fast immer fahren. Tut sie dasselbe auf Schiffen, die oft untätig vor Anker liegen? Du testest alle vier Kombinationen von Einsatz und Beschichtung. (Erfundene Zahlen.)',
    params: { ge: 'Effekt des Stillliegens', dr: 'Effekt der neuen Beschichtung auf viel fahrenden Schiffen', ix: 'Interaktion: zusätzlicher Effekt der Beschichtung auf stillliegenden Schiffen', n: 'Schiffe pro Kombination' },
    reads: { e0: 'Effekt der Beschichtung, viel fahrende Schiffe', e1: 'Effekt der Beschichtung, stillliegende Schiffe', avg: 'Mittlerer Effekt der Beschichtung' },
    lab: { y: 'Mehrverbrauch durch Bewuchs (%)', b0: 'alte Beschichtung', b1: 'neue Beschichtung', a0: 'viel fahrende Schiffe', a1: 'stillliegende Schiffe' },
    o: ['Die Beschichtung hat keinen Effekt', 'Die Beschichtung hat auf beiden Arten von Schiffen denselben Effekt', 'Die zwei Arten von Schiffen unterscheiden sich nicht'],
    why: 'Parallele Linien steigen oder fallen um denselben Betrag. Der Effekt der Beschichtung hängt nicht vom Einsatz des Schiffs ab, also gibt es keine Interaktion.',
    tries: ['Stelle die Interaktion auf 0. Was machen die Linien, und was macht ihr p-Wert?', 'Setze den Effekt der Beschichtung auf −3 und die Interaktion auf 5. Was passiert mit dem mittleren Effekt der Beschichtung, und welchem Reeder würde diese Zahl helfen?', 'Verringere die Anzahl der Schiffe auf 3. Kannst du dem Bild noch trauen?'],
    find: 'Linien, die nicht parallel sind, zeigen eine Interaktion: Der Effekt des einen Faktors hängt vom anderen ab. Dann ist der mittlere Effekt eine schlechte Zusammenfassung, wie in der Ausgangslage, in der die Beschichtung auf viel fahrenden Schiffen Brennstoff spart und auf stillliegenden nichts bewirkt. (Viele Beschichtungen brauchen die Strömung des Wassers, um sauber zu bleiben.) Berichte also zuerst die Interaktion. Du siehst sie nur, weil du alle Kombinationen getestet hast. Hättest du die Beschichtung nur auf viel fahrenden Schiffen getestet, wäre dir die Geschichte entgangen. Modul 13 geht darauf weiter ein.'
  }
});
