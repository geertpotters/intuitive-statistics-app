'use strict';
merge(LANG.de.exp, {
  '15.1': {
    title: 'Und die Dichtungen, die nichts taten?',
    lead: 'Du verfolgst 60 Wellendichtungen von Pumpen ab dem Tag ihres Einbaus. Nach vierzehn Monaten endet die Studie, und manche Dichtungen haben nicht versagt. Was machst du mit ihnen? (Erfundene Zahlen.)',
    params: { how: 'Was machst du mit den Dichtungen, die nicht versagt haben?', mean: 'Wahre mittlere Lebensdauer einer Dichtung (Monate)', end: 'Ende der Studie (Monat)' },
    opts: { how: { event: 'Den letzten Monat notieren' } },
    acts: { again: 'Andere Dichtungen nehmen' },
    reads: { d: 'Während der Studie versagt', c: 'Am Ende noch in Betrieb' },
    lab: { x: 'Monat', y: 'Noch in Betrieb', lanes: 'Eine Linie pro Dichtung', ger: 'nicht bestanden', cen: 'am Ende noch in Betrieb', med: 'Median (Monate)', avg: 'Mittelwert (Monate)', left: 'Nach der Studie übrig', cap: 'Drei Arten, dieselben Dichtungen zu behandeln', h: { event: 'Letzter Monat' } },
    q: 'Du lässt alle Dichtungen weg, die nicht versagt haben, und berechnest die mittlere Lebensdauer der anderen. Was bekommst du?',
    o: ['Eine gute Schätzung', 'Eine zu kurze Lebensdauer', 'Eine zu lange Lebensdauer'],
    why: 'Du hast genau die besten Dichtungen entfernt. Übrig bleiben die, die früh versagten.',
    tries: ['Vergleiche die drei Kurven mit der wahren. Welche folgt ihr?', 'Beende die Studie nach 6 Monaten und dann nach 40 Monaten. Wann ist es am wichtigsten, was du tust?', 'Den letzten Monat zu notieren ergibt einen brauchbaren Median. Schau auf den Mittelwert und auf das Ende der Kurve. Was geht dort schief?'],
    find: 'Eine Dichtung, die in Monat 14 noch arbeitet, ist kein fehlender Wert. Du weißt etwas über sie: Sie hält länger als 14 Monate. Das ist eine zensierte Beobachtung. Lässt du sie weg, wirfst du die besten Dichtungen weg, und notierst du 14 als ihre Lebensdauer, erfindest du einen Ausfall, den niemand gesehen hat. Behalte sie und markiere sie als zensiert, und die Methode nutzt genau das, was du weißt. (Der Mittelwert der zensierten Fassung nimmt an, dass die Ausfallwahrscheinlichkeit jeden Monat gleich bleibt, dass Dichtungen also nicht verschleißen. Der Median und die Kurve brauchen das nicht.)'
  },
  '15.2': {
    lead: 'Zehn Dichtungen, vierzehn Monate. Zieh das Ende einer Linie in einen anderen Monat, oder erkläre eine Dichtung für zensiert, und sieh, wie die Kurve entsteht.',
    acts: { again: 'Andere Dichtungen nehmen', all: 'Alle Dichtungen versagen lassen' },
    reads: { ev: 'Versagt', med: 'Median (Monate)', end: 'Bei der letzten Beobachtung noch in Betrieb' },
    lab: { lanes: 'Dichtung', seed: 'Dichtung {n}', day: 'Monat {d}', x: 'Monat', y: 'Noch in Betrieb', tog: 'Tippe eine Nummer an, um diese Dichtung zu zensieren oder es rückgängig zu machen:', ger: 'nicht bestanden', cen: 'zensiert (in diesem Monat zuletzt in Betrieb gesehen)', day0: 'Monat', ev: 'Versagt', cap: 'Die Rechnung: nur die Zeitpunkte, an denen eine Dichtung versagte' },
    q: 'Ein Schiff wird in Monat 6 verkauft, und seine Dichtung verlässt deine Studie, während sie noch arbeitet. Was macht die Kurve in Monat 6?',
    why: 'Nichts hat versagt, also gibt es keine Stufe. Aber von da an stehen weniger Dichtungen unter Risiko, und jeder weitere Ausfall wiegt schwerer.',
    tries: ['Folge der Tabelle von oben nach unten und multipliziere die Brüche selbst.', 'Zensiere eine frühe Dichtung und vergleiche die späteren Stufen davor und danach.', 'Lass die letzte Dichtung versagen oder nicht. Wo endet die Kurve jeweils?', 'Zeige das Intervall. Warum wird es nach rechts breiter?'],
    find: 'An jedem Zeitpunkt, an dem etwas versagt, fragst du: Wie viele standen noch unter Risiko, und welcher Anteil davon kam durch? Die Kurve ist das Produkt all dieser Anteile. Eine zensierte Dichtung zählt zu denen unter Risiko bis zum letzten Mal, als du sie gesehen hast, und verlässt die Rechnung dann still (der kleine Strich auf der Kurve). So nutzt die Methode jede Dichtung so lange, wie sie verfolgt wurde. Rechts sind nur noch wenige Dichtungen übrig, und dort ist die Kurve am unsichersten.'
  },
  '15.3': {
    title: 'Welche versagt zuerst?',
    lead: 'Ein neuer Typ Wellendichtung hält länger als der jetzige, so behauptet es der Lieferant. Zwei Kurven, ein Test und eine Zahl für den Unterschied.',
    params: { a: 'Mittlere Lebensdauer, neuer Typ (Monate)', b: 'Mittlere Lebensdauer, jetziger Typ (Monate)', n: 'Dichtungen pro Gruppe', end: 'Ende der Studie (Monat)' },
    acts: { again: 'Andere Dichtungen nehmen', many: 'Die Studie 100-mal wiederholen' },
    reads: { ma: 'Median, neuer Typ (Monate)', mb: 'Median, jetziger Typ (Monate)', hr: 'Hazard Ratio, neu gegen jetzig', pw: 'Studien mit p unter 0,05' },
    lab: { x: 'Monat', y: 'Noch in Betrieb', a: 'neuer Typ', b: 'jetziger Typ', est: 'neu gegen jetzig' },
    q: 'Die Hazard Ratio des neuen gegen den jetzigen Typ ist 0,5. Was bedeutet das?',
    o: ['Neue Dichtungen halten halb so lange', 'Zu jedem Zeitpunkt hat eine neue Dichtung, die noch arbeitet, die halbe Ausfallwahrscheinlichkeit', 'Die Hälfte der neuen Dichtungen versagt'],
    why: 'Der Hazard ist die Wahrscheinlichkeit, dass es jetzt passiert, für die, denen es noch nicht passiert ist. Das Verhältnis vergleicht das zwischen den Gruppen.',
    tries: ['Gib beiden Typen dieselbe mittlere Lebensdauer und wiederhole die Studie 100-mal. Wie oft ist der Unterschied signifikant, und wie oft sollte er es sein?', 'Nimm 7 Monate für den jetzigen Typ. Wie viele Dichtungen brauchst du, um zu zeigen, dass der neue besser ist?', 'Beende die Studie in Monat 4. Was verlierst du, und ist es so viel, wie du erwartet hast?'],
    find: 'Der Log-Rank-Test vergleicht zwei ganze Kurven: Bei jedem Ausfall prüft er, ob sich die Ausfälle so auf die Gruppen verteilen, wie man es nach den Zahlen unter Risiko erwartet. Er liefert einen p-Wert und keine Größe. Das Cox-Modell liefert eine Größe, die Hazard Ratio, und kann auch andere Variablen berücksichtigen, etwa den Druck oder die gepumpte Flüssigkeit. Lies sie wie in Modul 9: 1 bedeutet kein Unterschied, und unter 1 bedeutet weniger Ausfälle zu jedem Zeitpunkt, also ein längeres Leben. Das Modell nimmt an, dass das Verhältnis während der ganzen Studie gleich bleibt, und hier stimmt das, denn so haben wir es simuliert.'
  },
  '15.4': {
    lead: 'Dichtungen verschwinden vor dem Ende aus deiner Studie. Manchmal hat das nichts mit ihrem Zustand zu tun (das Schiff wurde verkauft). Manchmal ersetzt der Ingenieur sie, weil sie zu lecken beginnen. Der Computer behandelt beides gleich.',
    params: { why: 'Warum verlassen Dichtungen die Studie?', n: 'Dichtungen' },
    opts: { why: { sick: 'Weil sie kurz vor dem Versagen stehen' } },
    acts: { again: 'Andere Dichtungen nehmen' },
    reads: { mt: 'Wahre mediane Lebensdauer (Monate)', me: 'Geschätzte mediane Lebensdauer (Monate)', st: 'In Monat 14 wirklich in Betrieb', se: 'In Monat 14 geschätzt in Betrieb' },
    lab: { x: 'Monat', y: 'Noch in Betrieb' },
    q: 'Dichtungen, die kurz vor dem Versagen stehen, werden ersetzt und als zensiert notiert. Wie sieht die Kurve aus?',
    why: 'Ihre Ausfälle erscheinen nie in den Daten. Die Methode nimmt an, sie hätten so gut gehalten wie die anderen.',
    tries: ['Vergleiche die beiden Gründe bei gleichem Anteil herausgenommener Pumpen. Was passiert mit der schwarzen Kurve?', 'Lass 80% aus einem anderen Grund gehen. Ist die Kurve jetzt falsch oder nur unsicher?', 'Nimm 500 Dichtungen, die gehen, weil sie kurz vor dem Versagen stehen. Hilft eine größere Studie?'],
    find: 'Kaplan–Meier nimmt an, dass eine zensierte Dichtung dieselben Aussichten hatte wie die Dichtungen, die blieben. Hat der Grund für das Ausscheiden mit dem Ergebnis zu tun, stimmt das nicht, und die Kurve ist systematisch falsch, wie groß die Studie auch ist. Nichts in der Ausgabe warnt dich, und kein Befehl repariert es. Gute Wartung macht diese Falle sogar häufig: Je besser der Ingenieur, desto weniger Ausfälle in den Aufzeichnungen. Schreib also auf, warum jedes Teil ersetzt wurde, zähle den Ersatz einer leckenden Dichtung als Ereignis, und berichte, wie viele aus welchem Grund ausschieden.'
  }
});
