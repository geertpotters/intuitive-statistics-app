'use strict';
merge(LANG.de.exp, {
  '1.1': {
    title: 'Ein Fluss, viele Stichproben',
    lead: 'Du willst wissen, wie lange eine Revierfahrt im Mittel dauert, von der Lotsenstation bis zum Liegeplatz. Du kannst nicht bei jedem Schiff die Zeit nehmen, also notierst du ein paar. (Der Fluss im Kurs hat 20 000 Revierfahrten. Dieser hat 300, damit du jede sehen kannst. Größere Schiffe brauchen hier länger, ein großes Schiff in der Zeichnung ist also eine langsame Revierfahrt.)',
    params: { n: 'Revierfahrten pro Stichprobe' },
    acts: { again: 'Neue Stichprobe ziehen' },
    reads: { pop: 'Mittelwert aller Revierfahrten', cur: 'Mittelwert dieser Stichprobe', off: 'Diese Stichprobe liegt daneben um', range: 'Stichproben bisher, niedrigste bis höchste' },
    lab: { x: 'Mittlere Dauer (min)', lake: 'alle Revierfahrten', catch: 'diese Stichprobe', earlier: 'frühere Stichproben', fish: 'Revierfahrt von {v} min' },
    q: 'Du ziehst zwei Stichproben mit je 30 Revierfahrten. Werden die beiden Mittelwerte gleich sein?',
    o: ['Ja, es ist derselbe Fluss', 'Fast nie', 'Nur wenn die Stichproben zufällig sind'],
    why: 'Der Verkehr bleibt derselbe, aber in jeder Stichprobe stecken andere Schiffe. Zufälliges Ziehen verhindert das nicht: Es macht die Unterschiede erst vorhersagbar.',
    tries: ['Zieh zehn Stichproben mit 3 Revierfahrten. Stell den Umfang dann auf 60 und zieh noch zehn. Was geschieht mit der Streuung der Striche?', 'Such eine Stichprobe von 5 Revierfahrten, die um mehr als 40 Minuten danebenliegt. Hättest du das gewusst, ohne den ganzen Fluss zu sehen?'],
    find: 'Der Mittelwert aller Revierfahrten ist ein Parameter: eine feste Zahl, die du nie zu sehen bekommst. Der Mittelwert einer Stichprobe ist eine Statistik: Du kennst ihn, aber eine andere Stichprobe gibt eine andere Zahl. Diese Schwankung zwischen Stichproben ist kein Fehler von dir. Sie ist jedes Mal da, wenn du mit einer Stichprobe arbeitest, ob sie nun Revierfahrten, Mittagsberichte oder Ölproben enthält, und größere Stichproben machen sie kleiner.'
  },
  '1.2': {
    title: 'Tausend Notizbücher',
    lead: 'In Wirklichkeit machst du deine Studie einmal. Hier kannst du sie tausendmal machen, den Mittelwert jeder Stichprobe aufschreiben und dir die Sammlung der Mittelwerte ansehen.',
    params: { shape: 'Form des Verkehrs', sd: 'Streuung der Revierfahrten, σ (min)', n: 'Revierfahrten pro Stichprobe, n' },
    acts: { one: '1 Stichprobe', hundred: '100 Stichproben', thousand: '1000 Stichproben' },
    reads: { trips: 'Stichproben bisher', sdl: 'Streuung der Revierfahrten (SD)' },
    lab: { x: 'Dauer (min)', top: 'Alle Revierfahrten, mit deiner letzten Stichprobe', bottom: 'Der Mittelwert jeder Stichprobe', bar: '{k} Stichproben mit einem Mittelwert von {a} bis {b} min' },
    q: 'Die Mittelwerte sollen halb so stark streuen. Wie viel mehr Revierfahrten brauchst du pro Stichprobe?',
    o: ['Doppelt so viele', 'Viermal so viele', 'Das hängt von der Form des Verkehrs ab'],
    why: 'Der Stichprobenumfang steht unter einer Wurzel. Die Streuung zu halbieren kostet viermal so viele Revierfahrten, wie der Verkehr auch aussieht.',
    tries: ['Zieh 1000 Stichproben mit n = 10, dann mit n = 30 und mit n = 100. Wie viel genauer macht dich der zehnfache Aufwand?', 'Senk die Streuung der Revierfahrten von 60 auf 30 Minuten, wie auf einem Fluss ohne Schleusen. Bevor du hinsiehst: Wird die untere Grafik breiter oder schmaler?', 'Welcher Stichprobenumfang gibt einen Standardfehler von etwa 6 Minuten?', 'Wähl den Verkehr mit zwei Gipfeln (manche Schiffe laufen direkt ein, andere warten auf die Tide) und n = 1. Erhöh n dann auf 2, 5 und 30. Wann verschwinden die beiden Gipfel aus der unteren Grafik?'],
    find: 'Zwei verschiedene Fragen, zwei verschiedene Zahlen. Die Standardabweichung sagt, wie stark sich die Revierfahrten voneinander unterscheiden, und sie schrumpft nicht, wenn du mehr davon notierst. Wer ein einzelnes Schiff empfangen muss, braucht diese Zahl. Der Standardfehler sagt, wie stark dein Mittelwert von Stichprobe zu Stichprobe schwanken würde, und er ist σ/√n. All diese Sammlungen von Mittelwerten liegen um den wahren Mittelwert: Eine faire Stichprobe ist unverzerrt, auch wenn sie danebenliegt. Simulation und Formel stimmen überein, und deshalb darfst du der Formel trauen, wenn du dir nur eine Studie leisten kannst. Die Mittelwerte bilden außerdem eine Glocke, auch wenn der Verkehr das nicht tut.'
  },
  '1.3': {
    title: 'Mehr Schiffe flicken das Netz nicht',
    lead: 'In der einen Stichprobe hat jede Revierfahrt dieselbe Chance. Die andere stammt von den Schiffen, die du im AIS siehst, also sind große Schiffe häufiger dabei als kleine, und auf diesem Fluss brauchen große Schiffe länger. Beide Stichproben wachsen weiter.',
    params: { k: 'Wie stark die zweite Stichprobe große Schiffe bevorzugt', n: 'Bisher notierte Revierfahrten' },
    acts: { again: 'Zwei neue Stichproben beginnen' },
    reads: { fair: 'Faire Stichprobe', sel: 'Selektive Stichprobe', bias: 'Verzerrung der selektiven Stichprobe' },
    lab: { x: 'Notierte Revierfahrten (logarithmische Skala)', y: 'Geschätzte mittlere Dauer (min)', fair: 'faire Stichprobe', sel: 'selektiv' },
    q: 'Die selektive Stichprobe hat 50 Revierfahrten und ihr Mittelwert ist zu hoch. Was geschieht nach 5000 Revierfahrten?',
    why: 'Mehr Revierfahrten machen die Schätzung stabil. Sie machen sie nicht richtig, denn jede weitere Revierfahrt geht durch denselben Filter.',
    tries: ['Stell die Bevorzugung auf 0. Beide Stichproben sollten nun dieselbe Geschichte erzählen.', 'Stell sie auf 0,3 und vergleich die Stichproben bei 10 Revierfahrten, dann bei 5000. Bei welchem Umfang könntest du die Verzerrung noch für Zufall halten?'],
    find: 'Mehr Daten verringern das Rauschen und lassen die Verzerrung unberührt. Die selektive Stichprobe wird sogar gefährlicher, wenn sie wächst: Die Schätzung sieht immer sicherer aus, rund um den falschen Wert. AIS ist so ein Filter, denn viele kleine Fahrzeuge müssen es nicht an Bord haben. Eine Unfalldatenbank ist ein weiterer: Eine Studie über die Jahre 2005 bis 2009 schätzte, dass etwa die Hälfte aller Schiffsunfälle nie gemeldet worden war. Eine Flagge mit vielen Unfällen in der Datenbank hat vielleicht gefährliche Schiffe oder ehrliche Kapitäne. Das Heilmittel ist eine bessere Stichprobe und keine größere.'
  },
  '1.4': {
    title: 'Zwei Arten, die Position zu verfehlen',
    lead: 'Dein Schiff liegt an der Pier, auf einer Position, die exakt bekannt ist. Das Positionierungssystem gibt eine Ortung nach der anderen. Die Mitte der Scheibe ist die wahre Position, jeder Punkt ist eine Ortung, und jeder Ring steht für 10 Meter.',
    params: { bias: 'Systematischer Fehler (Ringe), nach Osten und nach Norden', sd: 'Zufälliger Fehler (Ringe)', n: 'Anzahl der Ortungen' },
    acts: { again: 'Neue Ortungen nehmen' },
    reads: { verdict: 'Dieses System ist', off: 'Mittelwert, Abstand zur Wahrheit (Ringe)', spread: 'Streuung der Ortungen (Ringe)' },
    lab: { shot: 'eine Ortung' },
    q: 'Ein System ist präzise, aber nicht richtig. Welches Mittel hilft?',
    o: ['Mehr Ortungen nehmen', 'Mit einer anderen Methode vergleichen', 'Beides hilft gleich gut'],
    why: 'Wiederholung mittelt den zufälligen Fehler heraus. Ein systematischer Fehler ist jedes Mal derselbe, also übersteht er beliebig viele Wiederholungen. Du findest ihn nur, wenn du mit etwas anderem vergleichst, etwa einer Peilung.',
    tries: ['Stelle alle vier Kombinationen her: präzise oder nicht, richtig oder nicht.', 'Nimm eine große Streuung ohne Verzerrung und geh von 5 auf 200 Ortungen. Was macht der Mittelwert?', 'Füg nun eine Verzerrung von 1,8 Ringen hinzu und mach dasselbe.'],
    find: 'Bei der Präzision geht es um die Streuung der Ortungen, bei der Richtigkeit um den Abstand zwischen ihrem Mittelwert und der wahren Position. Beide sind voneinander unabhängig. Mehr Ortungen bringen den Mittelwert eines unpräzisen Systems näher an die Wahrheit, aber eine Verzerrung korrigieren sie nie. Wenn du eine WGS84-Position ohne Korrektur in eine Papierkarte mit anderem Kartendatum einträgst, kannst du mehr als 150 Meter danebenliegen, obwohl alle deine Ortungen übereinstimmen. Dasselbe gilt für ein Manometer, das niemand kalibriert hat. Ein kleiner Standardfehler sagt also nur etwas über die Präzision. (Hier nennen wir ein System präzise, wenn die Streuung höchstens einen Ring beträgt, und richtig, wenn die Verzerrung es höchstens einen Ring von der Mitte entfernt. In deiner eigenen Arbeit legst du diese Grenze fest.)'
  }
});
