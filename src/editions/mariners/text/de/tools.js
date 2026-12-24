'use strict';
merge(LANG.de, {
  ui: {
    title: 'Intuitive Statistik für Seeleute',
    simulated: 'Die Daten in dieser App sind simuliert und die Zahlen erfunden, außer bei den Datensätzen, die mit R kommen und so benannt sind. Nichts in dieser App ist ein betrieblicher Grenzwert.'
  },
  modules: { 1: 'Statistisch denken auf See' },
  intro: {
    1: 'Du siehst nie alle Reisen, nur eine Stichprobe davon. Was sagt dir diese Stichprobe, und wie weit kann sie danebenliegen?',
    8: 'Von Rohdaten zu einem Satz in deinem Bericht: die ganze Route, Schritt für Schritt, mit einer Entscheidung bei jedem Schritt.',
    9: 'Der Lotse steigt über oder nicht, ein Motor springt an oder nicht, eine Anzahl Alarme pro Wache: Solche Daten folgen keiner Geraden mit normalverteilten Fehlern. Wie modellieren wir sie?',
    11: 'Vier Messungen pro Schiff oder 500 Sensorkanäle pro Motor: So viele Dimensionen kann niemand ansehen. Wie findest du den Blick, der am meisten zeigt?',
    13: 'Zwei Faktoren zugleich: Geschwindigkeit und Trimm, Beschichtung und Route. Hängt die Wirkung des ersten vom zweiten ab?',
    14: 'Zehn Mittagsberichte von einem Schiff sind keine zehn Schiffe. Wie nutzt du sie alle, ohne dir etwas vorzumachen?',
    15: 'Wie lange dauert es, bis etwas ausfällt? Und was machst du mit den Teilen, die noch arbeiten?',
    16: 'Was, wenn es keine Formel gibt oder du ihren Annahmen nicht traust? Dann lass den Computer die Studie wiederholen, mit den Daten, die du hast.'
  },
  guide: {
    names: 'Ersetze my_data und die Spaltennamen (y, x, group, unit) durch deine eigenen.',
    ask: {
      cwhat: 'Was hast du an jeder Einheit gemessen?',
      nrep: 'Wie viele Messungen hast du pro Einheit?',
      trep: 'Wie viele Messungen hast du pro Einheit?',
      crep: 'Wie viele Antworten hast du pro Einheit?',
      corep: 'Wie viele Zählungen hast du pro Einheit?',
      rrep: 'Wie viele Messungen hast du pro Einheit?',
      lrep: 'Wie viele Antworten hast du pro Einheit?'
    },
    hint: {
      factors: 'Ein Faktor ist etwas, das du variierst oder nach dem du sortierst, etwa Beschichtung, Route oder Schiffstyp.',
      nrep: 'Eine Einheit ist, was die Behandlung unabhängig bekommen hat: ein Schiff, ein Motor, eine Besatzung. Zehn Mittagsberichte von einem Schiff sind zehn Messungen an einer Einheit.',
      trep: 'Eine Einheit ist, was die Behandlung unabhängig bekommen hat: ein Schiff, ein Motor, eine Besatzung.',
      crep: 'Kommen mehrere Antworten vom selben Schiff, Motor oder Menschen?',
      corep: 'Kommen mehrere Zählungen vom selben Schiff, Hafen oder Menschen?',
      rrep: 'Kommen mehrere Punkte vom selben Schiff, Motor oder Menschen?',
      lrep: 'Kommen mehrere Antworten vom selben Schiff, Motor oder Menschen?'
    },
    say: {
      aim: { plan: 'Planen, wie viele Einheiten ich brauche' },
      cwhat: { number: 'Eine Messung (Brennstoff, Zeit, Temperatur)', count: 'Eine Anzahl (Alarme, Mängel)', time: 'Die Zeit, bis etwas versagt oder passiert' },
      rwhat: { number: 'Eine Messung (Brennstoff, Zeit, Temperatur)', yesno: 'Ja oder nein (versagt oder nicht)', count: 'Eine Anzahl (Alarme, Mängel)', time: 'Die Zeit, bis etwas versagt oder passiert' }
    },
    leaf: {
      T: { check: 'Jeder Wert kommt von einer anderen Einheit, und kein einzelner Wert beherrscht seine Gruppe.', other: 'Bei klaren Ausreißern vergleiche die Ränge (Mann–Whitney). Kommen dieselben Einheiten in beiden Gruppen vor, nimm den gepaarten t-Test.' },
      PT: { what: 'Jede Einheit ist ihre eigene Kontrolle, also fällt die Variation zwischen Einheiten weg. Der Test rechnet mit den Differenzen.', other: 'Bei schiefen Differenzen nimm den Wilcoxon-Vorzeichen-Rang-Test. Bei mehr als zwei Messungen pro Einheit nimm ein gemischtes Modell.' },
      MW: { check: 'Jeder Wert kommt von einer anderen Einheit. Unterscheiden sich die zwei Gruppen auch in der Form, nenne es nicht einen Unterschied zwischen Medianen.' },
      PERM: { check: 'Die Einheiten müssen unabhängig sein, denn das Mischen nimmt an, dass jedes Etikett auf jeder von ihnen hätte landen können.' },
      KW: { check: 'Jeder Wert kommt von einer anderen Einheit. Mit sehr wenigen Werten pro Gruppe können Ränge kaum etwas zeigen.' },
      TWOWAY: { check: 'Die Residuen, wie bei einer gewöhnlichen ANOVA. Hast du in jeder Kombination gleich viele Einheiten? Wenn nicht, beginnt die Reihenfolge der Faktoren zu zählen (Typ I, II und III).' },
      LMM: { what: 'Das Modell weiß, welche Messungen zur selben Einheit gehören. Du nutzt sie alle, ohne so zu tun, als wären sie unabhängig.', check: 'Zähle die Einheiten, nicht die Messungen. Mit weniger als etwa fünf Einheiten pro Gruppe kann dich kein Modell retten.', other: 'Bei gleich vielen Messungen pro Einheit gibt dir ein Test auf einem Mittelwert pro Einheit fast dieselbe Antwort, auf einfachere Weise.' },
      CHI: { check: 'Jede Einheit steht nur in einer Zelle. Alle erwarteten Anzahlen sind etwa 5 oder mehr.' },
      FISHER: { check: 'Jede Einheit steht nur in einer Zelle.' },
      GLMM: { what: 'Ein Modell für Ja oder Nein, das weiß, welche Antworten von derselben Einheit kommen. Die Effekte sind Odds Ratios.', other: 'Mit einer Antwort pro Einheit genügt die gewöhnliche logistische Regression.' },
      NB: { what: 'Ein Modell für Anzahlen, die stärker schwanken als der Zufall allein, wie es Anzahlen von Alarmen, Defekten und Vorfällen meist tun. Seine Effekte sind Ratenverhältnisse.' },
      CMM: { what: 'Ein Poisson-Modell (oder negativ-binomiales Modell), das weiß, welche Zählungen vom selben Schiff oder Hafen kommen.', check: 'Zähle die Schiffe oder Häfen, nicht die Zählungen. Schwanken die Anzahlen stärker, als Poisson erlaubt? Dann nimm die negativ-binomiale Fassung.', other: 'Du kannst die Anzahlen auch pro Schiff addieren und ein gewöhnliches Modell für Anzahlen verwenden.' },
      SURV: { what: 'Die Kurven zeigen, welcher Anteil noch wartet, und der Test vergleicht sie. Einheiten, denen noch nichts passiert ist, zählen ebenfalls, solange du sie beobachtet hast.', check: 'Warum schieden manche Einheiten früh aus der Studie aus? Hat das mit dem Ergebnis zu tun (ein Teil, das ersetzt wurde, weil es schon leckte), sind die Kurven irreführend.' },
      POWERLAW: { what: 'Auf logarithmischen Skalen wird ein Potenzgesetz zur Geraden, und die Steigung ist der Exponent. So hängen die Größe eines Schiffs und seine Motorleistung zusammen.' },
      LOGIT: { what: 'Die Wahrscheinlichkeit für ein Ja folgt einer S-förmigen Kurve. Der Effekt ist eine Odds Ratio, und du kannst berechnen, bei welchem x die Hälfte der Antworten Ja ist.', other: 'Kommen mehrere Antworten von derselben Einheit, nimm die Fassung mit einem zufälligen Effekt.' },
      PCA: { check: 'Skaliere die Variablen, wenn sie verschiedene Einheiten haben. Und färbe das Diagramm nach Labor oder nach Reise ebenso wie nach Gruppe.' },
      POWER: { what: 'Du entscheidest, welcher Unterschied zählen würde, schätzt die Streuung und berechnest, wie viele Einheiten du brauchst, um ihn zu finden, bevor du anfängst.' },
      CLUSTER: { what: 'Es sortiert Einheiten in Gruppen, deren Mitglieder einander ähneln. k-means passt zu vielen Einheiten und kompakten Gruppen; ein Baum zeigt, wie die Gruppen zueinander stehen.', other: 'Kennst du die Gruppen schon und willst ihnen neue Einheiten zuordnen? Das ist Klassifikation, die ihre eigenen Methoden hat. Und teste die Gruppen nie an den Variablen, die sie gebildet haben.' }
    }
  },
  data: {
    how: ['Eine Zeile pro Beobachtung, eine Spalte pro Variable und die Namen der Spalten in der ersten Zeile.', 'Speichere sie als CSV: Wähle in Excel Datei, Speichern unter, CSV. Kommas, Semikolons und Tabulatoren funktionieren alle, und Dezimalkommas auch.', 'Lass eine Zelle leer oder schreibe NA, wenn ein Wert fehlt.', 'Hast du dasselbe Schiff, denselben Motor oder denselben Menschen mehr als einmal gemessen? Füge eine Spalte hinzu, die sagt, wer oder was es war.'],
    example: { calls: 'Anläufe von 72 Schiffen in drei Häfen', engines: 'Abgastemperaturen von zwölf Motoren', seals: 'Achtzig Wellendichtungen' },
    each: 'eine Einheit (oben: ja, unten: nein)',
    tick: 'Ein kleiner Strich auf einer Kurve ist eine Einheit, die du nicht mehr beobachtet hast, bevor etwas passierte.',
    norepeat: 'Es gibt einen Wert pro Einheit, also ist nichts wiederholt. Wähle „Gruppen vergleichen“.',
    manyid: '{n} Einheiten: zu viele, um sie einzeln zu zeichnen. Die Zahlen neben dem Diagramm stimmen.',
    honest: 'jede Einheit zählt',
    k: {
      between: 'Jede Einheit gehört zu einer Gruppe. Das gemischte Modell vergleicht die Einheiten, nicht die Messungen.',
      within: 'Jede Einheit wurde in beiden Gruppen gemessen. Die Linie verbindet ihre zwei Mittelwerte, und der Test nutzt die Differenzen.',
      mix: 'Manche Einheiten kommen in beiden Gruppen vor und andere in einer. Ein gemischtes Modell in R kommt damit zurecht (siehe den Code), diese Seite nicht.'
    },
    fewid: 'Es gibt zu wenige Einheiten für einen Vergleich.'
  },
  ex: {
    '1.a': {
      t: 'Von Verspätungen zu Mittelwerten',
      q: 'Die Verspätungen von Containerschiffen an einem Terminal haben eine Standardabweichung von {sd} min. Du notierst {n} davon. Wie groß ist der Standardfehler des Mittelwerts?',
      ok: '{sd} / √{n} = {sd} / {root} = {se} min. So stark würde der Mittelwert deiner Liste von Stichprobe zu Stichprobe schwanken.',
      w: { sd: 'Das ist die Streuung der Verspätungen selbst. Ein Mittelwert aus {n} Verspätungen schwankt weniger als einzelne Verspätungen.' }
    },
    '1.b': {
      q: 'Die Standardabweichung ist {sd} min, und du willst einen Standardfehler von {se} min. Wie viele Hafenanläufe brauchst du?',
      hint: 'Um welchen Faktor muss der Mittelwert stabiler sein als ein einzelner Anlauf? Der Stichprobenumfang ist das Quadrat dieses Faktors.',
      ok: '{sd} / {se} = {k}, und {k}² = {n} Hafenanläufe. Doppelt so genau würde viermal so viele kosten.',
      w: { root: '{k} ist der Faktor, den du an Genauigkeit gewinnst. Du brauchst sein Quadrat an Hafenanläufen.' }
    },
    '1.c': {
      s: { scale: 'Die Uhr auf der Brücke geht 20 Minuten vor, und du benutzt sie für jede Ankunft.', small: 'Du hast nur Zeit, vier Hafenanläufe pro Woche zu notieren.', net: 'Deine Liste enthält nur die Schiffe, die den Lotsen rechtzeitig gerufen haben.', clumsy: 'Du liest die Tiefgangsmarken nachlässig ab, manchmal zu hoch, manchmal zu niedrig.', reply: 'Du schickst einen Fragebogen an eine Zufallsstichprobe von Kapitänen, und es antworten vor allem die zufriedenen.', blank: 'Du hast vergessen, von all deinen Ölproben das Gewicht der leeren Flasche abzuziehen.' },
      ok: { scale: 'Jeder Mittelwert liegt 20 Minuten zu spät: Die Mitte verschiebt sich, und die Streuung bleibt gleich. Mehr Ankünfte ändern daran nichts.', small: 'Ein Mittelwert aus vier Anläufen schwankt stark, aber im Mittel stimmt er. Mehr Anläufe würden hier helfen.', net: 'Die gut organisierten Schiffe sind überrepräsentiert, also ist jede mittlere Verspätung zu klein.' }
    },
    '2.a': {
      t: 'Eine Panne unter den Schleusen',
      q: 'Du hast {n} Schleusendurchfahrten gestoppt. Bei einer davon fiel das Tor aus. Wie groß ist der Median?',
      ok: 'Der Reihe nach steht {med} min in der Mitte. Die Panne von {out} min zieht den Mittelwert auf {mean} min hoch, und der Median merkt nichts davon.',
      w: { mean: 'Das ist der Mittelwert. Die Panne von {out} min hat ihn hochgezogen.' }
    },
    '2.b': {
      q: 'Wie groß ist die Standardabweichung dieser vier Lotsungen?',
      ok: 'Der Mittelwert ist {m} min, und die quadrierten Abweichungen ergeben zusammen {ss}. Geteilt durch n − 1 = 3 ergibt das eine Varianz von {v} min², und die Wurzel daraus ist {sd} min.',
      w: { n: 'Du hast durch 4 geteilt. Der Mittelwert stammt aus denselben vier Lotsungen, also teile durch n − 1 = 3.', var: 'Das ist die Varianz, in min². Zieh die Quadratwurzel, um wieder zu Minuten zu kommen.' }
    },
    '2.c': {
      s: { trees: 'Du hast die Länge von Schiffen gemessen, die alle nach denselben Zeichnungen gebaut wurden.', seeds: 'Du hast die Mängel pro Inspektion gezählt. Die meisten Schiffe haben ein paar, manche sehr viele.', wound: 'Du hast notiert, wie viele Tage es dauerte, bis eine Reparatur fertig war. Bei ein paar Schiffen dauerte es Monate.', leaves: 'Du hast 200 Mittagspositionen mit dem Plan verglichen, und das Histogramm der Differenzen ist eine schöne Glocke.', genes: 'Du hast die Alarme von 500 Kanälen gezählt. Eine Handvoll davon ist tausendmal aktiver als der Rest.', scale: 'Du hast denselben Tank 40-mal gemessen, um herauszufinden, wie genau deine Füllstandsanzeige ist.' },
      ok: { trees: 'Schiffe nach denselben Zeichnungen schwanken symmetrisch um einen Mittelwert.', seeds: 'Anzahlen mit langem Ausläufer: Der Median sagt, was eine typische Inspektion findet.', genes: 'Diese wenigen Kanäle würden den Mittelwert allein bestimmen. Ein Logarithmus wäre auch eine gute Idee.' }
    },
    '3.b': {
      o: { ill: 'Wie schwierig das Manöver war' },
      w: { ill: 'Um welches Manöver würde es gehen?' },
      s: { shoes: 'Besatzungsmitglieder mit mehr grauen Haaren kennen mehr Häfen.', drug: 'Schiffe, die einen zusätzlichen Schlepper anforderten, wurden öfter beschädigt als die anderen.' },
      ok: { shoes: 'Ältere Besatzungsmitglieder haben mehr graue Haare, und sie fahren schon länger zur See.', drug: 'Kapitäne fordern einen zusätzlichen Schlepper an, wenn es stark weht und der Liegeplatz eng ist. Um die Schlepper zu beurteilen, müsstest du gleich schwierige Manöver vergleichen.' }
    },
    '3.c': {
      s: { coral: 'Schiffe, die mehr Übungen abhalten, haben weniger Unfälle.', coralx: 'mehr üben', coraly: 'die geringere Zahl der Unfälle', nitrogen: 'Motoren, deren Öl öfter gewechselt wird, fallen seltener aus.', nitrogenx: 'das Öl öfter wechseln', nitrogeny: 'die geringere Zahl der Ausfälle', sleep: 'Offiziere, die länger schlafen, reagieren schneller.', sleepx: 'länger schlafen', sleepy: 'die schnellere Reaktion' }
    },
    '4.a': {
      q: 'Du hast {n} Lotsungen gestoppt: ein Mittelwert von {m} min und eine Standardabweichung von {sd} min. Wo liegt die obere Grenze des 95%-Konfidenzintervalls? (Nimm 2 als Faktor.)',
      ok: 'Der Standardfehler ist {sd} / √{n} = {se} min. Das Intervall reicht von {low} bis {up} min.',
      w: { sd: 'Du hast die Standardabweichung genommen. Sie beschreibt einzelne Lotsungen; für den Mittelwert brauchst du den Standardfehler.' }
    },
    '4.b': {
      q: 'Mit einer neuen Beschichtung verbrauchen Schiffe weniger Brennstoff: Das 95%-Konfidenzintervall der Ersparnis reicht von {lo} bis {hi} t pro Tag. Welcher Satz stimmt?',
      o: { method: 'Diese Methode fängt die wahre Ersparnis in 95% aller Studien ein', prob: 'Die wahre Ersparnis liegt mit 95% Wahrscheinlichkeit zwischen {lo} und {hi} t pro Tag', plants: '95% der Schiffe sparen zwischen {lo} und {hi} t pro Tag', repeat: 'In 95% neuer Studien wird die Ersparnis zwischen {lo} und {hi} t pro Tag liegen' },
      ok: 'Die wahre Ersparnis steht fest und springt nicht umher. Was sich von Studie zu Studie ändert, ist das Intervall, und 95% dieser Intervalle enthalten die Wahrheit.',
      w: { prob: 'Verlockend, und fast alle sagen es. Aber die wahre Ersparnis ist eine feste Zahl: Sie liegt in diesem Intervall oder nicht.', plants: 'Das Intervall betrifft die mittlere Ersparnis, nicht einzelne Schiffe. Die schwanken viel stärker.' }
    },
    '4.c': {
      q: 'Eine Ersparnis von {m} t pro Tag oder mehr würde die neue Beschichtung bezahlen. Das 95%-Intervall reicht von {a} bis {b} t pro Tag. Was schließt du daraus?',
      hint: 'Vergleiche das Intervall mit zwei Werten: mit null und mit {m} t pro Tag.',
      x: 'Ersparnis (t pro Tag)',
      rel: 'lohnt sich',
      o: { big: 'Es gibt eine Ersparnis, und sie ist groß genug, um zu zählen', small: 'Es gibt eine Ersparnis, aber sie ist zu klein, um zu zählen', none: 'Wenn es eine Ersparnis gibt, ist sie zu klein, um zu zählen' },
      ok: { big: 'Das ganze Intervall liegt über {m} t pro Tag. Selbst der niedrigste Wert würde zählen.', small: 'Das Intervall schließt null aus, also ist die Ersparnis signifikant. Aber es bleibt unter {m} t pro Tag: echt und unwichtig.', open: 'Null ist noch möglich, und eine relevante Ersparnis auch. „Nicht signifikant“ ist nicht dasselbe wie „kein Effekt“.', none: 'Null ist möglich, und alles über {m} t pro Tag ist ausgeschlossen. So zeigst du, dass etwas keine Rolle spielt.' },
      w: { big: 'Liegt das ganze Intervall über {m} t pro Tag?', small: 'Für diesen Schluss muss null außerhalb des Intervalls liegen und {m} t pro Tag darüber.', open: 'Das Intervall schließt durchaus eines von beiden aus: null oder eine relevante Ersparnis.', none: 'Für diesen Schluss muss null im Intervall liegen und {m} t pro Tag außerhalb.' }
    },
    '4.d': {
      q: 'Um eine Ersparnis von {d} t pro Tag zu finden (SD {sd} t, Teststärke 80%), brauchst du {n} Schiffe pro Gruppe. Wie viele brauchst du ungefähr für eine Ersparnis von {h} t pro Tag?',
      ok: 'Etwa viermal so viele: {n4} pro Gruppe. Der halbe Effekt braucht viermal so viele Schiffe, und deshalb sind kleine Effekte so teuer.',
      w: { half: 'Ein kleinerer Effekt ist schwerer zu finden, also brauchst du mehr Schiffe.' }
    },
    '5.a': {
      hint: 'Ein Vergleich, ein Zusammenhang oder Anzahlen in Kategorien? Wie viele Gruppen? Und kommen die Werte von denselben Einheiten?',
      s: { wings: 'Du vergleichst die Anlegezeit von 20 Schiffen mit Bugstrahlruder und 20 ohne. Die Werte sehen normalverteilt aus.', patients: 'Du misst die Abgastemperatur von zehn Motoren, vor und nach einer Überholung. Die Änderungen sehen normalverteilt aus.', temps: 'Du testest 60 Melder von jeder von drei Marken und zählst, wie viele rechtzeitig reagieren.', soil: 'Du willst wissen, um wie viel der Tagesverbrauch mit jedem zusätzlichen Dezimeter Tiefgang steigt.', mites: 'Du zählst die Mängel von 14 Schiffen einer Flotte und 14 einer anderen. Ein paar Schiffe haben eine sehr lange Liste.', diets: 'Du lässt vier Gruppen von 15 Motoren mit vier verschiedenen Schmierölen laufen und vergleichst ihren Verschleiß. Die Werte sehen normalverteilt aus.', larvae: 'Du vergleichst die Reparaturzeit in drei Werften, zehn Schiffe pro Werft. In jeder Werft blieben ein paar Schiffe ewig liegen.', sides: 'Du gibst 16 Schiffen an Backbord eine neue Beschichtung und an Steuerbord die alte. Die Unterschiede im Bewuchs sehen normalverteilt aus.', moss: 'Du notierst für 120 Hafenanläufe, ob das Schiff verspätet war und ob es bei Tag oder bei Nacht ankam.', width: 'Du vergleichst die Lagertemperatur von 25 Pumpen eines Herstellers mit 25 eines anderen. Die Werte sehen normalverteilt aus.' },
      ok: { patients: 'Zweimal dieselben zehn Motoren: der gepaarte t-Test, an den Änderungen.', temps: 'Du zählst Melder in Kategorien (rechtzeitig oder nicht, drei Marken): der Chi-Quadrat-Test.', diets: 'Vier Gruppen mit einer normalverteilten Messung: ANOVA, und Tukey, um herauszufinden, welche Öle sich unterscheiden.', sides: 'Beide Seiten gehören zum selben Schiff, bilden also ein Paar: der gepaarte t-Test.', moss: 'Zwei Kategorien, gezählt pro Hafenanlauf: der Chi-Quadrat-Test.' },
      w: { PT: 'Dieser Test braucht Paare: dasselbe Schiff oder denselben Motor, zweimal gemessen.' }
    },
    '5.b': {
      q: '{s}: {c} insgesamt, mit je {f} Messungen. Der Bericht nennt n = {t}. Wie viele unabhängige Einheiten gibt es?',
      s: { coral: 'Eine Studie zu einer neuen Beschichtung verfolgte Schiffe', leaves: 'Eine Studie zum Verschleiß betrachtete Hauptmotoren', cells: 'Eine Studie zur Müdigkeit verfolgte wachhabende Offiziere' },
      ok: 'n = {c}. Messungen an derselben Einheit ähneln einander. Sie machen ihren Wert genauer, aber sie fügen keine Einheiten hinzu.',
      w: { all: 'Das sagt der Bericht. Aber Messungen an derselben Einheit sind nicht unabhängig.', per: 'Das ist die Anzahl der Messungen an jeder Einheit.' }
    },
    '5.c': { q: 'Jemand zählt {f} fast identische Messungen pro Motor als {f} Motoren. Um welchen Faktor ist der Standardfehler dann zu klein?' },
    '5.d': {
      q: 'Du hast {a} verspätete Schiffe unter denen gefunden, die nachts ankamen. Wie viele würdest du dort erwarten, wenn Verspätung und Ankunftszeit nichts miteinander zu tun hätten?',
      c0: 'verspätet',
      c1: 'pünktlich',
      r0: 'Nacht',
      r1: 'Tag'
    },
    '6.a': {
      q: 'Für ein kleines Containerschiff: umgeschlagene Container = {a} + {b} × Stunden im Hafen. Wie viele Container erwartest du bei einem Anlauf von {x} Stunden?',
      hint: 'Setze die Stunden ein, und vergiss den Achsenabschnitt nicht.',
      ok: '{a} + {b} × {x} = {y} Container, im Mittel für Anläufe dieser Länge. (Die ersten Stunden gehen für Festmachen, Luken und Papiere drauf.)'
    },
    '6.b': {
      q: 'Für ein kleines Containerschiff: umgeschlagene Container = {a} + {b} × Stunden im Hafen. Wie viele Container mehr erwartest du bei einem Anlauf von {z} Stunden als bei einem von {x} Stunden?',
      hint: 'Die Steigung ist der Unterschied pro Stunde. Der Achsenabschnitt fällt weg.',
      ok: '{d} Stunden × {b} Container pro Stunde = {y} Container mehr.',
      w: { one: 'Das ist der Unterschied für eine Stunde.', whole: 'Das ist die Anzahl für den längeren Anlauf selbst, nicht der Unterschied.' }
    },
    '6.d': {
      t: 'Zurück von der Spannung',
      q: 'Die Kalibriergerade eines Füllstandssensors in einem Ablauftank ist: Spannung = {b0} + {b1} × Füllstand. Der Sensor zeigt jetzt {A} V. Wie hoch ist der Füllstand?',
      ok: '({A} − {b0}) / {b1} = {c} m. Das gilt nur in dem Bereich, in dem du kalibriert hast.',
      w: { blank: 'Du hast vergessen, die Spannung des leeren Tanks abzuziehen, den Achsenabschnitt von {b0}.', forward: 'Du hast die Spannung als Füllstand eingesetzt. Stell die Gleichung um.' }
    },
    '7.a': {
      q: 'Du testest {m} Sensorkanäle auf dem Niveau von 5%. In Wirklichkeit ist bei keinem etwas nicht in Ordnung. Wie viele signifikante Ergebnisse erwartest du?',
      ok: '5% von {m} sind {e}. Alle sind falsch, und alle sehen wie ein Schaden aus.'
    },
    '7.e': {
      s: { three: 'Ein Bericht zeigt drei signifikante Variablen. Der Anhang erwähnt, dass fünfzehn gemessen wurden.', story: 'Beim Durchsehen der Daten merkst du, dass sich nur die Nachtwachen verbessern. Im Bericht schreibst du: „Wir haben erwartet, dass sich die Nachtwachen verbessern.“', none: '„Das neue Öl hat keinen Effekt auf den Verschleiß (p = 0,40, sechs Motoren pro Gruppe).“', stop: 'Du testest nach 10, 15 und 20 Schiffen und hörst auf, sobald p unter 0,05 fällt.', group: 'Die ganze Studie ergab nichts, aber für Tanker über fünfzehn Jahre schon. Die Einleitung handelt jetzt von Tankern über fünfzehn Jahre.', six: '„Beide Pumpentypen sind identisch, denn der Unterschied war nicht signifikant (n = 8).“' },
      ok: { story: 'Die Daten haben dich auf die Idee gebracht, also können sie sie nicht auch noch testen. Nenne es explorativ und teste es an neuen Wachen.', none: 'Sechs Motoren pro Gruppe können einen großen Effekt verpassen. Gib das Intervall an: Es zeigt, was noch möglich ist.', stop: 'Jeder Blick ist eine weitere Chance für einen Fehlalarm. Leg die Anzahl der Schiffe vorher fest.' }
    },
    '8.a': {
      o: { design: 'Versuchsplan und Anzahl der Einheiten festlegen' },
      s: { idea: 'Du hast das Gefühl, dass diese neue Beschichtung „irgendetwas bewirkt“.', hyp: 'Du erwartest, dass sich der mittlere Verbrauch zwischen Schiffen mit der neuen und Schiffen mit der alten Beschichtung unterscheidet.', data: 'Das letzte Schiff hat berichtet, und die Tabelle ist vollständig.', result: 'Du weißt, wie groß der Unterschied ist, wie unsicher er ist und ob er für den Reeder zählt.' },
      ok: { idea: 'Welche Variable, an welchen Schiffen, verglichen womit? Ohne das kannst du nichts planen.', hyp: 'Wie viele Schiffe, wie teilst du die Beschichtungen zu, was ist die unabhängige Einheit? Das ist der letzte Moment, in dem du das noch ändern kannst.' }
    },
    '8.b': {
      q: 'Schiffe mit dem alten Propeller fahren im Mittel {c} Seemeilen pro Tonne Brennstoff, Schiffe mit dem neuen {t}. Um wie viel Prozent weiter fahren die Schiffe mit dem neuen Propeller?',
      hint: 'Teile den Unterschied durch den Mittelwert des alten Propellers.',
      ok: 'Der Unterschied beträgt {d} Seemeilen, und {d} / {c} = {q}%. Damit kann ein Reeder mehr anfangen als mit einem p-Wert.',
      w: { diff: 'Das ist der Unterschied in Seemeilen. Vergleiche ihn mit dem alten Propeller.', other: 'Du hast durch den neuen Propeller geteilt. Der alte ist die Referenz.', ratio: 'Das ist die neue Strecke in Prozent der alten. Wie viel kommt dazu?' }
    },
    '8.c': {
      q: 'Mit {n} Schiffen pro Gruppe findest du eine Ersparnis von {m} t pro Tag (95%-Intervall {lo} bis {hi}, p = {p}). Was schreibst du?',
      o: { open: 'Wir konnten keine Ersparnis zeigen; alles zwischen {lo} und {hi} t pro Tag ist noch möglich', none: 'Die Beschichtung hat keinen Effekt' }
    },
    '9.a': {
      t: 'Die Hälfte davon',
      q: 'Für die Brennstofffilter eines Motors: Log-Odds, dass ein Filter noch sauber genug ist = {b0} − {b1} × Wochen im Einsatz. Nach wie vielen Wochen ist die Hälfte davon noch sauber genug? (Erfundene Zahlen.)',
      unit: 'Wochen',
      hint: 'Bei einer Wahrscheinlichkeit von einem Halb sind die Odds 1 und die Log-Odds 0. Für wie viele Wochen ergibt die Gleichung null?',
      ok: '{b0} − {b1} × Wochen = 0, die Zeit ist also {b0} / {b1} = {x} Wochen.',
      w: { sign: 'Richtige Größe, falsches Vorzeichen: Eine Zeit kann nicht negativ sein.', int: 'Das ist der Achsenabschnitt: die Log-Odds eines brandneuen Filters.' }
    },
    '9.b': {
      q: 'Für die Brennstofffilter eines Motors: Log-Odds, dass ein Filter noch sauber genug ist = {b0} − {b1} × Wochen im Einsatz. Wie groß ist diese Wahrscheinlichkeit nach {d} Wochen? (Zwischen 0 und 1. Erfundene Zahlen.)'
    },
    '9.c': {
      q: 'In einer Poisson-Regression ist der Koeffizient für Nebel {b}. Um wie viel Prozent steigt die Anzahl der Beinaheunfälle?',
      ok: 'exp({b}) = {r}: {r}-mal so viele Beinaheunfälle, also {q}% mehr.'
    },
    '9.d': {
      s: { eggs: 'Du notierst, wie viele Rettungsbootmotoren in jeder Flotte beim ersten Versuch anspringen.', plate: 'Du zählst die Fehlalarme pro Wache auf einem Schiff. Die Varianz ist gleich dem Mittelwert.', site: 'Du notierst, ob an jedem von 80 Liegeplätzen eine invasive Muschel vorkommt.', reads: 'Du zählst die Alarme pro Tag auf verschiedenen Schiffen. Die Varianz ist das Zehnfache des Mittelwerts.', mass: 'Du misst den Brennstoffverbrauch bei verschiedenen Geschwindigkeiten, und die Residuen sehen normalverteilt aus.', lice: 'Du zählst die Mängel pro Inspektion. Die meisten Schiffe haben keine, ein paar haben fünfzig.', decay: 'Du zählst die Schiffe, die pro Stunde eine Boje passieren, unabhängig voneinander, in verschiedenen Monaten.', enzyme: 'Du misst den Zylinderdruck bei verschiedenen Lasten, mit überall gleicher Streuung.' },
      ok: { eggs: 'So viele von so vielen: binomial, mit angesprungen und nicht angesprungen.', lice: 'Mängel häufen sich auf ein paar vernachlässigten Schiffen. Solche Anzahlen brauchen die negative Binomialverteilung.', decay: 'Die Schiffe kommen unabhängig voneinander: Poisson.' }
    },
    '10.a': {
      q: 'Du vergleichst zwei Schmieröle, mit je {b} Motoren. In jeder Ölprobe misst du {k} Größen, und du misst jede Probe {t}-mal. Das ergibt {tot} Werte. Für eine einzelne Größe: Wie groß ist n pro Öl?',
      ok: 'n = {b} Motoren. Nimm zuerst den Mittelwert der {t} wiederholten Messungen. Die anderen Größen sind andere Fragen, nicht mehr Motoren.',
      w: { tech: 'Du hast die wiederholten Messungen gezählt. Sie zeigen, wie genau das Labor ist, nicht, wie sehr sich Motoren unterscheiden.', both: 'Das ist die Gesamtzahl der Motoren. Wie viele sind es pro Öl?', half: 'Das sind alle Werte eines Öls, für alle Größen und mit allen wiederholten Messungen.' }
    },
    '10.b': {
      t: 'Drei Chargen für das Labor',
      q: 'Du hast {t} Ölproben von Schiffen mit dem neuen Additiv und {t} ohne, und das Labor analysiert {n} pro Charge. Welche Aufteilung ist die beste?',
      hint: 'Wenn eine Charge höhere Werte liefert als eine andere, kannst du die Öle dann noch vergleichen?',
      run: 'Charge {i}: {a} mit, {b} ohne.',
      ok: 'Jede Charge enthält gleich viele von beiden. Weicht eine Charge ab, weichen beide Arten von Proben gemeinsam ab, und der Vergleich bleibt fair.',
      w: { split: 'Liefert die erste Charge höhere Werte, hältst du das für einen Effekt des Additivs.', slope: 'Besser als getrennte Chargen, aber sie unterscheiden sich noch in ihrem Anteil an Proben mit dem Additiv. Es geht auch ohne das.', first: 'Die erste Charge enthält nur Proben mit dem Additiv. Bei ihnen kannst du die Charge nicht vom Additiv unterscheiden.' }
    },
    '10.c': {
      q: 'Um wie viel größer ist der Effekt der neuen Anzeige bei Offizieren, die neu an Bord sind, als bei erfahrenen?',
      hint: 'Berechne zuerst den Effekt der Anzeige in jeder Zeile und dann die Differenz der beiden Effekte.',
      c0: 'alte Anzeige',
      c1: 'neue Anzeige',
      r0: 'erfahren',
      r1: 'neu an Bord',
      cap: 'Mittlere Anzahl der in einer Übung gefundenen Fehler',
      ok: 'Bei erfahrenen Offizieren bringt die Anzeige {d1}, bei neuen {d2}. Die Interaktion ist {d2} − {d1} = {i}: Die Linien in einem Diagramm wären nicht parallel.',
      w: { main: 'Das ist der mittlere Effekt der Anzeige. Er verdeckt, dass die zwei Gruppen von Offizieren verschieden reagieren.', second: 'Das ist der Effekt bei den neuen Offizieren selbst. Vergleiche ihn mit dem Effekt bei den erfahrenen.', first: 'Das ist der Effekt bei den erfahrenen Offizieren.', sign: 'Richtige Größe, aber dreh die Subtraktion um: neu an Bord minus erfahren.' }
    },
    '10.d': {
      hint: 'Bekannte Unterschiede, unbekannte Unterschiede, zu wenige Einheiten oder ein Beobachter, der zu viel weiß?',
      o: { repl: 'Mehr unabhängige Einheiten' },
      s: { days: 'Das Labor kann nur acht Proben pro Tag analysieren, und du weißt, dass sich die Tage unterscheiden.', litter: 'Deine Schiffe gehören zu fünf Baureihen, und Schwesterschiffe ähneln einander.', order: 'Die ersten zehn Schiffe, die ins Dock kommen, würden die alte Beschichtung bekommen. Das könnten gerade die ältesten sein.', bench: 'Deine Testplatten hängen an einem Kai, und du vermutest, dass nicht jede Stelle dieselbe Strömung abbekommt, aber du weißt nicht, wo.', mouse: 'Du hast ein Schiff mit der neuen Beschichtung und eines mit der alten verglichen, mit je hundert Mittagsberichten.', plate: 'Du hast 24 Proben aus demselben Öltank genommen.', judge: 'Du bewertest nach Augenmaß, wie stark die Testplatten bewachsen sind, und hoffst, dass die neue Farbe wirkt.', score: 'Der Ausbilder, der die Brandschutzübung bewertet, hat auch die neue Schulung gegeben.' },
      ok: { litter: 'Gib jede Beschichtung an Schiffe aus jeder Baureihe. Die Baureihe ist dann ein Block.', order: 'Lass sample() entscheiden, nicht die Reihenfolge, in der sie ins Dock kommen.', bench: 'Du kannst keine Blöcke nach etwas bilden, das du nicht kennst. Das Los verteilt es auf die Farben.', mouse: 'Hundert Berichte von einem Schiff bleiben ein Schiff.', plate: 'Der Tank ist die Einheit. Nimm Proben aus mehr Tanks.', judge: 'Ohne es zu wollen, siehst du, was du hoffst. Verschlüssle die Platten und lass den Code erst danach auflösen.', score: 'Lass jemand anderen bewerten, oder sag nicht, welche Besatzungen die Schulung hatten.' },
      w: { repl: 'Mehr Einheiten würden diesen Fehler nicht beseitigen.' }
    },
    '11.b': {
      q: 'Jeder Punkt ist eine Ölprobe. Was trennt sie entlang der waagerechten Achse?',
      key: 'Blau: altes Additiv. Orange: neues Additiv. Kreise: Labor 1. Quadrate: Labor 2.',
      o: { group: 'Das Additiv', batch: 'Das Labor' },
      ok: { batch: 'Kreise und Quadrate liegen auseinander, und die Farben sind gemischt. Der größte Unterschied in deinen Daten kommt vom Labor, nicht vom Additiv.' }
    },
    '12.a': {
      q: 'Diese Tabelle enthält {r} Zylinderlaufbuchsen, mit einer Spalte pro Inspektion ({t} Inspektionen). Wie viele Zeilen hat sie, wenn sie tidy ist, mit einer Zeile pro Beobachtung?',
      plant: 'Laufbuchse',
      week: 'Inspektion {i}',
      hint: 'Eine Beobachtung ist eine Laufbuchse bei einer Inspektion.',
      ok: '{r} Laufbuchsen × {t} Inspektionen = {n} Zeilen, mit den Spalten Laufbuchse, Inspektion und Verschleiß. In R: pivot_longer().',
      w: { rows: 'Das ist die Anzahl der Laufbuchsen, wie jetzt. Jede Laufbuchse wurde mehr als einmal gemessen.', cols: 'Das ist die Anzahl der Inspektionen.', cells: 'Du hast die Spalte mit den Namen der Laufbuchsen mitgezählt.' }
    },
    '12.c': {
      hint: 'Messungen des Meeres, gesichtete Tiere, Wettermeldungen oder alles andere?',
      o: { geo: 'EMODnet (Messungen des Meeres und des Meeresbodens)', gbif: 'OBIS (auf See gesichtete Tiere und Pflanzen)', pdb: 'Der nationale Wetterdienst (Wettermeldungen von Schiffen)' },
      s: { rna: 'Du hast Lotungen des Meeresbodens in der Ansteuerung eines Hafens.', birds: 'Du hast zehn Jahre Walsichtungen von der Brücke aus, mit Ort und Datum.', code: 'Du hast die R-Skripte und die Abbildungen deines Berichts.', herb: 'Du hast 4 000 Sichtungen von Seevögeln aus alten Logbüchern digitalisiert.', chip: 'Du hast den Salzgehalt und die Temperatur des Wassers entlang einer festen Route gemessen.', table: 'Du hast eine Tabelle mit Motorverschleiß, für die es kein spezialisiertes Archiv gibt.', fold: 'Du hast alle sechs Stunden Wind, Luftdruck und Wellen notiert, als freiwilliges Beobachtungsschiff.', crystal: 'Du hast den Luftdruck und den Wind aus Jahren von Decktagebüchern.' },
      ok: { rna: 'EMODnet führt Lotungen aus vielen Ländern zusammen, damit andere sie für eine Karte des Meeresbodens nutzen können.', birds: 'In OBIS können andere deine Sichtungen nach Art und nach Ort finden.', herb: 'Sichtungen von Arten auf See gehören zu OBIS.', chip: 'Messungen des Meerwassers sind das, was EMODnet sammelt.', fold: 'Wetterdienste sammeln diese Meldungen von Schiffen aus aller Welt, und Vorhersagen und Klimastudien hängen davon ab.', crystal: 'Alte Logbücher sind kostbar für die Klimaforschung. Biete sie dem Wetterdienst an.' },
      w: { geo: 'Das ist für Messungen des Meeres und des Meeresbodens.', gbif: 'Das ist dafür, wo und wann eine Art gesichtet wurde.', pdb: 'Das ist für Wettermeldungen.' }
    },
    '13.a': {
      q: 'Wie groß ist der Effekt des Trimms {at}?',
      hint: 'Bleib in einer Zeile: hecklastig minus gleichlastig.',
      poor: 'gleichlastig',
      rich: 'hecklastig',
      low: 'langsam',
      high: 'schnell',
      cap: 'Mittlerer Brennstoffverbrauch (t pro Tag)',
      s: { low: 'bei niedriger Geschwindigkeit', high: 'bei hoher Geschwindigkeit' },
      ok: '{x} − {y} = {e} t pro Tag. Das ist ein einfacher Effekt: der Effekt eines Faktors auf einer Stufe des anderen.',
      w: { main: 'Das ist der Mittelwert über beide Geschwindigkeiten, der Haupteffekt.', other: 'Das ist der Effekt bei der anderen Geschwindigkeit.' }
    },
    '13.b': {
      y: 'Brennstoff (t pro Tag)',
      n0: 'gleichlastig',
      n1: 'hecklastig',
      low: 'langsam',
      high: 'schnell',
      o: { a: 'Nur die Geschwindigkeit zählt', b: 'Nur der Trimm zählt', inter: 'Der Effekt des Trimms hängt von der Geschwindigkeit ab' },
      ok: { a: 'Die Linien sind flach (der Trimm tut nichts) und liegen auseinander (die Geschwindigkeit tut etwas).', b: 'Die Linien sind geneigt (der Trimm tut etwas) und liegen fast aufeinander (die Geschwindigkeit tut nichts).', inter: 'Die Linien sind nicht parallel. Der Effekt des Trimms ist bei hoher Geschwindigkeit anders, also berichte nicht einen einzigen Effekt.' }
    },
    '13.c': {
      s: { balanced: 'Du hast zehn Reisen in jeder der vier Kombinationen.', lost: 'Ein paar Reisen wurden abgesagt, also sind die Anzahlen ungleich. Es gibt kein Anzeichen einer Interaktion.', inter: 'Deine Anzahlen sind ungleich, die Interaktion ist stark, und der Kunde verlangt trotzdem einen Test der Haupteffekte.' }
    },
    '14.a': {
      q: 'Alle Schiffe zusammen haben einen mittleren Verbrauch von {M} kg pro Seemeile. Dieses Schiff hat einen Mittelwert von {m}, aus nur wenigen Mittagsberichten. Nach dem Modell verdienen seine eigenen Berichte ein Gewicht von {w}. Was schätzt das gemischte Modell für dieses Schiff?',
      hint: 'Geh vom Gesamtmittelwert aus, und geh {wp} des Weges zum eigenen Mittelwert des Schiffs.',
      ok: '{M} + {w} × ({d}) = {e}. Je weniger Berichte ein Schiff hat, desto mehr borgt es von den anderen.',
      w: { all: 'Das ist der Gesamtmittelwert. Seine eigenen Berichte zählen durchaus.', turned: 'Du hast die Gewichte vertauscht: {w} gehört zum Schiff selbst.' }
    },
    '14.b': {
      q: 'Drei Schiffe liegen gleich weit vom Gesamtmittelwert entfernt. Welches zieht das gemischte Modell am stärksten zur Mitte?',
      fish: 'Schiff {f}',
      id: 'Schiff',
      n: 'Mittagsberichte',
      ok: { why: 'Schiff {few}, mit nur 2 Berichten. Sein Mittelwert kann zufällig weit danebenliegen, also stützt sich das Modell mehr auf die anderen Schiffe.' },
      w: { k0: 'Dieses hat mehr Berichte, also ist sein Mittelwert vertrauenswürdiger.', k1: 'Dieses hat mehr Berichte, also ist sein Mittelwert vertrauenswürdiger.', k2: 'Dieses hat mehr Berichte, also ist sein Mittelwert vertrauenswürdiger.', eq: 'Sie liegen gleich weit entfernt, aber sie haben nicht gleich viele Berichte.' }
    },
    '14.c': {
      hint: 'Gibt es mehrere Messungen pro Einheit? Bekam jede Einheit beide Behandlungen? Ist die Antwort Ja oder Nein?',
      s: { half: 'Du hast zehn Mittagsberichte von jedem von 12 Schiffen. Sechs Schiffe haben die neue Beschichtung, sechs nicht.', both: 'Du hast 15 Schiffe auf vielen Reisen gemessen, mit und ohne Wetterrouting. Du erwartest, dass sie nicht alle gleich viel davon haben.', alive: 'Du testest 20 Kadetten je fünfmal: Finden sie den Ausgang des verrauchten Übungsraums oder nicht? Die Hälfte von ihnen hatte zusätzliches Training.', once: 'Du hast den Verschleiß von 40 Motoren gemessen, je einmal. Die Hälfte läuft mit einem anderen Öl.', leaves: 'Du hast zehn Stellen an jedem von 16 Rümpfen bewertet. Acht Rümpfe waren gereinigt worden.', diet: 'Zwölf Motoren liefen abwechselnd mit beiden Brennstoffen, mit mehreren Messungen pro Brennstoff. Manche scheinen viel mehr davon zu haben als andere.', trap: 'Du hast 30 Rauchmelder an sieben Tagen getestet: Reagiert er oder nicht? Die Hälfte der Melder hat ein neues Gehäuse.' },
      ok: { half: 'Mehrere Berichte pro Schiff, und jedes Schiff hat nur eine Beschichtung: ein Grundniveau pro Schiff (zufälliger Achsenabschnitt).', both: 'Jedes Schiff bekam beides, also kannst du eine eigene Reaktion pro Schiff schätzen (zufällige Steigung).', alive: 'Ja oder Nein, wiederholt pro Kadett: logistisch, mit einem zufälligen Achsenabschnitt.', once: 'Ein Wert pro Motor: Nichts ist wiederholt, also genügt die gewöhnliche Regression.', leaves: 'Der Rumpf wurde gereinigt, nicht die Stelle: ein Grundniveau pro Rumpf.', diet: 'Jeder Motor bekam beide Brennstoffe, und die Reaktionen unterscheiden sich: eine zufällige Steigung.', trap: 'Ja oder Nein, wiederholt pro Melder: logistisch, mit einem zufälligen Achsenabschnitt.' },
      w: { int: 'Dieses Modell gibt jeder Einheit ihr eigenes Grundniveau, für einen gemessenen Wert, und allen dieselbe Reaktion.', slope: 'Dieses Modell braucht Einheiten, die beide Behandlungen bekamen, mehrmals.' }
    },
    '15.a': {
      q: 'Das sind die Monate, nach denen {n} Wellendichtungen versagten. Ein Plus bedeutet, dass du diese Dichtung in diesem Monat nicht mehr beobachtet hast, bevor sie versagt hatte. Welcher Anteil funktioniert nach Kaplan und Meier direkt nach Monat {day} noch?',
      hint: 'Für jeden Monat mit einem Ausfall: (Dichtungen noch in Betrieb − 1) / Dichtungen noch in Betrieb. Multipliziere diese Brüche. Eine Dichtung mit einem Plus zählt danach nicht mehr mit.',
      ok: '{f} = {s}%. Die Dichtungen mit einem Plus machen keine Stufe, aber sie senken die Anzahl, die noch in Betrieb ist.',
      w: { event: 'Du hast die Dichtungen mit einem Plus behandelt, als hätten sie versagt.', drop: 'Du hast die Dichtungen mit einem Plus ganz weggelassen. Bis zu diesem Monat haben sie dir durchaus etwas gesagt: noch nicht.', turned: 'Das ist der Anteil, der versagt hat.' }
    },
    '15.b': {
      q: 'Wie groß ist die mediane Lebensdauer der Dichtungen in diesem Versuch?',
      unit: 'Monate',
      x: 'Monat',
      y: 'Noch in Betrieb',
      ok: 'Die Kurve fällt in Monat {m} unter 50%: Bis dahin hatte die Hälfte der Dichtungen versagt.',
      w: { half: 'Das ist die Hälfte der Beobachtungszeit. Schau auf die Hälfte der Dichtungen: 50% auf der senkrechten Achse.' }
    },
    '15.c': {
      q: 'Für neue Dichtungen gegenüber dem alten Typ ergibt eine Cox-Regression auf den Ausfall eine Hazard Ratio von {h} (95%-Intervall {a} bis {b}). Was bedeutet das?',
      o: { faster: 'Zu jedem Zeitpunkt ist es wahrscheinlicher, dass eine neue Dichtung, die noch funktioniert, versagt', slower: 'Zu jedem Zeitpunkt ist es weniger wahrscheinlich, dass eine neue Dichtung, die noch funktioniert, versagt', days: 'Neue Dichtungen halten {h}-mal so viele Monate' },
      ok: { faster: 'Über 1, und das ganze Intervall auch: Die neuen Dichtungen versagen mit der {h}-fachen Rate.', slower: 'Unter 1, und das ganze Intervall auch: Die neuen Dichtungen versagen mit der {h}-fachen Rate, halten also länger.', open: 'Das Intervall enthält 1, also können die neuen Dichtungen besser oder schlechter sein.' },
      w: { days: 'Das Verhältnis vergleicht Raten, nicht Zeiten. Eine höhere Rate bedeutet ein kürzeres Leben.' }
    },
    '15.d': {
      hint: 'Hat der Grund, warum sie ausscheiden, etwas mit ihrer Ausfallwahrscheinlichkeit zu tun?',
      w: { fine: 'Hatten die Ausgeschiedenen dieselben Aussichten wie die Verbliebenen?', guilty: 'Der Grund hat nichts damit zu tun, wie es um sie stand. Die Verbliebenen können für sie sprechen.' },
      s: { end: 'Die Studie endete nach 60 Wochen, und 14 Pumpen liefen noch.', sick: 'Du hast die Pumpen, die schon stark leckten, aus der Studie genommen.', power: 'Ein ausgelostes Schiff der Flotte wurde zur Halbzeit mit einem anderen Fabrikat ausgerüstet.', moved: 'Die Schiffe, deren Pumpen gut liefen, schickten ihre Berichte nicht mehr ein.', drawn: 'Jeden Monat hast du zwei Pumpen für eine andere Studie ausgelost.', side: 'Pumpen, die stark vibrierten, wurden vorsorglich ersetzt, und du hast sie aus den Augen verloren.' },
      ok: { end: 'Am Ende liefen sie alle noch, in welchem Zustand auch immer. Dafür ist die Methode gemacht.', sick: 'Du hast die entfernt, die kurz vor dem Ausfall standen. Die Kurve wird viel zu optimistisch.', power: 'Das Los schaut nicht auf den Zustand der Pumpen.', drawn: 'Das Los schaut nicht auf den Zustand der Pumpen.', side: 'Den Ausgeschiedenen ging es wahrscheinlich schlechter, und du weißt nicht, wann sie versagt hätten.' }
    },
    '16.c': {
      s: { index: 'Du hast aus 60 Hafenanläufen einen Sicherheitsindex berechnet und willst wissen, wie genau er ist.', half: 'Dein System hat keine Verspätung unter einer Stunde erfasst, und du willst den wahren Median kennen.' },
      ok: { index: 'Es gibt keine Formel, aber genug Hafenanläufe: Zieh neue Sätze von 60 Anläufen und berechne den Index jedes Mal.', half: 'Resampling wiederholt, was in deiner Stichprobe ist, die Verzerrung inbegriffen. Du brauchst eine andere Aufzeichnung.' }
    },
    '17.a': {
      s: { blood: 'Du suchst Motoren mit ähnlichen Temperaturen, Drücken und Vibrationen.', genes: 'Du suchst Alarme, die während einer Reise gemeinsam steigen und fallen.', lakes: 'Du suchst Häfen mit demselben saisonalen Verkehrsmuster, auch wenn manche viel größer sind als andere.', soil: 'Du suchst Ölproben mit etwa gleichen Mengen an Eisen, Kupfer und Wasser.', leaf: 'Du suchst Schiffe mit etwa gleicher Länge, Breite und gleichem Tiefgang.', day: 'Du suchst Schiffe, die ihre Strahlruder zu denselben Stunden benutzen, ob viel oder wenig.' },
      ok: { blood: 'Eine hohe Temperatur ist nicht dasselbe wie eine niedrige. Das Niveau zählt (nach dem Skalieren, da die Einheiten verschieden sind).', genes: 'Sie dürfen häufig oder selten sein: Was zählt, ist, dass sie gemeinsam steigen und fallen.', lakes: 'Der große und der kleine Hafen haben denselben Rhythmus, und danach fragst du.', leaf: 'Größe ist ein Niveau. Zwei Schiffe mit denselben Proportionen können sich in der Größe stark unterscheiden.', day: 'Die Stunden machen das Muster. Wie viel sie sie benutzen, spielt hier keine Rolle.' }
    },
    '17.b': {
      q: 'Bei einem Spiel mit k-means gehören vier Ölproben zur selben Gruppe, mit diesen Eisenmengen: {a} mg/kg. Eine fünfte, {out} mg/kg, gehört zu einer anderen Gruppe. Auf welchen Wert rückt das Zentrum der ersten Gruppe?',
      ok: 'Der Mittelwert ihrer eigenen vier Mitglieder: {sum} / 4 = {m} mg/kg.'
    },
    '17.c': { q: 'Welche Ölprobe ähnelt Probe {x} am meisten?', iso: 'Probe {n}' },
    '17.d': {
      s: { select: 'Du wählst die 100 Kanäle aus, die sich zwischen ausgefallenen und nicht ausgefallenen Motoren am stärksten unterscheiden, clusterst die Motoren nach diesen Kanälen, und die zwei Gruppen trennen sich.', same: 'Du clusterst Schiffe nach 50 Variablen und vergleichst die Gruppen dann für dieselben 50 Variablen mit korrigierten t-Tests.', stain: 'Du clusterst Ölunfälle nach ihrem chemischen Fingerabdruck, und dann zeigen die Logbücher ein Schiff in der Nähe aller Unfälle einer Gruppe.', fresh: 'Du wiederholst die ganze Studie mit anderen Schiffen, und dieselben Gruppen tauchen wieder auf.', half: 'Du bildest die Gruppen mit der Hälfte der Variablen und vergleichst sie für die andere Hälfte.', diet: 'Du clusterst Schiffe nach Länge und Breite und zeigst dann mit einem t-Test, dass sich die Gruppen in der Länge unterscheiden.' },
      ok: { select: 'Die Auswahl hat die Antwort schon benutzt. Diese Motoren müssen sich trennen, selbst wenn die Kanäle reines Rauschen sind.', same: 'Die Gruppen wurden so gebildet, dass sie sich in diesen Variablen unterscheiden. Keine Korrektur für multiples Testen behebt das.', stain: 'Die Logbücher sind eine andere Art von Beleg, und sie hätten den Gruppen widersprechen können.' }
    },
    '18.a': {
      q: 'Du willst einen Unterschied von {d} nachweisen, und die Standardabweichung ist {sd}, in denselben Einheiten. Wie viele Schiffe pro Gruppe brauchst du ungefähr für eine Teststärke von 80%?',
      w: { turned: 'Du hast das Verhältnis umgedreht. Mehr Rauschen muss mehr Einheiten erfordern.' }
    },
    '18.b': {
      q: 'Um einen Unterschied von {d} g/kWh im spezifischen Brennstoffverbrauch nachzuweisen, brauchst du {n} Motoren pro Gruppe. Wie viele brauchst du für einen Unterschied von {e} g/kWh?',
      ok: 'Ein {k}-mal so kleiner Effekt braucht {k}² = {k2}-mal so viele Motoren: etwa {a} pro Gruppe.',
      w: { turned: 'Ein kleinerer Effekt ist schwerer zu sehen, also brauchst du mehr Motoren, nicht weniger.' }
    },
    '18.c': {
      t: 'Was ist ein Mittagsbericht wert?',
      q: 'Ein Schiff schickt {m} Mittagsberichte, und der Anteil der Varianz, der zwischen den Schiffen liegt (die Intraklassenkorrelation), ist {i}. Wie viele unabhängige Beobachtungen sind diese {m} Berichte wert?',
      ok: '{m} / {f} = {w}. Berichte von einem Schiff erzählen dir zum Teil dieselbe Geschichte.',
      w: { all: 'Nur wenn sich die Schiffe überhaupt nicht unterschieden. Berichte von einem Schiff ähneln einander.', one: 'So wäre es, wenn alle Berichte eines Schiffs identisch wären. Sie fügen durchaus etwas hinzu.', part: 'Der Verlust wächst mit der Anzahl der Berichte. Nimm die Formel aus dem Hinweis.' }
    },
    '18.d': {
      s: { eyes: 'Du testest eine Beschichtung gegen Bewuchs an 20 Schiffen: 10 bekommen auf beiden Seiten die neue Beschichtung, und 10 auf beiden die alte.', donors: 'Du vergleichst zwei Öle in Generatoren. Jedes Schiff hat zwei identische Generatoren, aber du wolltest für jedes Öl ein anderes Schiff nehmen.', shelves: 'Du vergleichst vier Farben auf Testplatten in sechs Häfen, und jeder Hafen hat sein eigenes Wasser und seine eigene Temperatur.', days: 'Du vergleichst drei Verfahren in einem Simulator, du schaffst nur 12 Besatzungen am Tag, und kein Tag ist wie der andere.', pots: 'Die Schulung bekommt eine ganze Besatzung. Du hast 3 Besatzungen pro Schulung, mit je 30 Personen.', dishes: 'Du lässt 3 Motoren mit jedem Öl laufen und nimmst 500 Messungen an jedem Motor.' },
      ok: { eyes: 'Die neue Beschichtung auf der einen Seite, die alte auf der anderen. Dann fallen die Unterschiede zwischen Schiffen und Routen weg.', donors: 'Gib jedem der zwei Generatoren ein anderes Öl. Die Unterschiede zwischen Schiffen fallen weg.', shelves: 'Häng jede Farbe in jeden Hafen. Dann fallen die Unterschiede zwischen den Häfen aus dem Vergleich heraus.', days: 'Mach jeden Tag alle drei Verfahren, mit je vier Besatzungen. Dann kann der Tag den Vergleich nicht mehr stören.', pots: 'Die Besatzung ist die Einheit. Dreißig Menschen auf einem Schiff lernen voneinander. Zehn Besatzungen mit je ein paar Tests würden dir viel mehr sagen.', dishes: 'Der Motor ist die Einheit, also n = 3. Weniger Messungen und mehr Motoren, am besten auf verschiedenen Schiffen.' }
    },
    '18.e': {
      t: 'Manche gehen verloren',
      q: 'Du brauchst am Ende {n} Testplatten pro Gruppe und erwartest, {l}% davon auf See zu verlieren. Mit wie vielen beginnst du pro Gruppe?',
      ok: '{n} / {q} = {e}, also {a} Platten. Runde immer auf.'
    },
    '19.a': {
      t: 'Zähl die Container',
      q: 'Auf einem Fahrtgebiet enthalten {pr}% der Container Gefahrgut, das nicht deklariert wurde. Ein Scan findet {se}% dieser Container und ist bei {sp}% der anderen zu Recht negativ. Dein Container ergibt einen positiven Scan. Wie groß ist die Wahrscheinlichkeit, dass er Gefahrgut enthält, in Prozent? (Erfundene Zahlen.)',
      hint: 'Stell dir 1 000 Container vor. Wie viele mit Gefahrgut ergeben einen positiven Scan, und wie viele ohne?',
      ok: 'Von 1 000 Containern enthalten {I} Gefahrgut, und {tp} davon ergeben einen positiven Scan. Von den {H} anderen tun das {fp} ebenfalls. Also {tp} von {all}: {a}%.',
      w: { sens: 'Das ist die Wahrscheinlichkeit eines positiven Scans, wenn der Container Gefahrgut enthält. Du willst es umgekehrt.', spec: 'Das ist die Wahrscheinlichkeit eines negativen Scans, wenn alles in Ordnung ist.', prev: 'Das wusstest du schon vor dem Scan. Der positive Scan hat dir etwas gesagt.', count: 'Das ist eine Anzahl Container. Teile sie durch alle Container mit positivem Scan.', turned: 'Das ist die Wahrscheinlichkeit, dass alles in Ordnung ist.' }
    },
    '19.b': {
      t: 'Alte Inspektionen und neue',
      q: 'Dein Prior für den Anteil der Inspektionen ohne Beanstandung ist {w} frühere Inspektionen wert, davon {u} ohne Beanstandung. Jetzt hast du {n} neue Inspektionen, und {k} sind ohne Beanstandung. Welcher Anteil ist jetzt der plausibelste, in Prozent?',
      hint: 'Zähl sie einfach zusammen: alle Inspektionen ohne Beanstandung und alle Inspektionen.',
      ok: '{u} + {k} = {su} von {w} + {n} = {sn} Inspektionen, also {a}%. Der Posterior liegt zwischen dem Prior und den Daten.',
      w: { prior: 'Das ist noch dein Prior. Die neuen Inspektionen zählen auch.', mean: 'Du hast die Mitte der beiden genommen. Aber jeder zählt nach seiner Anzahl an Inspektionen.' }
    },
    '19.c': {
      s: { h0: 'Würde die Beschichtung nichts tun, käme eine so große Ersparnis in 1 von 700 Versuchen vor.', many: 'Würden wir die Studie viele Male wiederholen, enthielten 95% der so gebildeten Intervalle die wahre Ersparnis.', inside: 'Bei diesen Daten und unserem Prior liegt die wahre Ersparnis mit einer Wahrscheinlichkeit von 95% zwischen 1,1 und 4,3 t pro Tag.', limit: 'Mit einer Wahrscheinlichkeit von 81% spart die Beschichtung mehr als 2 t pro Tag.', least: 'Gäbe es keine Ersparnis, wären mindestens so extreme Daten selten.' },
      ok: { inside: 'Eine Wahrscheinlichkeit für die wahre Ersparnis selbst, mit Angabe des Priors: Das ist ein Glaubwürdigkeitsintervall.' }
    },
    '19.d': {
      q: 'Du hast dieselbe Analyse mit drei vernünftigen Priors gemacht. Die Tabelle zeigt die Wahrscheinlichkeit, dass die Ersparnis größer als 1 t pro Tag ist. Was berichtest du?',
      prob: 'Wahrscheinlichkeit von mehr als 1 t pro Tag'
    }
  },
  plan: {
    lead: 'Wähle den Plan deines Versuchs und gib deine eigenen Zahlen ein. Du bekommst den Stichprobenumfang, was ein kleinerer noch zeigen könnte, und einen Satz für deinen Bericht.',
    p: {
      sp: 'Standardabweichung zwischen Einheiten (Schiffen)',
      ss: 'Standardabweichung innerhalb einer Einheit (Reisen)',
      ev: 'Einheiten mit dem Ereignis vor dem Ende (%)'
    },
    report: 'Für deinen Bericht',
    reporthow: 'Ersetze die Teile in eckigen Klammern. Wer den Versuch bezahlt, wird genau danach fragen.',
    d: {
      two: { what: 'Zwei getrennte Gruppen, eine Messung pro Einheit, verglichen mit einem t-Test.', n: 'Einheiten pro Gruppe', ans: 'Du brauchst {n} Einheiten pro Gruppe, insgesamt {tall}.', mind: 'Ist die Variation zwischen Einheiten groß, sind Paare oder Blöcke viel billiger als mehr Einheiten.', say: 'Um einen Unterschied von {d} [Einheit; der kleinste Unterschied, der zählt, weil ...] mit einer Teststärke von {pw}% bei einem zweiseitigen Signifikanzniveau von {a} nachzuweisen, brauchen wir bei einer angenommenen Standardabweichung von {sd} [Quelle] {n} Einheiten pro Gruppe.' },
      paired: { what: 'Jede Einheit bekommt beide Bedingungen, oder du arbeitest mit Paaren, die einander ähneln, etwa Schwesterschiffen. Die Standardabweichung ist die zwischen Einheiten. Der Rechner wandelt sie in die der Differenzen um.', say: 'Um eine mittlere Differenz von {d} [Einheit; der kleinste Unterschied, der zählt, weil ...] innerhalb von Paaren mit einer Teststärke von {pw}% bei einem zweiseitigen Signifikanzniveau von {a} nachzuweisen, brauchen wir bei einer angenommenen Standardabweichung von {sd} zwischen Einheiten und einer Korrelation von {r} innerhalb der Paare [Quelle] {n} Paare.' },
      block: { what: 'Jeder Block (eine Route, eine Reise, eine Dockzeit) enthält jede Behandlung einmal. Die Unterschiede zwischen den Blöcken fallen dann aus dem Vergleich zweier Behandlungen heraus.', ans: 'Du brauchst {n} Blöcke, mit je einer Einheit pro Behandlung: {tall} Einheiten für zwei Behandlungen.', mind: 'Bei mehr als zwei Behandlungen bekommt jeder Block eine Einheit mehr pro Behandlung, und die Anzahl der Blöcke bleibt etwa gleich. Vergleichst du mehrmals, nimm ein strengeres Signifikanzniveau.' },
      multi: { n: 'Einheiten pro Gruppe', ans: 'Du brauchst {n} Einheiten pro Gruppe. Bei {g} Gruppen macht das {tall}.', say: 'Um einen Unterschied von {d} [Einheit; der kleinste Unterschied, der zählt, weil ...] in jedem von {k} geplanten Vergleichen mit einer Teststärke von {pw}% bei einem gesamten zweiseitigen Signifikanzniveau von {a} (Bonferroni) nachzuweisen, brauchen wir bei einer angenommenen Standardabweichung von {sd} [Quelle] {n} Einheiten pro Gruppe.' },
      main: { what: 'Zwei Faktoren mit je zwei Stufen, vollständig gekreuzt. Jede Einheit sagt dir etwas über beide Faktoren.', n: 'Einheiten pro Kombination', ans: 'Du brauchst {n} Einheiten pro Kombination, insgesamt {tall}, für beide Haupteffekte.', say: 'Um einen Haupteffekt von {d} [Einheit; der kleinste Unterschied, der zählt, weil ...] eines der beiden Faktoren in einem 2 × 2-Plan mit einer Teststärke von {pw}% bei einem zweiseitigen Signifikanzniveau von {a} nachzuweisen, brauchen wir bei einer angenommenen Standardabweichung von {sd} [Quelle] {n} Einheiten pro Kombination.' },
      inter: { n: 'Einheiten pro Kombination', ans: 'Du brauchst {n} Einheiten pro Kombination, insgesamt {tall}.', mind: 'Eine Interaktion braucht etwa viermal so viele Einheiten wie ein Haupteffekt derselben Größe. Eine nicht signifikante Interaktion in einem kleineren Experiment sagt so gut wie nichts.', say: 'Um eine Interaktion von {d} [Einheit; der kleinste Unterschied zwischen den beiden Effekten, der zählt, weil ...] in einem 2 × 2-Plan mit einer Teststärke von {pw}% bei einem zweiseitigen Signifikanzniveau von {a} nachzuweisen, brauchen wir bei einer angenommenen Standardabweichung von {sd} [Quelle] {n} Einheiten pro Kombination.' },
      nested: { name: 'Schiffe, Motoren oder Besatzungen', what: 'Die Behandlung bekommt ein Schiff, ein Motor oder eine Besatzung, und du misst darin mehrere Reisen, Werte oder Personen. Das Schiff ist die Versuchseinheit.', n: 'Einheiten (Schiffe) pro Gruppe', say: 'Um einen Unterschied von {d} [Einheit; der kleinste Unterschied, der zählt, weil ...] mit einer Teststärke von {pw}% bei einem zweiseitigen Signifikanzniveau von {a} nachzuweisen, brauchen wir bei einer angenommenen Standardabweichung von {sp} zwischen und {ss} innerhalb von [Schiffen] [Quelle] und {m} Messungen pro [Schiff] {n} [Schiffe] pro Gruppe.' },
      prop: { what: 'Ein Ja oder ein Nein pro Einheit: bestanden oder nicht, verspätet oder pünktlich. Die Anteile legen die Variation selbst fest, also gibt es keine Standardabweichung einzugeben.', n: 'Einheiten pro Gruppe', ans: 'Du brauchst {n} Einheiten pro Gruppe, insgesamt {tall}.', say: 'Um eine Änderung des Anteils der [Schiffe, die die Inspektion bestehen,] von {p1} auf {p2} [die kleinste Änderung, die zählt, weil ...] mit einer Teststärke von {pw}% bei einem zweiseitigen Signifikanzniveau von {a} nachzuweisen, brauchen wir {n} Einheiten pro Gruppe.' },
      count: { what: 'Eine Anzahl pro Einheit: Alarme pro Wache, Mängel pro Inspektion. Die Anzahlen dürfen stärker schwanken, als reiner Zufall erlaubt, wie in der negativen Binomialverteilung.', n: 'Einheiten pro Gruppe', ans: 'Du brauchst {n} Einheiten pro Gruppe, insgesamt {tall}.', mind: 'Die Dispersion θ ist entscheidend. In R schätzt MASS::glm.nb() sie aus früheren Daten. Ein sehr großes θ ergibt reine Poisson-Anzahlen, und die sind an Bord selten.', say: 'Um eine Änderung der mittleren Anzahl der [Alarme] von {m1} auf {m2} [die kleinste Änderung, die zählt, weil ...] mit einer Teststärke von {pw}% bei einem zweiseitigen Signifikanzniveau von {a} nachzuweisen, brauchen wir bei angenommenen negativ-binomialen Anzahlen mit einer Dispersion θ von {th} [Quelle] {n} Einheiten pro Gruppe.' },
      surv: { what: 'Du verfolgst zwei gleich große Gruppen, bis etwas passiert: ein Ausfall, ein Leck, eine Reparatur. Die Anzahl der Ereignisse zählt, nicht die Anzahl der Einheiten.', n: 'Einheiten, beide Gruppen zusammen', ans: 'Du brauchst {tevents} Ereignisse, also {n} Einheiten in den zwei Gruppen zusammen.', mind: 'Länger beobachten bringt mehr Ereignisse und ist oft billiger als mehr Einheiten.', say: 'Um eine Hazard Ratio von {hr} [der kleinste Effekt, der zählt, weil ...] mit einer Teststärke von {pw}% bei einem zweiseitigen Signifikanzniveau von {a} nachzuweisen, brauchen wir {tevents} Ereignisse. Wir erwarten bei {ev}% der Einheiten ein Ereignis vor dem Ende der Studie [Quelle] und brauchen daher insgesamt {n} Einheiten.' },
      cor: { what: 'Zwei Messungen an jeder Einheit: Hängen sie zusammen?', n: 'Einheiten', ans: 'Du brauchst {n} Einheiten.', say: 'Um eine Korrelation von {r} [die schwächste, die zählt, weil ...] mit einer Teststärke von {pw}% bei einem zweiseitigen Signifikanzniveau von {a} nachzuweisen, brauchen wir {n} Einheiten.' }
    }
  },
  exp: {
    own: {
      compare: { mind: 'Diese Tests behandeln jede Zeile als eine andere Einheit. Gibt es mehrere Zeilen pro Schiff, Motor oder Person? Dann wähle „Wiederholte Messungen“. Und ist der Unterschied groß genug, um zu zählen? Das beantwortet dir kein Test.' },
      counts: { mind: 'Jede Einheit darf nur einmal gezählt werden. Liegt eine erwartete Anzahl unter etwa 5, vertrau dem exakten Test nach Fisher und nicht dem Chi-Quadrat-Test.' },
      yesno: { mind: 'Eine Odds Ratio multipliziert die Odds, nicht die Wahrscheinlichkeit. Und achte auf die Größe einer Einheit von x: Eine Odds Ratio pro Minute liegt näher bei 1 als eine pro Stunde.' },
      survival: { lead: 'Eine Kaplan–Meier-Kurve deiner eigenen Daten, mit den Einheiten, denen noch nichts passiert ist.', mind: 'Behalte die Einheiten, denen nichts passiert ist, in der Tabelle, mit dem letzten Tag, an dem du sie gesehen hast. Schieden sie aus, weil es schon schiefging, ist die Kurve zu optimistisch.' },
      repeat: { title: 'Einheiten oder Messungen?', lead: 'Mehrere Messungen pro Einheit: Was passiert, wenn du jede davon zählst, und was, wenn du es richtig machst?', need: 'Braucht eine Spalte mit Zahlen, eine Spalte mit zwei Gruppen und eine Spalte, die sagt, welche Einheit es war', roles: { id: 'Einheit' }, reads: { n: 'Messungen / Einheiten', honest: 'Jede Einheit zählt', sd: 'SD zwischen / innerhalb von Einheiten' }, mind: 'Mehr Messungen machen jede Einheit genauer, aber sie geben dir nicht mehr Einheiten.' },
      many: { mind: 'Lass Spalten weg, die nur ein Etikett sind, etwa eine Zeilennummer. Gruppen, die du hier siehst, sind eine Idee, kein Beweis. Färbe auch nach Reise oder nach Labor, bevor du an eine Erklärung glaubst.' }
    }
  }
});
