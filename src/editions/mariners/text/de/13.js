'use strict';
merge(LANG.de.exp, {
  '13.1': {
    lead: 'Ein Schiff fährt langsam oder schnell, gleichlastig oder hecklastig getrimmt, und du notierst den Brennstoff, den es verbraucht. Zieh an den vier Mittelwerten und beobachte die Tabelle. Welche Zeile liest du zuerst? (Erfundene Zahlen.)',
    params: { n: 'Reisen pro Kombination' },
    reads: { e0: 'Effekt des Trimms, langsam', e1: 'Effekt des Trimms, schnell', avg: 'Mittlerer Effekt des Trimms' },
    lab: { y: 'Brennstoff (t pro Tag)', n0: 'gleichlastig', n1: 'hecklastig', w0: 'langsam', w1: 'schnell', ix: 'Geschwindigkeit × Trimm', w: 'Geschwindigkeit', n: 'Trimm', cap: 'Zweifaktorielle ANOVA der Reisen im Diagramm (fett: p unter 0,05)' },
    q: 'Hecklastiger Trimm kostet bei niedriger Geschwindigkeit 4 t pro Tag und spart bei hoher Geschwindigkeit 4 t pro Tag. Was sagt der Haupteffekt des Trimms?',
    why: 'Der Haupteffekt ist das Mittel von +4 und −4, und das ist 0. Die Tabelle stimmt, und trotzdem ist der Schluss „der Trimm spielt keine Rolle“ Unsinn.'
  },
  '13.2': {
    lead: 'Einige Reisen fielen aus, also sind die vier Gruppen nicht mehr gleich groß. Und plötzlich hängt der p-Wert davon ab, welchen Faktor du zuerst tippst.',
    params: { sizes: 'Reisen pro Kombination', ew: 'Wahrer Effekt der Geschwindigkeit', en: 'Wahrer Effekt des Trimms' },
    reads: { n: 'Reisen pro Kombination', w: 'p für Geschwindigkeit, über alle Typen', nu: 'p für Trimm, über alle Typen' },
    lab: { y: 'Brennstoff (t pro Tag)', n0: 'gleich', n1: 'Heck', w0: 'langsam', w1: 'schnell', w: 'p für Geschwindigkeit', n: 'p für Trimm', t1: 'Typ I, Geschwindigkeit zuerst', t1r: 'Typ I, Trimm zuerst' },
    o: ['Wenn die Gruppen gleich groß sind', 'Wenn es viele Reisen gibt', 'Nie'],
    tries: ['Beginne mit überall 6 Reisen und vergleiche die vier Zeilen der Tabelle.', 'Nimm 2, 9, 9, 2. Die meisten schnellen Reisen wurden jetzt gleichlastig gefahren. Wie weit gehen die p-Werte auseinander?', 'Setze den Effekt der Geschwindigkeit auf 0, behalte einen Effekt von 5 für den Trimm und nimm die ungleichsten Gruppen. Welcher Typ beschuldigt die Geschwindigkeit ohne Grund?', 'Füge eine Interaktion hinzu. Welche Typen ändern sich am meisten?'],
    find: 'In einem unbalancierten Versuchsplan überlappen die Faktoren: Wurden die meisten schnellen Reisen gleichlastig gefahren, gehört ein Teil der Variation zu beiden. Typ I gibt diesen Teil dem Faktor, den du zuerst getippt hast. Typ II testet jeden Haupteffekt nach dem anderen, egal in welcher Reihenfolge, und ist ohne starke Interaktion eine gute Wahl. Typ III korrigiert für alles, auch für die Interaktion, und braucht eine besondere Kodierung (Experiment 13.4). Keiner davon ist falsch, aber sie beantworten verschiedene Fragen. Die Standardfunktion aov() von R verwendet Typ I, und Daten aus dem täglichen Dienst sind kaum je balanciert, also prüfe zuerst deine Gruppengrößen.'
  },
  '13.3': {
    lead: 'Die Interaktion ist da. Jetzt willst du wissen, bei welcher Geschwindigkeit der Trimm einen Unterschied macht. Drei Trimmlagen, zwei Geschwindigkeiten und viele mögliche Vergleiche.',
    params: { e: 'Effekt des vollen Trimms, langsam', ix: 'Zusätzlicher Effekt des vollen Trimms, schnell', n: 'Reisen pro Kombination' },
    opts: { within: { water: 'Trimmlagen, innerhalb jeder Geschwindigkeit', nutrient: 'Geschwindigkeiten, innerhalb jeder Trimmlage' } },
    lab: { y: 'Brennstoff (t pro Tag)', nx: 'Hecklastiger Trimm', w0: 'langsam', w1: 'schnell', dx: 'Unterschied (t pro Tag), mit 95%-Intervall' },
    o: ['Ein t-Test braucht mehr Reisen', 'Jeder weitere Test ist eine weitere Chance auf einen Fehlalarm', 'Ein t-Test kann nicht mit Geschwindigkeit umgehen'],
    why: 'Drei Trimmlagen ergeben drei Paare pro Geschwindigkeit, also sechs Tests. Das ist das multiple Testen aus Modul 7, durch die Hintertür.',
    tries: ['Vergleiche die Trimmlagen innerhalb jeder Geschwindigkeit, mit und ohne Korrektur. Was passiert mit den Intervallen?', 'Vergleiche jetzt die Geschwindigkeiten innerhalb jeder Trimmlage. Macht die Korrektur noch einen Unterschied? Warum (nicht)?', 'Stelle beide Effekte auf 0 und wiederhole das Experiment viele Male ohne Korrektur. Wie oft wird etwas signifikant?'],
    find: 'Ein einfacher Effekt ist der Effekt eines Faktors innerhalb einer Stufe des anderen. Geschätzte Randmittel (emmeans in R) nehmen sie aus dem ganzen Modell, also nutzt jeder Vergleich die Variation aller Reisen, und sie können für die Anzahl der Vergleiche korrigieren. Die Korrektur wirkt pro Stufe: Mit nur zwei Geschwindigkeiten gibt es einen Vergleich pro Trimmlage, und dann hat Tukey nichts zu korrigieren. Wähle die Richtung, die zu deiner Frage passt, bevor du auf die Ergebnisse schaust.'
  },
  '13.4': {
    lead: 'Ein Datensatz, ein Modell, eine Zeile in der Tabelle: der Effekt der Geschwindigkeit, Typ III. Ändere jetzt die Kodierung der Faktoren und schau auf den p-Wert. Kein Schiff hat sich bewegt.',
    params: { base: 'Referenzstufe des Trimms', n: 'Reisen pro Kombination' },
    opts: { base: { poor: 'Gleichlastig', rich: 'Hecklastig' } },
    reads: { p: 'p für „den Effekt der Geschwindigkeit“' },
    lab: { y: 'Brennstoff (t pro Tag)', n0: 'gleichlastig', n1: 'hecklastig', w0: 'langsam', w1: 'schnell', c1: 'Treatment, Referenz gleichlastig', c2: 'Treatment, Referenz hecklastig', cap: 'Typ-III-Test der Geschwindigkeit, dieselben Daten (fett: p unter 0,05)', avg: 'Geschwindigkeit, gemittelt über beide Trimmlagen', at0: 'Geschwindigkeit, nur gleichlastig', at1: 'Geschwindigkeit, nur hecklastig' },
    q: 'Du änderst die Referenzstufe des Trimms von gleichlastig auf hecklastig. Was passiert mit dem Typ-III-Test der Geschwindigkeit?',
    why: 'Mit Treatment-Kodierung bedeutet „der Effekt der Geschwindigkeit“: der Effekt auf der Referenzstufe des Trimms. Eine andere Referenz ist eine andere Frage.',
    tries: ['Vergleiche die drei Zeilen der Tabelle. Welche würdest du als Effekt der Geschwindigkeit berichten?', 'Stelle die Interaktion auf 0. Wie groß ist der Unterschied zwischen den drei Kodierungen jetzt?', 'Achte auf die dicke schwarze Linie in der Grafik, während du die Kodierung änderst.'],
    find: 'Mit der Standardkodierung von R (Treatment-Kontraste) und einer Interaktion im Modell schaut ein Typ-III-Test der Geschwindigkeit nur auf eine Trimmlage. Die Ausgabe erwähnt das nicht. Mit Sum-to-zero-Kodierung testest du den Effekt der Geschwindigkeit, gemittelt über die Trimmlagen, und das ist, was die meisten Leute zu lesen glauben. Das ist auch der Hauptgrund, warum R und andere Statistikprogramme sich über dieselben Daten manchmal uneinig sind. Leg also die Kontraste fest, bevor du nach Typ III fragst, und gib in deinem Bericht an, was du verwendet hast.'
  }
});
