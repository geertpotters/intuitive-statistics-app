'use strict';
merge(LANG.de.exp, {
  '18.1': {
    title: 'Halber Effekt, viermal so viele Schiffe',
    params: { d: 'Ersparnis, die du nachweisen willst (t pro Tag)', sd: 'Standardabweichung zwischen Schiffen (t)', n: 'Schiffe pro Gruppe, die du bekommen kannst' },
    reads: { pw: 'Teststärke mit deiner Anzahl Schiffe', need: 'Schiffe pro Gruppe für 80%', half: 'Dasselbe, für die halbe Ersparnis', dbl: 'Dasselbe, für die doppelte Ersparnis', env: 'Auf einem Briefumschlag: 16 × SD² / Ersparnis²', eff: 'Kleinste Ersparnis, die deine Anzahl nachweisen kann' },
    lab: { x: 'Schiffe pro Gruppe', d: 'Ersparnis von {d} t' },
    q: 'Du brauchst 37 Schiffe pro Gruppe, um eine Ersparnis von 2 t pro Tag nachzuweisen. Wie viele brauchst du für 1 t?',
    why: 'Das Verhältnis von Rauschen zu Effekt steht im Quadrat. Der halbe Effekt braucht viermal so viele Schiffe.',
    tries: ['Halbiere die Ersparnis und vergleiche die Anzahl der Schiffe. Halbiere dann stattdessen die Standardabweichung.', 'Wie gut ist die Rechnung auf dem Briefumschlag? Wann versagt sie?', 'Du kannst 10 Schiffe pro Gruppe bekommen. Welche Ersparnis kannst du nachweisen? Wäre sie wissenswert?', 'Folge einer Kurve. Wie viele Schiffe braucht es, um von 50% auf 80% zu kommen, und von 80% auf 95%?'],
    find: 'Für eine Ersparnis von 2 t pro Tag und eine Standardabweichung von 3 t brauchst du 37 Schiffe pro Gruppe, für 1 t sind es 143 und für 4 t nur 10. Halbiere das Rauschen, und du brauchst ein Viertel der Schiffe. Oft weißt du besser, wie viele Schiffe du bekommen kannst, als wie groß der Effekt ist. Dann dreh die Frage um: Zehn Schiffe pro Gruppe werden wahrscheinlich alles verpassen, was kleiner als 4 t ist. Sind dir 2 t wichtig, ist das nicht der richtige Versuch, und jetzt weißt du es, bevor die Schiffe ins Dock gehen.'
  },
  '18.2': {
    lead: 'Du kennst die Standardabweichung nicht, also machst du einen Vorversuch mit ein paar Schiffen und planst deinen Versuch mit dem Ergebnis. Der wahre Wert ist 3 t pro Tag, aber die Reedereien in diesem Experiment wissen das nicht.',
    params: { n0: 'Schiffe im Vorversuch', d: 'Ersparnis, die du nachweisen willst (t pro Tag)' },
    reads: { nr: 'Schiffe pro Gruppe, die dann nötig wären' },
    lab: { x: 'Geplante Anzahl von Schiffen pro Gruppe', y: 'Reedereien' },
    q: 'Ein Vorversuch mit 5 Schiffen ergibt eine Standardabweichung von 3 t. Wie viele Schiffe pro Gruppe könntest du brauchen, wenn du die Unsicherheit dieser 3 berücksichtigst?',
    why: 'Eine Standardabweichung aus fünf Schiffen ist selbst eine wilde Schätzung: Alles von 1,8 bis 8,6 t passt dazu.',
    tries: ['Mach ein paar Vorversuche nacheinander und sieh zu, wie der Plan auf und ab springt.', 'Mach 500 Vorversuche mit 5 Schiffen. Wie viele Reedereien planen einen zu kleinen Versuch?', 'Wie groß muss der Vorversuch sein, bis die Pläne in die Nähe der Wahrheit kommen?', 'Was würdest du statt eines größeren Vorversuchs tun?'],
    find: 'Nach einem Vorversuch mit fünf Schiffen reichen die geplanten Größen von einer Handvoll bis zu mehr als hundert Schiffen, und mehr als die Hälfte der Reedereien plant zu wenige. Erst ein Vorversuch von etwa der Größe des echten Versuchs macht dessen Standardabweichung vertrauenswürdig. Nutze einen Vorversuch also, um herauszufinden, ob dein Vorgehen an Bord funktioniert. Für die Standardabweichung kombiniere frühere Versuche und die Mittagsberichte, die du schon hast, und zeig immer, was mit dem Stichprobenumfang passiert, wenn deine Schätzung um ein Viertel danebenliegt.'
  },
  '18.3': {
    lead: 'Eine Frage, eine Ersparnis, ein Rauschniveau und sieben Versuchspläne. Wie viel kostet jeder davon für eine Teststärke von 80%?',
    params: { d: 'Nachzuweisende Ersparnis (t pro Tag)', sd: 'Standardabweichung zwischen Beobachtungen (t)', sh: 'Anteil der Varianz zwischen Routen (%)', icc: 'Anteil der Varianz zwischen Schiffen (%)', m: 'Reisen pro Schiff' },
    reads: { two: 'Zwei Gruppen: Schiffe pro Gruppe', block: 'Routen, mit je zwei Schiffen', nested: 'Mehrere Reisen: Schiffe pro Gruppe', worth: 'Was die Reisen eines Schiffs zusammen wert sind' },
    lab: { x: 'Beobachtungen im ganzen Versuch', paired: 'Paare: zwei Schwesterschiffe, die zusammen fahren', block: 'Blöcke: beide Beschichtungen auf jeder Route', multi: 'Zwei neue Beschichtungen gegen die alte', nested: 'Mehrere Reisen eines Schiffs' },
    q: 'Zwei unabhängige Gruppen brauchen 74 Schiffe. Du nimmst Paare von Schwesterschiffen, die einander ähneln (Korrelation 0,7). Wie viele Schiffe brauchst du jetzt?',
    why: 'Was die zwei Schwesterschiffe gemeinsam haben, fällt aus dem Vergleich heraus. Nur die Variation innerhalb eines Paares bleibt.',
    tries: ['Senke die Korrelation innerhalb der Paare. Ab welchem Wert sparen Paare nichts mehr?', 'Erhöhe die Anzahl der Reisen pro Schiff von 5 auf 100. Wie viele Schiffe spart das?', 'Setze den Anteil der Varianz zwischen Schiffen auf 0 und dann auf 100%. Wann ist eine Reise so viel wert wie ein Schiff?', 'Vergleiche die Haupteffekte mit der Interaktion. Wievielmal so viele Schiffe braucht die Interaktion?'],
    find: 'Dieselbe Frage kostet 74 Schiffe in zwei Gruppen, 44 in Blöcken und 26 in Paaren, weil Paare und Blöcke Variation entfernen, die du vorher erkennen kannst. Ein faktorieller Versuchsplan beantwortet zwei Fragen zum Preis von einer, aber eine gleich große Interaktion braucht etwa viermal so viele Schiffe. Mehr Reisen desselben Schiffs helfen anfangs ein wenig und bald kaum noch: Hundert davon sind weniger wert als vier unabhängige Schiffe, wenn ein Viertel der Varianz zwischen den Schiffen liegt. Bevor du also mehr Schiffe verlangst, such nach einem besseren Versuchsplan.'
  },
  '18.4': {
    tab: 'Schiffe oder Berichte',
    title: 'Mehr Mittagsberichte machen nicht mehr Schiffe',
    lead: 'Eine neue Beschichtung senkt den Brennstoffverbrauch. Ein Schiff einzudocken ist teuer, und Mittagsberichte sind fast umsonst, warum also nicht ein paar Schiffe sehr lange verfolgen?',
    params: { f: 'Schiffe pro Gruppe', k: 'Mittagsberichte pro Schiff', d: 'Effekt der Beschichtung (kg pro Seemeile)', sf: 'SD zwischen Schiffen', sr: 'SD zwischen Berichten eines Schiffs' },
    acts: { sim: '200 Versuche durchführen' },
    reads: { tot: 'Berichte insgesamt', top: 'Teststärke mit endlos vielen Berichten pro Schiff', more: 'Teststärke mit einem Schiff mehr pro Gruppe' },
    lab: { x: 'Mittagsberichte pro Schiff', you: '{f} Schiffe pro Gruppe (deine Wahl)', others: 'andere Anzahlen von Schiffen', sim: 'simulierte Versuche' },
    q: 'Drei Schiffe pro Gruppe, je zehn Mittagsberichte. Du gehst auf vierzig Berichte pro Schiff. Was passiert mit der Teststärke?',
    why: 'Mehr Berichte sagen dir mehr über diese sechs Schiffe. Sie sagen dir nichts darüber, wie stark sich Schiffe unterscheiden.',
    tries: ['Erhöhe die Anzahl der Berichte bei drei Schiffen. Wo hört die Kurve auf?', 'Füge jetzt stattdessen Schiffe hinzu. Wie viele brauchst du für 80%?', 'Führe 200 Versuche durch und vergleiche das Ergebnis mit der Kurve. Dann noch einmal. Wie stark schwankt es?', 'Setze die SD zwischen Schiffen auf 0. Helfen die Berichte jetzt? Wann wäre das realistisch?'],
    find: 'Drei Schiffe pro Gruppe haben eine Teststärke von etwa 24%, ob du nun zehn Berichte nimmst oder vierzig. Jede Linie wird bald flach, und nur mehr Schiffe heben dich auf die nächste Linie: Zehn pro Gruppe bringen dich auf etwa 80%. Dieselbe Zahl findest du durch Simulation: Lass den Computer den Versuch ein paar Hundert Mal machen und zähle, wie oft er den Effekt findet. Das geht bei jedem Versuchsplan, auch wenn es keine Formel gibt. Und kannst du nicht aufschreiben, wie du deinen Versuch simulieren würdest, bist du noch nicht bereit für ihn.'
  },
  '18.5': {
    lead: 'Fünftausend Reedereien testen dieselbe Beschichtung. Die wahre Ersparnis ist für alle gleich, aber die Versuche sind klein. Wie ein Lieferant, der nur die guten Nachrichten druckt, schauen wir auf die signifikanten.',
    params: { n: 'Schiffe pro Gruppe', d: 'Wahre Ersparnis (t pro Tag)' },
    acts: { again: 'Lass es 5 000 andere Reedereien tun' },
    reads: { pw: 'Signifikante Versuche', all: 'Mittlere Schätzung, alle Versuche', sig: 'Mittlere Schätzung, signifikante Versuche', plan: 'Schiffe pro Gruppe in einem darauf geplanten Folgeversuch' },
    lab: { x: 'Geschätzte Ersparnis (t pro Tag)', y: 'Versuche' },
    q: 'Die wahre Ersparnis ist 2 t pro Tag, und jede Reederei nimmt 10 Schiffe pro Gruppe. Was finden die signifikanten Versuche im Mittel?',
    o: ['Etwa 2 t', 'Weniger als 2 t', 'Etwa 3,5 t'],
    why: 'Bei so wenigen Schiffen reicht eine Ersparnis von 2 t nicht, um signifikant zu werden. Nur Reedereien, die Glück haben, kommen durch den Filter.',
    tries: ['Vergleiche den Mittelwert aller Versuche mit dem der signifikanten.', 'Erhöhe die Anzahl der Schiffe auf 37 und dann auf 100. Was passiert mit der Übertreibung?', 'Mit 4 Schiffen pro Gruppe: Finden manche Reedereien einen signifikanten Effekt in der falschen Richtung?', 'Du planst einen Folgeversuch auf der signifikanten Schätzung eines kleinen Versuchs. Wie groß ist deine wahre Erfolgschance?'],
    find: 'Alle Versuche zusammen haben im Mittel recht. Aber mit 10 Schiffen pro Gruppe melden die signifikanten etwa 3,5 t, wo die Wahrheit 2 t ist, und kaum einer trifft die Größe. Das ist der Fluch des Gewinners: Bei niedriger Teststärke gehen signifikant sein und genau sein kaum zusammen. Plane einen neuen Versuch auf so einer Schätzung, und du nimmst 13 Schiffe pro Gruppe mit einer wahren Teststärke von etwa 37%. Dann „enttäuscht die Beschichtung im Betrieb“, obwohl niemand betrogen hat. Mit genug Teststärke verschwindet der Fluch.'
  },
  '18.6': {
    lead: 'Dein Ergebnis ist nicht signifikant, und der technische Leiter fragt nach der „beobachteten Teststärke“: der Teststärke, berechnet aus der Ersparnis und der Standardabweichung, die du gefunden hast. Was bringt diese Zahl?',
    params: { d: 'Wahre Ersparnis (t pro Tag)', n: 'Schiffe pro Gruppe' },
    acts: { one: 'Ein Versuch', many: '50 Versuche' },
    reads: { p: 'p-Wert des letzten Versuchs', ci: '95%-Intervall der Ersparnis', n: 'Versuche' },
    lab: { last: 'der letzte Versuch' },
    q: 'Ein Versuch ergibt genau p = 0,05. Wie groß ist seine beobachtete Teststärke?',
    tries: ['Mach 50 Versuche. Verlässt einer davon die Kurve?', 'Schau auf die Versuche mit p über 0,05. Wie hoch kommt ihre beobachtete Teststärke?', 'Vergleiche die beobachtete mit der wahren Teststärke. Sagt dir die eine etwas über die andere?', 'Schau auf das Intervall eines nicht signifikanten Versuchs. Was kann es ausschließen?'],
    find: 'Alle Versuche liegen auf einer Kurve. Kennst du p, kennst du die beobachtete Teststärke, sie bringt also nichts Neues. Ein nicht signifikantes Ergebnis hat immer eine beobachtete Teststärke unter etwa 50%, was auch immer die wahre Teststärke ist, und die Rechnung wird daher jedes negative Ergebnis mit mangelnder Teststärke „erklären“. Willst du wissen, was ein abgeschlossener Versuch ausschließen konnte, schau auf das Intervall. Reicht es von −0,3 bis 0,4 t pro Tag, gibt es keinen wichtigen Effekt. Reicht es von −3 bis 4 t, hast du sehr wenig gelernt.'
  }
});
