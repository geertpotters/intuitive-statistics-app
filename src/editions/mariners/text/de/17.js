'use strict';
merge(LANG.de.exp, {
  '17.1': {
    lead: 'Drei Sensoren im Maschinenraum, verfolgt über die sechs Stunden eines Manövers. Bevor ein Computer gruppieren kann, was ähnlich ist, muss jemand sagen, was „ähnlich“ bedeutet. Dieser Jemand bist du.',
    lab: { x: 'Stunde', y: 'Messwert' },
    q: 'B reagiert genau wie A, aber auf einem viel höheren Niveau. C hat etwa dasselbe Niveau wie A und reagiert umgekehrt. Welcher Sensor ist A am ähnlichsten?',
    why: 'Fragst du, welche Sensoren ungefähr denselben Wert anzeigen, zählt das Niveau. Fragst du, welche Sensoren gemeinsam reagieren, zählt die Form.',
    tries: ['Wechsle zwischen Niveau und Form. Welches Paar liegt jeweils am nächsten beieinander?', 'Bleib beim Niveau und senke B Schritt für Schritt. Ab wann zieht A den Sensor B dem Sensor C vor?', 'Vergleiche die Form und stelle die Reaktion von C auf 0,25: fast flach, aber im Gleichtakt mit A. Wie weit liegen sie jetzt auseinander?', 'Würdest du für Schiffe mit ähnlichem Tagesverbrauch das Niveau oder die Form nehmen? Und für Sensoren, die auf denselben Schaden reagieren?'],
    find: 'Der Abstand in gerader Linie vergleicht Niveaus, also paart er A mit C. Der Korrelationsabstand schaut nur auf das Steigen und Fallen, also setzt er A und B auf Abstand 0 und C ans andere Ende, auf 2. Keiner ist richtig oder falsch. Der Fehler ist, die Software wählen zu lassen, denn sie nimmt immer die gerade Linie und sagt es nie. Beachte, dass die Korrelation auch die Größe der Reaktion ignoriert: Ein Sensor, der sich kaum bewegt, kann den Abstand 0 zu einem haben, der sich stark bewegt.'
  },
  '17.2': {
    opts: { data: { iris: 'Schiffe' } },
    q: 'Die 150 Schiffe aus Experiment 11.2 gehören zu drei Typen. Du bittest k-means um drei Gruppen, ohne die Namen zu zeigen. Werden die Gruppen die Typen sein?',
    o: ['Ja, genau', 'Ein Typ perfekt, die anderen zwei vermischt', 'Überhaupt nicht'],
    why: 'Die Containerschiffe liegen abseits. Zwischen den Massengutfrachtern und den Tankern gibt es keine Lücke, also schneidet k-means die Wolke in zwei kompakte Hälften.',
    tries: ['Spiel die Schiffe Schritt für Schritt ab. Wann hören die Zentren auf, sich zu bewegen?', 'Nimm die große Gruppe mit zwei kleinen und spiele zehnmal mit neuen Zentren. Landest du immer am selben Ort?', 'Schau auf die drei langen Bänder, wie Verkehr auf drei Spuren. Was macht k-means daraus, und warum?', 'Verlange fünf Gruppen, wo es drei gibt. Protestiert k-means?']
  },
  '17.3': {
    lead: 'Fünfzehn Ölproben, an einem Morgen vom Wasser und von den Kais eines Hafens genommen, jede auf sechs Markerverbindungen untersucht. Treibt ein einziger Ölunfall umher, oder sind es mehrere? Bau einen Baum: Verbinde die zwei, die sich am nächsten sind, dann die nächsten zwei, bis alles zusammenhängt. (Erfundene Zahlen.)',
    params: { sd: 'Rauschen innerhalb eines Öls (mg/kg)' },
    acts: { again: 'Andere Proben nehmen' },
    reads: { ok: 'Übereinstimmung mit den wahren Quellen (1 = perfekt)' },
    lab: { low: 'Nummer der Probe und ihre wahre Quelle' },
    q: 'Zwei Proben stehen unten im Baum nebeneinander. Sind sie ähnlich?',
    tries: ['Dreh die Äste ein paarmal um. Was ändert sich, und was bleibt gleich?', 'Schneide den Baum in 2, 3 und 5 Gruppen. Welchen Schnitt würdest du vor dem Hafenkapitän verteidigen?', 'Erhöhe das Rauschen auf 6 oder mehr. Bekommst du immer noch einen ordentlichen Baum? Zeigt er noch die Quellen?', 'Behalte dieses Rauschen und wähle die nächsten Mitglieder. Was passiert mit den Gruppengrößen?'],
    find: 'Bei wenig Rauschen trennen lange Äste drei Gruppen, und jede Methode findet die drei Öle. Nach diesen langen senkrechten Strecken solltest du suchen. Erhöhe das Rauschen, und du bekommst immer noch einen Baum mit Ästen und Gruppen, aber sie folgen nicht mehr den Quellen: Ein Baum sieht immer überzeugend aus. Die nächsten Mitglieder ergeben dann eine große Gruppe und ein paar Nachzügler, denn eine Brücke aus Punkten genügt, um zwei Gruppen zu verbinden. Hängt dein Schluss von der Methode ab, dann sag es und trau ihm nicht zu sehr. (In einem echten Fall ist der Vergleich Arbeit für ein forensisches Labor.)'
  },
  '17.4': {
    find: 'Liegen die Gruppen weit auseinander, finden beide Methoden die richtige Anzahl. In einer einzigen strukturlosen Wolke wählt die Silhouette trotzdem irgendeine Anzahl von Gruppen, und nur die Gap-Statistik sagt eins. Deshalb solltest du diese Frage zuerst stellen. Rück die Gruppen näher zusammen, und die Gap-Statistik wird vorsichtig: Sie sagt eins, bevor du es tätest. Keine von beiden kennt das Schiffsregister. Für die 150 Schiffe aus Experiment 11.2 sagt die Silhouette zwei, während das Register drei Typen zählt, aus Gründen, die diese vier Messungen nicht zeigen.'
  },
  '17.5': {
    opts: { data: { iris: 'Schiffe' } },
    lab: { real: { iris: '3 Typen' } },
    why: 'Zufallsgruppen kehren selten wieder, also ist Stabilität ein gutes Zeichen. Aber auch der Unterschied zwischen zwei Datenloggern kehrt jedes einzelne Mal wieder.',
    tries: ['Mach es 50-mal für die Schiffe mit 2 Gruppen und dann mit 3.', 'Verlange 5 Gruppen von Schiffen. Welcher Teil des Bildes ändert sich von einem Mal zum nächsten?', 'Nimm jetzt die Wolke ohne Gruppen. Wie stabil sind Gruppen, die es nicht gibt?', 'Nimm ein paarmal eine andere Wolke, mit 2 bis 6 Gruppen. Was ist die beste Übereinstimmung, die du aus nichts herausholen kannst?'],
    find: 'Zwei Gruppen von Schiffen kehren jedes Mal identisch wieder, und drei beinahe (über 0,9), obwohl die dritte Gruppe nicht den Typen im Register folgt. Mit mehr Gruppen sinkt die Übereinstimmung, weil die Schnitte mitten durch eine Wolke laufen. In einer Wolke ohne Gruppen ist die Übereinstimmung meist viel niedriger, aber nicht null, und ab und zu ziemlich hoch. Stabilität ist also notwendig und nicht hinreichend. Sie sagt dir, dass du in Daten, die auf dieselbe Weise erhoben wurden, dieselben Gruppen finden würdest. Ob sie etwas bedeuten, ist eine Frage für neue Daten.'
  },
  '17.6': {
    title: 'Der Schaden, den es nicht gab',
    lead: 'Zweihundert Motoren, fünfzig Sensorkanäle und nichts als Rauschen. Du teilst die Motoren per Clustering in zwei Gruppen und testest dann jeden Kanal auf einen Unterschied zwischen den Gruppen, mit einer ordentlichen Korrektur für multiples Testen. Wie viele Symptome des „neuen Schadens“ findest du?',
    params: { test: 'Welche Kanäle testest du?', d: 'Wahrer Unterschied zwischen zwei Arten von Motoren, in 10 der Kanäle (SD)' },
    opts: { test: { same: 'Die Kanäle, die die Gruppen gebildet haben', other: 'Andere Kanäle' } },
    acts: { again: 'Andere Motoren nehmen' },
    reads: { hit: 'Gefundene Symptome', true: 'Echte Symptome darunter', n: 'Getestete Kanäle' },
    lab: { gene: 'Kanal', best: 'Messwert von Kanal {j}' },
    q: 'In diesen Daten steckt überhaupt keine Struktur. Wie viele der 50 Kanäle unterscheiden sich nach der Korrektur signifikant zwischen den zwei Gruppen?',
    why: 'Die Gruppen wurden so gebildet, dass sie sich in genau diesen Kanälen möglichst stark unterscheiden. Natürlich unterscheiden sie sich.',
    tries: ['Nimm ein paarmal andere Motoren. Wie viele Symptome findest du jedes Mal, und wie klein ist das kleinste p?', 'Teste jetzt die Kanäle, die bei der Bildung der Gruppen keine Rolle spielten. Was bleibt übrig?', 'Mach zwei echte Arten von Motoren, mit einem wahren Unterschied von 1 SD. Überstehen sie den ehrlichen Test?', 'Und ein wahrer Unterschied von 0,5 SD? Was sagen dir beide Vorgehensweisen?'],
    find: 'Bei reinem Rauschen findest du etwa fünfzehn bis zwanzig „Symptome“, mit sehr kleinen p-Werten. Der t-Test fragt, wie überraschend der Unterschied wäre, wenn die Gruppen ohne Blick auf die Daten gebildet worden wären, aber sie wurden ja durch diesen Blick gebildet. Keine Korrektur für multiples Testen repariert das. Teste an Kanälen, die die Gruppen nicht gebildet haben, und der Schaden verschwindet, wie es sein soll. Ein echter Unterschied übersteht diesen Test, wenn er groß genug ist. Noch besser ist eine andere Art von Beleg: Öffne den Motor und schau nach.'
  }
});
