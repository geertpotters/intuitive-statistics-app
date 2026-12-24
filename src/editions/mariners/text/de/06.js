'use strict';
merge(LANG.de.exp, {
  '6.1': {
    lead: 'Ein einzelner Kran bearbeitet ein kleines Feederschiff. Je länger es am Liegeplatz liegt, desto mehr Container werden umgeschlagen. Greif die zwei blauen Griffe und lege die Gerade so gut wie möglich durch die Punkte. Frag dann den Computer. (Die Zahlen sind erfunden.)',
    params: { n: 'Anzahl der Anläufe' },
    acts: { far: 'Einen seltsamen Anlauf hinzufügen oder entfernen', again: 'Andere Anläufe nehmen' },
    reads: { line: 'Deine Gerade: Container =' },
    lab: { x: 'Zeit am Liegeplatz (h)', y: 'Umgeschlagene Container', len: 'Stunden', pt: '{x} h, {y} Container', left: 'Linker Griff, bei {v} Containern', right: 'Rechter Griff, bei {v} Containern' },
    q: 'Ein Schiff lag 39,5 Stunden mit einem defekten Kran am Liegeplatz, und nur 40 Container wurden umgeschlagen. Was macht die beste Gerade?',
    o: ['Sie ignoriert diesen Anlauf', 'Sie neigt sich zu diesem Anlauf hin', 'Sie rückt nach oben'],
    why: 'Das Residuum dieses Anlaufs ist groß und zählt im Quadrat. Die Gerade kann die Summe stark verkleinern, indem sie ihm nachgibt.',
    tries: ['Wie nah kommst du nach Augenmaß ans Minimum?', 'Zeige die beste Gerade und bewege dann einen Griff ein wenig. Findest du eine Gerade mit einer kleineren Summe?', 'Füge den seltsamen Anlauf hinzu und zeige die beste Gerade noch einmal. Was passiert mit der Steigung? Und mit 20 Anläufen statt 8?']
  },
  '6.2': {
    params: { b1: 'Wahre Steigung (Container pro Stunde)', sd: 'Rauschen um die Gerade (Container)', n: 'Anzahl der Anläufe' },
    acts: { again: 'Andere Anläufe nehmen' },
    lab: { x: 'Zeit am Liegeplatz (h)', y: 'Umgeschlagene Container', pt: '{x} h, {y} Container', say: { slope: 'Die Steigung: Jede zusätzliche Stunde am Liegeplatz geht im Mittel mit {b} Containern mehr einher. Das ist der Effekt, mit Einheit.', int: 'Der Achsenabschnitt: Die Gerade sagt {a} Container für ein Schiff voraus, das 0 Stunden bleibt. Kein Schiff tut das. Eine negative Zahl steht hier für die Zeit, die mit Festmachen, Laschen und Papieren vergeht, bevor sich der erste Container bewegt.', se: 'Der Standardfehler der Steigung ist {se}. Mit anderen Anläufen wäre die Steigung etwas anders, irgendwo zwischen {lo} und {hi} (95%-Intervall).', s: 'Der typische Abstand zwischen einem Anlauf und der Geraden: {s} Container. Das Band zeigt einen Residualstandardfehler auf jeder Seite.', r2: 'R² ist {r}: der Anteil der Variation der Containerzahl, der verschwindet, wenn du den Mittelwert (gestrichelt) durch die Gerade ersetzt.' } },
    why: 'Die Steigung gehört zum Kran, das Rauschen zur Streuung um die Gerade. Mehr Rauschen macht den Standardfehler größer, nicht die Steigung selbst.',
    tries: ['Tippe jede Zahl der Tabelle einmal an. Welche würdest du in deinen Bericht an das Büro schreiben?', 'Erhöhe das Rauschen von 40 auf 150. Welche Zahlen ändern sich, und welche bleiben etwa gleich?', 'Setze die wahre Steigung auf 0 und nimm ein paarmal andere Anläufe. Wie groß wird die Steigung durch Zufall?', 'Geh von 20 auf 250 Anläufe. Was passiert mit dem Standardfehler, und was mit R²?'],
    find: 'Von all diesen Zahlen zählt die Steigung mit ihrem Intervall am meisten: Sie sagt, wie stark sich y mit x ändert, in echten Einheiten. Der Standardfehler sagt dir, wie genau du sie kennst, und t und p sagen, ob du sie von null unterscheiden kannst. R² sagt, wie eng die Punkte der Geraden folgen, hängt also vom Rauschen ab und kaum von der Anzahl der Anläufe. Der Achsenabschnitt bedeutet nur dann etwas, wenn x = 0 möglich ist, wie im nächsten Experiment.'
  },
  '6.3': {
    tab: 'Kalibrierung',
    title: 'Über dem kalibrierten Füllstand: Stille',
    lead: 'Ein Füllstandssensor in einem Tank übersetzt die Höhe der Flüssigkeit in einen Strom, ab 4 mA. Du hast den Tank auf sieben bekannte Füllstände gefüllt, jeden zweimal, und liest jetzt einen unbekannten Füllstand an der Geraden ab. Der farbige Teil ist der Bereich deiner Kalibrierung. (Ein erfundener Sensor.)',
    params: { c: 'Wahrer Füllstand im Tank (m)', world: 'Was der Sensor über 12 m macht', sd: 'Messfehler (mA)' },
    opts: { world: { flat: 'Er geht in Sättigung' } },
    reads: { a: 'Strom beim unbekannten Füllstand', true: 'Wahrer Füllstand', in: 'Gegenüber der Kalibrierung' },
    lab: { x: 'Füllstand (m)', y: 'Strom (mA)', std: 'Kalibrierung bei {c} m: {a} mA', kstd: 'Kalibrierung', kest: 'dein unbekannter Füllstand', ktrue: 'der Füllstand in Wirklichkeit', kcurve: 'was der Sensor wirklich tut' },
    q: 'Der Sensor liefert mehr Strom als bei deinem höchsten kalibrierten Füllstand. Was tust du?',
    o: ['Die Gerade verlängern und den Füllstand ablesen', 'Den Füllstand anders messen, zum Beispiel mit einer Peilung', 'Den höchsten kalibrierten Füllstand angeben'],
    why: 'Deine Kalibrierung sagt nichts über diesen Bereich. Eine zweite Methode hängt nicht von der Geraden ab.',
    tries: ['Lies ein paar Füllstände unter 12 m ab. Wie weit liegst du neben der Wahrheit?', 'Nimm jetzt einen Füllstand von 25 m, für beide Sensortypen. Sagen dir die Daten, welchen von beiden du hast?', 'Was ist hier der Achsenabschnitt? Ist diese Zahl bedeutungslos, wie bei den Containern?'],
    find: 'Innerhalb des Kalibrierbereichs macht die Gerade aus einem Strom mühelos einen Füllstand. Darüber liefern dir zwei verschiedene Welten dieselbe Kalibrierung und völlig verschiedene Antworten, und nichts in deinen Daten sagt dir, in welcher du lebst. Miss also auf andere Weise, oder erweitere die Kalibrierung. Der Achsenabschnitt bedeutet hier durchaus etwas: 4 mA ist das Signal eines leeren Tanks. Und weil ein gesunder Sensor nie 0 mA liefert, verrät sich ein gebrochenes Kabel sofort.'
  },
  '6.5': {
    tab: 'Größe und Leistung',
    title: 'Vom Beiboot zum Massengutfrachter auf einer Geraden',
    lead: 'Die Leistung, die 60 simulierte Schiffe für dieselbe Geschwindigkeit von 12 Knoten brauchen, von 10 bis 100 000 Tonnen Verdrängung. Auf der Rohskala drängen sie sich fast alle in einer Ecke.',
    acts: { again: 'Andere Schiffe messen' },
    reads: { dbl: 'Doppelte Verdrängung: Leistung', neg: 'Vorhergesagte Leistung für ein Schiff von 0 t' },
    lab: { x: 'Verdrängung (t)', xl: 'Verdrängung (t, logarithmische Skala)', y: 'Leistung bei 12 Knoten (kW)', yl: 'Leistung bei 12 Knoten (kW, logarithmische Skala)', pt: '{m} t: {r} kW', neg: 'unter null für manche Schiffe' },
    q: 'Ein Schiff wird doppelt so schwer und behält seine Geschwindigkeit. Was passiert bei einem Exponenten von 0,65 mit der Leistung, die es braucht?',
    o: ['Es verdoppelt sich', 'Sie steigt um etwa 57%', 'Sie steigt um 65%'],
    why: 'Zwei hoch 0,65 ist etwa 1,57. Große Schiffe brauchen mehr Leistung, aber weniger pro Tonne.',
    tries: ['Sieh dir die Residuen auf der Rohskala an. Welche zwei Probleme aus dem vorigen Experiment erkennst du wieder?', 'Wechsle zu Log-log-Achsen. Was passiert mit der Kurve und was mit dem Kegel?', 'Setze den wahren Exponenten auf 1. Gäbe es dann noch einen Grund, große Schiffe zu bauen?'],
    find: 'Auf der Rohskala ist eine Gerade das falsche Modell: Die Beziehung krümmt sich, und die Streuung wächst mit der Größe des Schiffs. Nach dem Logarithmieren beider Achsen verschwinden beide Probleme auf einmal. Die Steigung der neuen Geraden ist der Exponent. Schiffbauer verwenden für diese Beziehung seit Langem einen Exponenten von zwei Dritteln, in der Admiralitätsformel, weil die benetzte Fläche eines Rumpfs langsamer wächst als sein Volumen. Ein Exponent unter 1 bedeutet, dass eine Tonne auf einem großen Schiff billiger reist als auf einem kleinen. Das Propellergesetz, mit einem Exponenten von etwa 3 für die Geschwindigkeit, wird auf dieselbe Weise gefunden.'
  },
  '6.6': {
    title: 'Das Schiff festhalten',
    lead: 'Wellen kosten Leistung, Größe auch. Leider sind in deinen Daten die großen Schiffe auch durch die höheren Wellen gefahren. Wie groß ist der Effekt der Wellen selbst?',
    params: { r: 'Korrelation zwischen Wellen und Verdrängung', b: 'Wahrer Effekt der Wellen', z: 'Wahrer Effekt der Verdrängung', inc: 'Verdrängung im Modell', n: 'Anzahl der Reisen' },
    acts: { again: 'Andere Reisen nehmen' },
    reads: { true: 'Wahrer Effekt der Wellen', one: 'Schätzung ohne Verdrängung', two: 'Schätzung mit Verdrängung', size: 'Geschätzter Effekt der Verdrängung' },
    lab: { x: 'Wellenhöhe (standardisiert)', y: 'Leistung (× 100 kW)', yadj: 'Leistung, bei einer Verdrängung von 50 000 t festgehalten', bx: 'Geschätzter Effekt der Wellen', without: 'ohne Verdrängung', with: 'mit Verdrängung', small: 'kleine Schiffe', large: 'große Schiffe' },
    q: 'Große Schiffe trafen auf höhere Wellen und brauchen auch mehr Leistung. Du lässt die Verdrängung aus dem Modell. Was passiert mit dem Effekt der Wellen?',
    why: 'Ein Teil dessen, was die Verdrängung bewirkt, wird den Wellen zugeschrieben, weil die beiden Hand in Hand gehen.',
    tries: ['Schau auf die Farben im linken Diagramm und nimm dann die Verdrängung ins Modell auf. Was siehst du passieren?', 'Setze den wahren Effekt der Wellen auf 0. Was hättest du ohne die Verdrängung berichtet?', 'Stelle die Korrelation auf 0. Ist das einfache Modell jetzt falsch? Vergleiche die beiden Intervalle.', 'Erhöhe die Korrelation auf 0,9. Welchen Preis zahlt das Intervall des besseren Modells?'],
    find: 'In einem Modell mit mehreren Prädiktoren ist ein Koeffizient der Effekt des einen, während die anderen gleich bleiben. Das korrigiert einen Störfaktor (Modul 3), sofern du ihn gemessen und ins Modell aufgenommen hast. Selbst ohne jede Korrelation lohnt es sich, die Verdrängung aufzunehmen: Sie erklärt einen Teil des Rauschens, und das Intervall wird schmaler. Sind die Prädiktoren stark korreliert, können die Daten sie kaum auseinanderhalten, und die Intervalle werden breiter. Nur ein Experiment, in dem der Zufall entscheidet, wer was bekommt, schützt dich vor Störfaktoren, an die du nicht gedacht hast, und niemand kann Wellen per Los verteilen.'
  },
  '6.7': {
    title: 'Vom Fischerboot zum Supertanker in einer Zeile Code',
    lead: 'Du passt ein Modell an Schiffe von höchstens 1 000 Tonnen an. Dann fragst du R, wie viel Leistung ein Supertanker von 400 000 Tonnen für 12 Knoten braucht. R zögert keinen Augenblick. (Beide Achsen sind logarithmisch, also erscheint eine Gerade auf der Rohskala als Kurve. Die Zahlen sind erfunden.)',
    params: { top: 'Größtes Schiff in deinen Daten (t)', at: 'Verdrängung, für die du vorhersagst (t)', world: 'Das wahre Gesetz, über 1 000 t' },
    acts: { again: 'Andere Schiffe messen' },
    reads: { in: 'Diese Verdrängung ist' },
    lab: { x: 'Verdrängung (logarithmische Skala)', y: 'Leistung bei 12 Knoten (kW, logarithmische Skala)', outside: '{k}-mal dein größtes Schiff' },
    q: 'Dein Modell hat ein R² von 0,95. Was sagt dir das über seine Vorhersage für einen Supertanker?',
    why: 'R² beschreibt die Anpassung innerhalb deiner Daten. Kein Schiff in deinen Daten kommt einem Supertanker nahe.',
    tries: ['Sage für 500 t voraus, dann für 1 000 t und so weiter. Wo geht die Gerade in die Irre?', 'Nimm das beste Modell, die Gerade auf logarithmischer Skala. Was, wenn sich das wahre Gesetz über 1 000 t krümmt? Hätten deine Daten dich warnen können?', 'Passe dein Modell an Schiffe von höchstens 50 t an. Wie gut ist es bei 500 t?']
  }
});
