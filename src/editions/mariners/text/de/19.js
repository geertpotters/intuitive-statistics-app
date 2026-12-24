'use strict';
merge(LANG.de.exp, {
  '19.1': {
    tab: 'Der Feueralarm',
    title: 'Ein guter Melder, ein Alarm und wahrscheinlich Dampf',
    lead: 'Ein Rauchmelder im Maschinenraum reagiert auf 90% der echten Brände. Er bleibt zu Recht still in 95% der Fälle, in denen etwas Harmloses an ihm vorbeizieht, etwa Dampf oder Staub. Der Alarm geht los. Wie sicher bist du, dass es brennt? Rechne nicht, sondern zähle. (Erfundene Zahlen.)',
    params: { prev: 'Fälle, die ein echter Brand sind (%)', sens: 'Echte Brände, die den Alarm auslösen (%)', spec: 'Harmlose Fälle, bei denen er still bleibt (%)' },
    acts: { next: 'Einen zweiten Melder die Alarme prüfen lassen', first: 'Zurück zum ersten Melder' },
    reads: { prior: 'Echter Brand, vor diesem Melder', pos: 'Alarme bei 1 000 Fällen', post: 'Echter Brand, wenn der Alarm losgeht', npv: 'Harmlos, wenn er still bleibt', fa: 'Falsche unter den Alarmen' },
    lab: { pic: '1 000 Fälle', flock: '1 000 Fälle, in denen etwas am Melder vorbeizieht. Davon sind {q} ein echter Brand.', again: 'Melder {t}: 1 000 Fälle, in denen jeder Melder bisher Alarm gab. Davon sind {q} ein echter Brand.', tp: 'Brand, Alarm: {n}', fn: 'Brand, aber still: {n}', fp: 'harmlos, aber Alarm: {n}', tn: 'harmlos, still: {n}' },
    q: 'Von allen Fällen sind 2% ein echter Brand. Der Alarm geht los. Wie wahrscheinlich ist es, dass es brennt?',
    why: 'Von 1 000 Fällen sind 18 ein Brand mit Alarm und 49 harmlos mit Alarm. Also 18 von 67.',
    tries: ['Zähle die farbigen Quadrate: Wie viele sind orange, und wie viele blau?', 'Lass einen zweiten Melder die Alarme prüfen. Wie sicher bist du, wenn beide losgehen?', 'Und wenn 20% der Fälle ein echter Brand sind, wie bei Heißarbeiten ohne Brandwache? Und 0,1%?', 'Du darfst eine Sache verbessern: weniger Brände verpassen oder weniger Fehlalarme geben. Was macht den Alarm glaubwürdiger, wenn Brände selten sind?'],
    find: 'Der Melder ist gut, aber Brände sind selten. Es gibt also viel mehr harmlose Fälle, die einen Fehlalarm geben können, als Brände, die einen echten geben können. „Wie wahrscheinlich ist ein Alarm, wenn es brennt?“ (90%) und „Wie wahrscheinlich ist ein Brand, wenn es Alarm gibt?“ (27%) sind verschiedene Fragen. Um von der einen zur anderen zu kommen, brauchst du den Prior: was du vor dem Alarm wusstest. Geht auch ein zweiter Melder los, ist das Ergebnis 87%, sofern die beiden ihre Fehler unabhängig machen: Der Posterior von heute ist der Prior von morgen. Nichts davon ist ein Grund, sitzen zu bleiben. Der Alarm hat einen Brand mehr als dreizehnmal so wahrscheinlich gemacht wie vorher, und was du tust, hängt auch davon ab, was auf dem Spiel steht. Du gehst also nachsehen, jedes Mal.'
  },
  '19.2': {
    title: 'Zwei Menschen, derselbe Generator',
    lead: 'Du steigst auf ein Schiff mit einem alten Notgenerator ein. Bei zehn Kaltstarts springt er sechsmal beim ersten Versuch an. Der Ingenieur, den du ablöst, sagt, es seien meist etwa 80%. Ein Skeptiker glaubt vorher gar nichts. Was sollte jeder von beiden jetzt denken?',
    params: { c: 'Erfolgsquote, die du vorher erwartest', w: 'Wie sicher bist du? So viele frühere Starts wert' },
    acts: { ten: '10 weitere Starts versuchen', hundred: '100 weitere Starts versuchen', again: 'Einen anderen Generator nehmen' },
    reads: { data: 'Erfolgreiche Starts bisher' },
    lab: { x: 'Erfolgsquote' },
    q: 'Nach 10 Starts sind sich die beiden uneinig. Was passiert nach ein paar Hundert?',
    tries: ['Versuche ein paarmal 10 weitere Starts und dann noch 100. Wann treffen sich die zwei Kurven?', 'Lass den Prior 200 Starts wert sein. Wie viele Daten braucht es jetzt, um deine Meinung zu ändern?', 'Sei dir bei etwas Falschem sehr sicher: Erwarte 0,1. Was sagt deine Kurve nach 10 Starts, und nach 300?', 'Verschiebe die Grenze. „Die Wahrscheinlichkeit, dass die Rate über 50% liegt“: Durfte eine frühere Methode das sagen?'],
    find: 'Der Prior und die Daten zählen jeweils nach der Information, die sie tragen. Nach zehn Starts führt noch der Prior, der zwanzig Starts wert ist. Nach hundert haben die Daten die Oberhand, und die zwei Kurven fallen fast zusammen. Das Ergebnis ist nicht eine Zahl, sondern eine ganze Verteilung, und du kannst sie fragen, was du willst: Der Skeptiker kommt auf eine Wahrscheinlichkeit von etwa 73%, dass der Generator öfter anspringt als versagt. (Für einen Notgenerator ist das überhaupt kein Trost. Die Statistik sagt dir, wie wahrscheinlich es ist, nicht, ob es annehmbar ist.) Nur wer sich vorher völlig sicher ist, lässt sich durch keine Daten erreichen.'
  },
  '19.3': {
    tab: 'Mehr als 2 Tonnen?',
    title: 'Die Frage, die ein Reeder stellt',
    lead: 'Noch einmal die Rumpfbeschichtung aus Modul 4, jetzt mit zwanzig Mittagsberichten für jede Beschichtung. Der Reeder fragt nicht nach einem p-Wert, sondern nach der Wahrscheinlichkeit, dass die Beschichtung mehr als 2 t pro Tag spart, denn so viel braucht es, um die Kosten hereinzuholen.',
    params: { s0: 'Breite des Priors (SD, t pro Tag)', m0: 'Mitte des Priors (t pro Tag)', n: 'Mittagsberichte pro Beschichtung', th: 'Ersparnis, die du brauchst (t pro Tag)' },
    acts: { again: 'Den Versuch wiederholen' },
    reads: { any: 'Wahrscheinlichkeit irgendeiner Ersparnis', th: 'Wahrscheinlichkeit der Ersparnis, die du brauchst' },
    lab: { x: 'Ersparnis mit der neuen Beschichtung (t pro Tag)' },
    tries: ['Setze die Breite des Priors auf 1 t: ein Skeptiker, der nicht an große Effekte glaubt. Was passiert mit der Schätzung?', 'Setze sie auf 50 t. Ändert sich etwas gegenüber 5 t?', 'Verschiebe die Ersparnis, die du brauchst, von 0 auf 4 t und verfolge die Wahrscheinlichkeit.', 'Nimm 4 Mittagsberichte pro Beschichtung und dann 100. Wann spielt der Prior eine Rolle?'],
    find: 'Der milde Prior und der sehr breite geben fast dieselbe Antwort wie ein gewöhnlicher t-Test: etwa 1,1 bis 4,3 t pro Tag. Aber jetzt darfst du sagen, dass die wahre Ersparnis mit einer Wahrscheinlichkeit von 95% darin liegt, bei diesem Modell und diesem Prior, und dass eine Ersparnis von mehr als 2 t eine Wahrscheinlichkeit von etwa 81% hat. Der Skeptiker mit einem Prior von 1 t landet bei 1,6 t. „Es wirkt“ ist also ein robuster Schluss, und „es spart mehr als 2 t“ nicht. Wiederhole die Analyse immer mit einem anderen vernünftigen Prior. Ändert sich der Schluss, sind die Daten nicht stark genug, um die Sache zu entscheiden.'
  },
  '19.4': {
    title: 'Der Prior, der den Versuch machte',
    lead: 'Ein Hersteller glaubt fest an seinen Brennstoffzusatz, also beginnt er mit einem schmalen Prior um 3 t pro Tag. Das Geld ist knapp: vier Schiffe pro Gruppe. In Wirklichkeit tut das Produkt nichts. Lass tausend solche Hersteller den Versuch machen.',
    params: { m0: 'Was sie vorher glauben (t pro Tag)', s0: 'Wie fest: Breite des Priors (SD, t)', n: 'Schiffe pro Gruppe', d: 'Wahre Ersparnis (t pro Tag)' },
    acts: { again: 'Noch einmal 1 000 Hersteller' },
    reads: { yes: 'Hersteller, die sich zu mindestens 95% sicher sind, dass es wirkt', d: 'Wahre Ersparnis' },
    lab: { x: 'Ersparnis (t pro Tag)', x2: 'Schätzung (t pro Tag)', one: 'Der erste Hersteller', all: 'Alle 1 000 Hersteller' },
    q: 'Das Produkt tut nichts. Wie viele der tausend begeisterten Hersteller sind am Ende zu mindestens 95% sicher, dass es wirkt?',
    why: 'Mit vier Schiffen pro Gruppe tragen die Daten nur 10% der Antwort bei. Der Rest ist der Prior, der mit sich selbst redet.',
    tries: ['Vergleiche den Prior mit dem Posterior des ersten Herstellers. Was hat er aus dem Versuch gelernt?', 'Gib ihnen mehr Schiffe. Wie viele braucht es, bis die Wahrheit eine Chance bekommt?', 'Verbreitere den Prior auf 2 oder 3 t, mit vier Schiffen. Wie viele Hersteller lassen sich jetzt täuschen?', 'Dreh es um: eine wahre Ersparnis von 3 t und ein Hersteller, der fest an 0 glaubt. Was schließt er?'],
    find: 'Jeder der begeisterten Hersteller ist sich eines Produkts sicher, das nichts tut, und kein Ergebnis hätte ihn umstimmen können. Das ist kein Versuch, sondern ein Glaube mit Verzierungen. Mit einem milden Prior lassen sich nur ein paar Prozent täuschen. Selbst mit 128 Schiffen pro Gruppe richtet der schmale Prior noch Schaden an. Die Abwehr besteht nicht darin, Priors zu vermeiden, sondern sie zu zeigen: Zeichne Prior und Posterior in eine Abbildung. Sehen sie gleich aus, hast du aus den Daten nichts gelernt.'
  },
  '19.5': {
    lead: 'Für die meisten Modelle kann niemand den Posterior hinschreiben. Ein Computer findet ihn, indem er wandert. Er schlägt einen zufälligen Schritt vor. Ist der neue Ort plausibler? Dann geht er hin. Weniger plausibel? Dann geht er manchmal hin. Hier sucht die Wanderung die Erfolgsquote des Notgenerators, nach 6 von 10 Starts.',
    lab: { x: 'Erfolgsquote' }
  }
});
