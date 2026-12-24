'use strict';
merge(LANG.de.exp, {
  '11.1': {
    find: 'Die erste Hauptkomponente ist die Richtung, in der die Daten am stärksten streuen. Die zweite steht im rechten Winkel dazu und nimmt, was übrig bleibt. Beim Drehen der Achsen geht nichts verloren, denn die Gesamtvarianz bleibt gleich. Du verlierst erst etwas, wenn du die Komponenten weglässt, die wenig beitragen, und das ist ein gutes Geschäft, wenn die Messungen korreliert sind, wie es die Temperaturen der Zylinder eines Motors meist sind. Mit 4 oder 500 Dimensionen funktioniert es genauso, nur können wir es nicht mehr zeichnen.'
  },
  '11.2': {
    title: 'Niemand hat ihr von den Schiffstypen erzählt',
    lead: 'Vier Messungen an jedem von 150 Schiffen oder 500 Sensorkanäle von 40 Motoren. Die PCA presst sie in ein flaches Bild, ohne zu wissen, welches Schiff oder welcher Motor was ist. (Beide Datensätze sind erfunden.)',
    params: { sh: 'Sensoren: Verschiebung bei schadhaften Motoren', k: 'Sensoren: wie viele sich unterscheiden' },
    opts: { data: { iris: 'Schiffe', genes: 'Sensoren' } },
    acts: { again: 'Andere Sensoren simulieren' },
    reads: { top: 'Die zehn wichtigsten Sensoren von PC1, die sich wirklich unterscheiden' },
    lab: { pic: 'Scores der Schiffe oder Motoren', gene: 'Sensor', t: 'schadhaft', kg: 'Sensor, der sich wirklich unterscheidet', vars: ['Breite', 'Tiefgang', 'Länge', 'Fahrt'], kinds: ['Massengutfrachter', 'Tanker', 'Containerschiff'] },
    q: 'In den Sensordaten zeigen PC1 und PC2 nur etwa 15% der Variation. Ist das Bild nutzlos?',
    why: 'Die meiste Variation ist Rauschen, das jeder Sensor für sich hat. Was viele Sensoren gemeinsam haben, landet in der ersten Komponente.',
    tries: ['Schau dir die Schiffe ohne die Gruppen an. Wie viele Gruppen würdest du sehen? Blende sie dann ein.', 'Nimm die Sensoren und verringere die Verschiebung Schritt für Schritt. Wann verschmelzen die Gruppen?', 'Welche Sensoren wiegen in PC1 am schwersten? Und wenn sich nur 5 Sensoren unterscheiden?', 'Vergleiche die Balkendiagramme beider Datensätze. Wo ist der Knick?'],
    find: 'Die Scores sind die Positionen deiner Schiffe im neuen Bild: Schiffe, die nahe beieinanderliegen, ähneln sich. Die Ladungen sagen dir, aus welchen Messungen eine Komponente besteht. Das Balkendiagramm (der Screeplot) zeigt, wie viel jede Komponente beiträgt. Die PCA hat die Containerschiffe ungefragt abgesondert, und das macht sie zu einer schönen Art, deine Daten zu erkunden. Massengutfrachter und Tanker überlappen, denn ihre Rümpfe sehen ähnlich aus. Aber die PCA ist kein Test, und eine Lücke, die du siehst, ist eine Hypothese für die nächste Studie.'
  },
  '11.3': {
    lead: 'Dieselben 150 Schiffe, aber du darfst die Einheit einer Messung wählen: der Länge. Kein Schiff wird auch nur einen Zentimeter länger.',
    params: { unit: 'Einheit der Länge (Breite und Tiefgang bleiben in m)' },
    opts: { unit: { km: 'km', ft: 'Fuß' } },
    reads: { w: 'Teil von PC1, der aus der Länge besteht' },
    lab: { pic: 'Scores der Schiffe' },
    q: 'Du drückst die Länge in Zentimetern statt in Kilometern aus, ohne zu skalieren. Was wird aus PC1?',
    o: ['Dasselbe wie zuvor', 'Fast nur die Länge', 'Fast nur die anderen drei'],
    why: 'Die Zahlen werden 100 000-mal größer, und ihre Standardabweichung auch. Die PCA sucht Varianz, und dort findet sie sie.',
    tries: ['Geh die vier Einheiten ohne Skalierung durch. In welcher Einheit verschwindet die Länge?', 'In Zentimetern zeigt PC1 100% der Variation. Ist das eine gute Nachricht?', 'Schalte jetzt die Skalierung ein und gehe die Einheiten noch einmal durch.']
  },
  '11.4': {
    tab: 'Logger oder Schaden',
    lead: 'Vierzig Motoren, gesunde und schadhafte, wurden mit zwei Typen von Datenloggern aufgezeichnet. Das Bild zeigt zwei saubere Gruppen. Aber Gruppen wovon?',
    params: { bat: 'Verschiebung zwischen den Loggern (61 Sensoren)', bio: 'Verschiebung zwischen gesund und schadhaft (50 Sensoren)' },
    opts: { col: { group: 'Zustand', batch: 'Logger' }, lay: { cross: 'Beide Zustände auf beiden Loggern', same: 'Jeder Zustand auf einem eigenen Logger' } },
    acts: { again: 'Andere Motoren nehmen' },
    reads: { g1: 'PC1 / PC2 durch den Zustand erklärt (R²)', b1: 'PC1 / PC2 durch den Logger erklärt (R²)' },
    lab: { pic: 'Scores der Motoren', t: 'schadhaft', r1: 'Logger 1', r2: 'Logger 2', batch: 'der Logger', bio: 'der Zustand' },
    q: 'Die Motoren bilden zwei klare Gruppen entlang PC1. Was tust du zuerst?',
    o: ['Alarm schlagen', 'Die Punkte nach Logger, Schiff und Datum einfärben', 'Alle Sensoren testen'],
    why: 'PC1 zeigt die größte Quelle der Variation, was immer sie ist. Bevor du es einen Schaden nennst, schließ die Geräte aus.',
    tries: ['Schau dir das nach Zustand gefärbte Bild an. Färbe es dann nach Logger.', 'Wo im Bild zeigt sich der Zustand?', 'Nimm die Verschiebung zwischen den Loggern weg. Wem folgt PC1 jetzt?', 'Gib jedem Zustand einen eigenen Logger. Kann dir noch irgendeine Farbe helfen?'],
    find: 'Die PCA findet das lauteste Signal und weiß nicht, woher es kommt. Hier ist das der Logger, und der Zustand des Motors kommt erst an zweiter Stelle. Das Bild nach allem einzufärben, was du über die Motoren weißt, ist eine billige Kontrolle und eine der besten Anwendungen der PCA. Wurden beide Zustände mit beiden Loggern aufgezeichnet, kannst du noch für den Logger korrigieren. Hatte jeder Zustand seinen eigenen Logger, sind die zwei ein und dasselbe, und kein Bild oder Modell kann sie trennen (Experiment 10.1).'
  }
});
