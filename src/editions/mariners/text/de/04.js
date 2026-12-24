'use strict';
merge(LANG.de.exp, {
  '4.1': {
    title: 'Hundert Notizbücher, fünf davon falsch',
    lead: 'Hundert Offiziere notieren jeweils ihre eigene Stichprobe von Revierfahrten aus Modul 1, und jeder berechnet ein Konfidenzintervall. Der wahre Mittelwert ist 390 Minuten. Wie viele Intervalle enthalten ihn?',
    params: { n: 'Revierfahrten pro Studie' },
    lab: { x: 'Mittlere Dauer (min)' },
    q: 'Du notierst pro Studie viermal so viele Revierfahrten. Was passiert mit dem Anteil der 95%-Intervalle, die danebenliegen?',
    tries: ['Geh von 30 auf 120 Revierfahrten. Was ändert sich, und was nicht?', 'Stelle das Niveau auf 50% und dann auf 99%. Womit bezahlst du mehr Konfidenz?', 'Wähle mit dem Finger ein Intervall und verdecke die Linie des wahren Mittelwerts. Könntest du sagen, ob es danebenliegt?']
  },
  '4.2': {
    lead: 'Ein Schiff bekommt eine neue Rumpfbeschichtung, und du vergleichst den Tagesverbrauch davor und danach. Das obere Diagramm zeigt, welche Unterschiede der Zufall allein liefern würde, wenn die Beschichtung nichts ändert. Verschiebe dann den Unterschied, den du beobachtet hast.',
    params: { d: 'Beobachtete Ersparnis (t pro Tag)', sd: 'Standardabweichung der Tage (t)', n: 'Mittagsberichte pro Beschichtung' },
    lab: { x: 'Alte Beschichtung minus neue Beschichtung (t pro Tag)' },
    tries: ['Verschiebe den Unterschied, bis p knapp unter 0,05 liegt. Was passiert im selben Moment mit dem Intervall?', 'Lass den Unterschied bei 2 t und ändere die Anzahl der Mittagsberichte. Wann wird derselbe Unterschied überraschend?', 'Finde einen großen Unterschied mit einem großen p-Wert. Wie erklärst du das?']
  },
  '4.3': {
    title: 'Hundert Kilo, hoch signifikant',
    lead: 'Zwei Beschichtungen unterscheiden sich im Mittel um hundert Kilo Brennstoff pro Tag, bei einem Verbrauch von 30 Tonnen. Niemand an Bord würde es je bemerken. Sammle jetzt immer mehr Mittagsberichte, von einer ganzen Flotte gleicher Schiffe.',
    params: { d: 'Wahrer Unterschied (t pro Tag)', n: 'Mittagsberichte pro Beschichtung' },
    acts: { again: 'Andere Mittagsberichte sammeln' },
    reads: { rel: 'Unterschied, als Anteil des Verbrauchs', over: 'Wahrscheinlichkeit, dass ein zufälliger Tag mit Beschichtung B der durstigere ist' },
    lab: { x: 'Brennstoffverbrauch (t pro Tag)', plants: 'Die Tage mit den zwei Beschichtungen', a: 'Beschichtung A', b: 'Beschichtung B', dx: 'Unterschied im mittleren Verbrauch (t pro Tag)' },
    q: 'Der wahre Unterschied ist hundert Kilo. Kann er hoch signifikant werden?',
    o: ['Nein, er ist zu klein', 'Ja, mit genug Mittagsberichten', 'Nur aus Versehen'],
    why: 'Mehr Mittagsberichte machen den Standardfehler kleiner, ohne Ende. Früher oder später ragt jeder Unterschied, der nicht genau null ist, aus dem Rauschen heraus.',
    tries: ['Lass den Unterschied bei 0,1 t und geh von 10 auf 100 000 Mittagsberichte. Achte auf p und auf die zwei Kurven oben. Was von beiden ändert sich?', 'Setze den Unterschied auf 0,02 t mit 100 000 Mittagsberichten. Ist das signifikant?', 'Jetzt umgekehrt: 2 t mit 10 Mittagsberichten pro Beschichtung. Wiederhole es ein paarmal. Ist ein großer Unterschied immer signifikant?'],
    find: 'Der p-Wert sagt, ob du einen Unterschied durch das Rauschen hindurch sehen kannst. Er sagt nicht, ob dieser Unterschied zählt. Mit einer sehr großen Stichprobe wird fast alles signifikant. Mit einer sehr kleinen kann ein großer Effekt verborgen bleiben. Berichte also, wie groß der Effekt ist, mit Einheit und Intervall, und lass den Brennstoffpreis (und den Preis der Dockung) entscheiden.'
  },
  '4.4': {
    params: { d: 'Wahre Ersparnis (t pro Tag)', sd: 'Standardabweichung der Tage (t)', n: 'Mittagsberichte pro Beschichtung' },
    reads: { need: 'Mittagsberichte pro Beschichtung für 80% Teststärke' },
    lab: { x: 'Beobachteter Unterschied (t pro Tag)' },
    q: 'Du willst eine halb so große Ersparnis finden. Wie viele Mittagsberichte brauchst du?',
    why: 'Das ist wieder die Quadratwurzel. Der Standardfehler muss halb so groß werden, und dafür braucht es viermal so viele Mittagsberichte.',
    tries: ['Senke α sicherheitshalber von 0,05 auf 0,001. Was passiert mit den übersehenen Effekten?', 'Wie viele Mittagsberichte pro Beschichtung braucht eine Ersparnis von 2 t, bei einer Standardabweichung von 3 t? Und eine von 1 t?', 'Setze die Anzahl der Mittagsberichte auf 5. Wenn das dein Versuch wäre, würdest du ihn beginnen?'],
    find: 'Man kann auf zwei Arten verlieren: einen Effekt behaupten, den es nicht gibt, oder einen übersehen, den es gibt. Bei gleich vielen Tagen erhöht ein kleineres Risiko das andere. Nur mehr Daten (oder weniger Rauschen) senken beide. Jeder Alarm auf der Brücke hat dasselbe Problem: Eine empfindliche Einstellung gibt Fehlalarme, eine nachsichtige verpasst das echte Ereignis. Die Teststärke ist die Wahrscheinlichkeit, einen Effekt einer bestimmten Größe zu finden, und du berechnest sie, bevor du anfängst. Für 2 t bei einer Standardabweichung von 3 t braucht es 37 Mittagsberichte pro Beschichtung, um 80% zu erreichen.'
  },
  '4.5': {
    lead: 'Die Ersparnis ist echt und jedes Mal gleich groß. Dreißig Schiffe machen denselben Versuch, jedes mit seinen eigenen Tagen. Hier sind ihre dreißig p-Werte.',
    params: { d: 'Wahre Ersparnis (t pro Tag)', n: 'Mittagsberichte pro Beschichtung' },
    acts: { again: 'Dreißig andere Versuche machen', many: '1000 Versuche machen' },
    reads: { sig: 'Versuche mit p unter 0,05', many: 'Von 1000 Versuchen signifikant' },
    lab: { x: 'Versuch', pt: 'Versuch {i}: p = {p}' },
    q: 'Dreißig Schiffe machen denselben Versuch mit einer echten Ersparnis von 2 t, mit 15 Mittagsberichten pro Beschichtung. Ähneln sich ihre p-Werte?',
    tries: ['Nimm 60 Mittagsberichte pro Beschichtung. Wird der Tanz ruhiger?', 'Nimm den Effekt ganz weg. Wie viele der 30 Versuche melden trotzdem etwas?', 'Stell dir vor, der Lieferant zeigt dir nur die blauen Versuche. Was würdest du glauben?'],
    find: 'Ein p-Wert ist keine feste Eigenschaft eines Effekts. Er ist eine Ziehung aus einer Verteilung. Mit 15 Mittagsberichten pro Beschichtung findet weniger als die Hälfte der Versuche diese echte Ersparnis, und die anderen melden „nichts“. Das heißt nicht, dass die Versuche einander widersprechen. Ein Versuch mit genug Teststärke beruhigt den Tanz, und einen Versuch zu wiederholen lehrt dich mehr, als einen einzelnen p-Wert von 0,049 anzustarren.'
  }
});
