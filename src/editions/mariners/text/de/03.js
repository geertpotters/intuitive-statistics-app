'use strict';
merge(LANG.de.exp, {
  '3.1': {
    find: 'Der Koeffizient läuft von −1 bis +1. Das Vorzeichen gibt die Richtung an, die Größe sagt, wie eng die Punkte einer Geraden folgen. Er hat keine Einheit, also ist es egal, ob du in Metern oder in Seemeilen misst. Er sagt dir nicht, wie stark sich y ändert, wenn sich x ändert: Das ist die Steigung, das Thema von Modul 6. Und in einer kleinen Stichprobe kann ein einziger entfernter Punkt eine Korrelation erzeugen oder zerstören.'
  },
  '3.2': {
    title: 'Der Motor, der den Koeffizienten bricht',
    lead: 'Ein Dieselmotor braucht bei etwa 75% Last am wenigsten Brennstoff pro Kilowattstunde. Läuft er langsamer, verschwendet er Brennstoff, und treibst du ihn Richtung Volllast, verschwendet er wieder Brennstoff. Wähl den Lastbereich, in dem du misst. (Die Zahlen sind erfunden: Die Kurve deines eigenen Motors steht in seinem Prüfbericht.)',
    params: { lo: 'Niedrigste Last (%)', hi: 'Höchste Last (%)' },
    lab: { x: 'Motorlast (% der maximalen Dauerleistung)', y: 'Spezifischer Brennstoffverbrauch (g/kWh)', pt: '{t}% Last: {a} g/kWh' },
    q: 'Du misst von 50 bis 100% Last und findest eine deutliche Mulde. Wie groß wird r ungefähr sein?',
    why: 'Das Fallen und das Steigen heben sich auf, also ist keine Gerade besser als eine flache. Der Koeffizient beantwortet ehrlich seine eigene Frage: Es gibt keinen linearen Trend.',
    tries: ['Finde einen Bereich, in dem r über 0,9 liegt, und einen anderen, in dem es unter −0,9 liegt.', 'Senk die höchste Last auf 85%. Wem folgt das Vorzeichen von r jetzt?', 'Geh zurück zu 50 bis 100% und vergleich r mit ρ. Helfen Ränge?', 'Wechsle zur quadratischen Kurve. Was passiert mit R²?'],
    find: 'Eine Korrelation nahe null bedeutet, dass es keinen linearen Zusammenhang gibt. Sie bedeutet nicht, dass es keinen Zusammenhang gibt. Derselbe Motor gibt ein r nahe +1, 0 oder −1, je nachdem, welchen Lastbereich du gerade untersuchst. Ränge reparieren nur eine Beziehung, die immer weiter steigt oder immer weiter fällt, bei einer Mulde helfen sie also nicht. Was hilft, ist ein Modell mit der richtigen Form. Und diese Form kennst du erst, wenn du dir die Grafik angesehen hast.'
  },
  '3.3': {
    lead: 'Wir verlassen das Schiff für einen Moment, für das bekannteste Beispiel überhaupt. In zwanzig Regionen geht die Zahl der Störche mit der Zahl der Hausgeburten einher. Vier verschiedene Welten können diese Grafik erzeugen. Wie findest du heraus, in welcher du lebst?',
    find: 'Vier Welten, eine Grafik: Der Koeffizient sieht zwei Spalten mit Zahlen und nie die Geschichte dahinter. Neue Daten entlarven einen Zufall. Die dritte Variable konstant zu halten entlarvt eine Störvariable, aber nur eine, an die du gedacht und die du gemessen hast. Ein Experiment leistet mehr: Wenn du die Störche per Los zuteilst, kappst du jeden Pfeil, der auf sie zeigt, auch die, die du nicht kennst. An Bord ist die dritte Variable oft etwas Alltägliches, etwa die Größe des Schiffs, sein Alter oder das Wetter. Welche verbindet die Zahl der Inspektionen eines Schiffs mit der Zahl seiner Mängel?'
  },
  '3.4': {
    title: 'Sind Schlepper gefährlich?',
    lead: 'Schiffe legen mit Schleppern an, und danach notiert der Lotse, welche Sicherheitsreserve übrig war. Manche Manöver fanden bei ruhigem Wetter statt, andere bei starkem Wind. Schau dir zuerst alle Manöver zusammen an.',
    params: { gap: 'Wie viel kleiner die Reserve bei starkem Wind ist', dose: 'Zusätzliche Schleppkraft bei starkem Wind (× 10 t)', slope: 'Wahrer Effekt von 10 t mehr Pfahlzug' },
    opts: { view: { pool: 'Alle Manöver zusammen' } },
    acts: { again: 'Andere Manöver notieren' },
    reads: { all: 'Korrelation, alle Manöver', mild: 'Korrelation, ruhiges Wetter', severe: 'Korrelation, starker Wind' },
    lab: { x: 'Gesamter Pfahlzug der Schlepper (t)', y: 'Sicherheitsreserve (Punktwert)', mild: 'ruhiges Wetter', severe: 'starker Wind' },
    q: 'Bei beiden Wetterlagen geht mehr Schleppkraft mit einer größeren Reserve einher. Kann der Trend über alle Manöver nach unten gehen?',
    why: 'Wenn die Manöver bei starkem Wind die meiste Schleppkraft bekommen und trotzdem mit der kleineren Reserve enden, liegt ihre Wolke tiefer und weiter rechts. Eine Gerade durch beide Wolken fällt dann.',
    tries: ['Schau dir alle Manöver zusammen an. Würdest du die Schlepper nach Hause schicken? Teile jetzt die Gruppen.', 'Setze den Unterschied in der Schleppkraft auf 0. Was passiert mit dem Paradox?', 'Baue das Spiegelbild: Schlepper, die es bei beiden Wetterlagen schlimmer machen und insgesamt zu helfen scheinen.'],
    find: 'Das ist das Simpson-Paradox: Ein Trend, der in jeder Gruppe gilt, kehrt sich um, wenn man die Gruppen zusammenwirft. Hier ist das Wetter der Störfaktor, denn es bestimmt sowohl, wie viele Schlepper kommen, als auch, wie viel Reserve bleibt. Die Rechnung stimmt beide Male. Die Frage ist, welcher Vergleich fair ist, und nur Wissen über die Manöver kann sie beantworten. Bevor du also zusammenfasst: Welche Gruppen könnten sich in diesen Daten verstecken?'
  }
});
