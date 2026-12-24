'use strict';
merge(LANG.de.exp, {
  '14.1': {
    lead: 'Acht Schwesterschiffe, von denen manche 20 Mittagsberichte schickten und andere nur einen. Was ist deine beste Schätzung für den Brennstoffverbrauch jedes Schiffs? (Erfundene Zahlen.)',
    params: { sa: 'Standardabweichung zwischen Schiffen', sw: 'Standardabweichung zwischen Berichten eines Schiffs' },
    acts: { again: 'Andere Schiffe nehmen' },
    reads: { one: 'Zum Mittelwert gezogen, Schiffe mit 1 Bericht', many: 'Zum Mittelwert gezogen, Schiffe mit 20 Berichten' },
    lab: { x: 'Anzahl der Mittagsberichte jedes Schiffs', y: 'Brennstoff (kg pro Seemeile)', true: 'wahrer Verbrauch' },
    q: 'Das Schiff mit einem einzigen Bericht hat einen sehr hohen Wert. Was macht das gemischte Modell daraus?',
    o: ['Es nimmt den Wert, wie er ist', 'Es schätzt etwas, das näher am Gesamtmittelwert liegt', 'Es lässt das Schiff weg'],
    why: 'Ein einzelner Bericht kann leicht zufällig hoch sein, nach einem Tag Gegenwind. Die anderen Schiffe sagen dem Modell, wie ein normaler Verbrauch aussieht, und es nutzt dieses Wissen.',
    tries: ['Vergleiche das erste Schiff mit dem letzten. Welcher orange Punkt hat sich am weitesten von seinem blauen entfernt?', 'Lass die Schiffe sich stark unterscheiden (12) und die Berichte sehr wenig (1). Wie viel wird jetzt geborgt?', 'Setze die Unterschiede zwischen den Schiffen auf 0. Wo landen die orangen Punkte, und ist das klug?'],
    find: 'Ein gemischtes Modell wählt den Mittelweg zwischen zwei Extremen: jedes Schiff für sich zu behandeln und so zu tun, als wären alle Schiffe gleich. Ein Schiff mit vielen Berichten spricht für sich selbst, und ein Schiff mit wenigen Berichten lehnt sich an die anderen an. Die Schätzungen schrumpfen zum Gesamtmittelwert hin, und im Mittel kommen sie der Wahrheit näher. Wie stark sie schrumpfen, hängt von den zwei Quellen der Variation ab, und das Modell schätzt beide aus den Daten.'
  },
  '14.2': {
    title: 'Die beschichteten Schiffe, diesmal richtig',
    lead: 'Zwölf Schiffe, von denen sechs eine neue Rumpfbeschichtung bekommen, mit mehreren Mittagsberichten pro Schiff. Ein gewöhnliches lineares Modell zählt alle Berichte als unabhängig. Ein gemischtes Modell weiß, welche Berichte zu welchem Schiff gehören.',
    params: { sa: 'Standardabweichung zwischen Schiffen', k: 'Mittagsberichte pro Schiff', eff: 'Wahrer Effekt der Beschichtung' },
    reads: { sd: 'Geschätzte Standardabweichung, zwischen / innerhalb von Schiffen' },
    lab: { x: 'Schiff', y: 'Brennstoff (kg pro Seemeile)', c: 'alte Beschichtung', d: 'neue Beschichtung', dx: 'Effekt der neuen Beschichtung, mit 95%-Intervall' },
    q: 'Du gehst von 10 auf 50 Mittagsberichte pro Schiff, weiterhin mit 12 Schiffen. Was passiert mit dem Standardfehler des gemischten Modells?',
    why: 'Mehr Berichte sagen dir nur genauer, wie es diesen 12 Schiffen geht. Der Unterschied zwischen Schiffen bleibt, und es sind immer noch nur 12.',
    tries: ['Vergleiche die beiden Intervalle. Wievielmal größer ist das ehrliche?', 'Geh von 2 auf 50 Berichte und achte auf die Fehlalarme des gewöhnlichen Modells.', 'Setze die Standardabweichung zwischen den Schiffen auf 0. Sind sich die zwei Modelle noch uneinig?'],
    find: 'Beide Modelle liefern dieselbe Schätzung, aber das gewöhnliche glaubt, es habe 120 unabhängige Beobachtungen gesehen. Sein Standardfehler ist viel zu klein, und selbst ganz ohne Effekt schlägt es noch in einem großen Teil der Versuche Alarm. Das gemischte Modell teilt die Variation in zwei Teile, zwischen Schiffen und innerhalb von Schiffen, und beurteilt die Beschichtung an der Variation zwischen Schiffen. Du darfst jeden Bericht behalten, und die Antwort ist ehrlich. (Die Fehlalarme wurden in 200 simulierten Versuchen ohne jeden Effekt gezählt, sie schwanken also etwas um 5%.)'
  },
  '14.3': {
    lead: 'Jetzt wird jedes Schiff zweimal verfolgt: vor und nach der neuen Beschichtung. Jede Linie ist ein Schiff. Die Niveaus unterscheiden sich, aber unterscheiden sich auch die Reaktionen?',
    params: { k: 'Mittagsberichte pro Schiff und Beschichtung' },
    acts: { again: 'Andere Schiffe nehmen' },
    lab: { y: 'Brennstoff (kg pro Seemeile)', c: 'vorher', d: 'nachher', down: 'verbraucht weniger Brennstoff', up: 'verbraucht mehr Brennstoff' },
    why: 'Die Schiffe unterscheiden sich im Niveau, nicht in der Reaktion. Ein zufälliger Achsenabschnitt pro Schiff genügt.',
    tries: ['Stelle die Standardabweichung der Reaktionen auf 0, dann auf 12. Was machen die Linien?', 'Welches der beiden Modelle wird unsicherer, wenn sich die Reaktionen unterscheiden?', 'Nimm viele Berichte und sehr verschiedene Reaktionen. Wie oft gibt das Modell ohne zufällige Steigung einen Fehlalarm?'],
    find: 'Ein zufälliger Achsenabschnitt gibt jedem Schiff sein eigenes Niveau, eine zufällige Steigung gibt ihm seine eigene Reaktion. Unterscheiden sich die Reaktionen und du ignorierst es, ist sich das Modell über den mittleren Effekt zu sicher: Es hat nur zehn Reaktionen gesehen, wie viele Berichte du auch genommen hast. Die Streuung der Reaktionen ist selbst ein Ergebnis, denn eine Beschichtung, die im Mittel Brennstoff spart, kann für manche Schiffe eine schlechte Wahl sein, zum Beispiel für solche, die oft stillliegen (Experiment 10.4). Eine Bedingung: Eine Reaktion pro Schiff kannst du nur schätzen, wenn jedes Schiff unter beiden Bedingungen verfolgt wurde.'
  },
  '14.4': {
    title: 'Zehn Offiziere, fünfzig Antworten',
    lead: 'Jeder von zehn Offizieren macht dieselbe Simulatorübung fünfmal und besteht sie oder nicht. Fünf von ihnen hatten zusätzliches Training. Sind das 50 Beobachtungen oder 10?',
    params: { su: 'Variation zwischen Offizieren (Log-Odds)', eff: 'Wahrer Effekt des Trainings (Log-Odds)' },
    acts: { again: 'Andere Offiziere nehmen', many: '100 Studien simulieren' },
    reads: { su: 'Geschätzte Variation zwischen Offizieren' },
    lab: { pic: 'Fünf Ergebnisse für jeden von zehn Offizieren', c: 'kein zusätzliches Training', t: 'zusätzliches Training', yes: 'bestanden', no: 'nicht bestanden', glmm: 'glmer(), 10 Offiziere', fail: 'Eine Gruppe hat nur Erfolge oder nur Misserfolge, oder beinahe. Dann lässt sich die Odds Ratio nicht schätzen. Nimm andere Offiziere.' },
    q: 'Die Offiziere unterscheiden sich stark, und das Training bewirkt nichts. Was macht glm(), das 50 unabhängige Ergebnisse zählt?',
    o: ['In 5% der Studien einen Effekt finden', 'Weit öfter als in 5% einen Effekt finden', 'Nie einen Effekt finden'],
    why: 'Ein Offizier, der alles besteht, liefert fünf Erfolge auf einmal. Solche Cluster sehen wie ein Effekt aus, wenn man sie für fünf einzelne Zeugen hält.',
    tries: ['Setze den Effekt auf 0 und die Variation zwischen Offizieren auf 3 und simuliere ein paar Hundert Studien. Wie viele Fehlalarme gibt jedes Modell?', 'Setze jetzt die Variation zwischen Offizieren auf 0. Unterscheidet sich glmer() noch von glm()?', 'Beobachte die Überdispersion, während du die Variation zwischen Offizieren änderst. Erkennst du sie aus Modul 9 wieder?'],
    find: 'Ein generalisiertes gemischtes Modell verbindet Modul 9 mit einem zufälligen Effekt: Ja-Nein-Daten, in Clustern. Ergebnisse desselben Offiziers ähneln einander, also ist die Streuung größer, als eine Binomialverteilung erlaubt. Das ist Überdispersion, und hier weißt du, woher sie kommt. Der zufällige Effekt fängt sie auf und gibt dir ehrliche Intervalle. (Mit nur zehn Offizieren ist selbst dieses Modell zu optimistisch: etwa ein Fehlalarm in zehn statt einer in zwanzig. Starr also nicht auf einen p-Wert von 0,04.) Seine Odds Ratio liegt meist weiter von 1 entfernt, denn sie gilt für einen einzelnen Offizier und nicht für ein Mittel über alle.'
  },
  '14.5': {
    tab: 'Schiffe oder Messungen',
    title: 'Keine Maschine, die Schiffe macht',
    lead: 'Du hast pro Gruppe 100 Stunden, um den Brennstoffverbrauch zu messen. Eine sorgfältige Messung dauert 1 Stunde, und an Bord eines weiteren Schiffs zu kommen, kostet ebenfalls Stunden. Verfolgst du ein Schiff lange oder viele Schiffe kurz?',
    params: { n: 'Schiffe pro Gruppe', c: 'Stunden, um an Bord eines Schiffs zu kommen', sa: 'Standardabweichung zwischen Schiffen' },
    acts: { again: 'Andere Schiffe nehmen' },
    reads: { k: 'Messungen pro Schiff', pw: 'Teststärke für einen Effekt von 8 kg pro Meile' },
    lab: { x: 'Schiff', y: 'Brennstoff (kg pro Seemeile)', c: 'alte Beschichtung', d: 'neue Beschichtung', nx: 'Schiffe pro Gruppe', over: 'So viele Schiffe brauchen mehr als 100 Stunden pro Gruppe, noch bevor du eine einzige Messung gemacht hast.' },
    q: 'Ein Schiff mit der alten Beschichtung und eines mit der neuen, mit je 50 Messungen. Kann ein gemischtes Modell dir sagen, ob die Beschichtung wirkt?',
    why: 'Die zwei Schiffe unterscheiden sich ohnehin, mit oder ohne Beschichtung. Mit einem Schiff pro Gruppe kannst du das Schiff nicht von der Beschichtung trennen.',
    tries: ['Beginne mit einem Schiff pro Gruppe und füge jeweils eines hinzu. Welcher Schritt hilft am meisten?', 'Mach die Schiffe schwer erreichbar (20 Stunden). Wo liegt jetzt der beste Plan?', 'Setze die Standardabweichung zwischen den Schiffen auf 0. Wann ist es sinnvoll, viele Messungen an wenigen Schiffen zu machen?'],
    find: 'Ein gemischtes Modell schafft keine Wiederholungen. Mit einem Schiff pro Gruppe gibt es 0 Freiheitsgrade, es kann also nicht einmal schätzen, wie unsicher es ist (R druckt manchmal trotzdem eine Zahl, mit einer Warnung), und tausend Messungen ändern daran nichts. Das Intervall wird am Anfang mit jedem zusätzlichen Schiff viel schmaler und mit zusätzlichen Messungen kaum (wir erlauben höchstens 50 pro Schiff). Gib dein Budget also zuerst für Schiffe aus und für Messungen nur so weit, wie die Messung verrauscht ist. Modul 10 sagte dasselbe, und es bleibt der teuerste Fehler im Buch.'
  }
});
