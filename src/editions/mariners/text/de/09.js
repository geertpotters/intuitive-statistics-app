'use strict';
merge(LANG.de.exp, {
  '9.1': {
    tab: 'Lotsenversetzung',
    lead: 'Bei jeder Wellenhöhe von 0 bis 5 Metern fordert eine Anzahl von Schiffen einen Lotsen an. Du zählst, wie oft die Versetzung stattfindet. Verschiebe die zwei Regler, bis die Kurve durch die Daten läuft. Lass es dann den Computer versuchen. (Die Zahlen sind erfunden und gehören zu keiner Lotsenstation.)',
    params: { n: 'Anforderungen pro Wellenhöhe' },
    acts: { again: 'Die Zählung wiederholen' },
    reads: { ld: 'H50 deiner Kurve (m)', or: 'Odds Ratio pro Meter', ldb: 'H50 der besten Anpassung (m)' },
    lab: { x: 'Signifikante Wellenhöhe (m)', y: 'Anteil der Versetzungen', pt: 'Wellen von {d} m: {a} von {n} Versetzungen fanden statt', out: '{v}, außerhalb der beobachteten Wellenhöhen' },
    q: 'H50 ist die Wellenhöhe, bei der die Hälfte der Versetzungen stattfindet. Welche Größe liefert sie?',
    why: 'Bei H50 ist die Wahrscheinlichkeit ein Halb, also sind die Odds 1 und die Log-Odds 0. Aus β₀ + β₁ × Höhe = 0 folgt −β₀/β₁.',
    tries: ['Finde die Kurve mit der kleinsten Abweichung, die du schaffst, und zeige erst dann die beste Anpassung.', 'Setze β₀ auf 6 und β₁ auf −2, die Werte, mit denen diese Daten simuliert wurden. Erhöhe β₀ dann auf 8, für ein Versetzboot, das besser mit Wellen zurechtkommt. In welche Richtung verschiebt sich H50?', 'Verdopple β₀ und β₁. Was passiert mit H50, und was mit der Form?', 'Nimm 5 Anforderungen pro Wellenhöhe und wiederhole die Zählung ein paarmal. Vergleiche, wie stark sich die beste Anpassung bewegt, mit 200 Anforderungen pro Wellenhöhe.'],
    find: 'Die logistische Regression sucht die S-Kurve mit der kleinsten Abweichung, genau wie du von Hand. Die Kurve kann den Bereich von 0 bis 1 nie verlassen, was eine Gerade tun würde. Die Steigung sagt, wie scharf die Wahrscheinlichkeit einer Versetzung abfällt: Ihre Exponentialfunktion ist die Odds Ratio, der Faktor, mit dem sich die Odds pro zusätzlichem Meter multiplizieren. H50 folgt aus beiden Koeffizienten zusammen: −β₀/β₁. (Toxikologen nennen dieselbe Größe die LD50.) Es ist eine Beschreibung und keine sichere Grenze, denn niemand schickt einen Kollegen per Münzwurf eine Lotsenleiter hinunter.'
  },
  '9.2': {
    lead: 'Ein Motor springt mit einer bestimmten Wahrscheinlichkeit beim ersten Versuch an. Du kannst diese Chance als Wahrscheinlichkeit, als Odds oder als Log-Odds ausdrücken. Wähle eine Wahrscheinlichkeit und geh dann einen Schritt auf der Log-Odds-Skala.'
  },
  '9.3': {
    opts: { fam: { normal: 'Eine Geschwindigkeit' } },
    words: { binomial: 'die Antwort ist in {m}% der Fälle ja' },
    q: 'Du wechselst von einer Geschwindigkeit zu einer Anzahl. Welcher der drei Teile bleibt gleich?'
  },
  '9.4': {
    lead: 'Du zählst die Mängel, die die Hafenstaatkontrolle pro Inspektion findet, auf neueren und auf älteren Schiffen. Die Balken zeigen die Inspektionen, die Linie zeigt, was das angepasste Modell erwartet.',
    params: { l0: 'Wahrer Mittelwert, neuere Schiffe', l1: 'Wahrer Mittelwert, ältere Schiffe', n: 'Inspektionen pro Gruppe' },
    acts: { again: 'Andere Schiffe inspizieren' },
    reads: { lo: 'Neuer, Mittelwert und Varianz', hi: 'Älter, Mittelwert und Varianz' },
    lab: { x: 'Mängel pro Inspektion', c: 'neuere Schiffe', m: 'ältere Schiffe', pt: '{y} Mängel: {k} Inspektionen' },
    q: 'Neuere Schiffe haben im Mittel 3 Mängel, und das Ratenverhältnis ist 2. Wie viele erwartest du auf einem älteren Schiff?',
    tries: ['Wechsle zu normalverteilten Fehlern. Welche unmöglichen Anzahlen von Mängeln erwartet dieses Modell auf den neueren Schiffen?', 'Vergleiche Mittelwert und Varianz in beiden Gruppen. Welche Annahme der linearen Regression ist in Gefahr?', 'Wiederhole es ein paarmal mit 30 Inspektionen pro Gruppe, dann mit 10. Wie weit entfernt sich das geschätzte Ratenverhältnis vom wahren?', 'Mache die beiden wahren Mittelwerte gleich. Wie oft enthält das Intervall des Ratenverhältnisses 1?'],
    find: 'In der Poisson-Regression multiplizieren sich Effekte. Die Exponentialfunktion des Koeffizienten ist ein Ratenverhältnis: der Faktor, um den sich die erwartete Anzahl ändert. Die Streuung wächst mit dem Mittelwert, denn die Varianz einer Poisson-Anzahl ist gleich ihrem Mittelwert. Ein lineares Modell nimmt für beide Gruppen dieselbe Streuung an. Es ist also zu breit für die kleinen Anzahlen und zu schmal für die großen, und es hält Platz für negative Anzahlen von Mängeln frei.'
  },
  '9.5': {
    title: 'Wenn Alarme in Salven kommen',
    lead: 'Du zählst die Alarme pro Wache im Maschinenraum, vor und nach einem Update des Alarmsystems. Eine einzige Pumpe, die ausfällt, löst eine ganze Serie aus, also schwanken die Anzahlen stärker, als ein Poisson-Modell erlaubt. Was macht das mit deinem Schluss?',
    params: { n: 'Wachen pro Gruppe' },
    acts: { again: 'Die Zählung wiederholen' },
    lab: { c: 'vorher', t: 'nachher', y: 'Alarme pro Wache', pt: '{y} Alarme' },
    q: 'Das Update ändert nichts, aber die Anzahlen schwanken weit stärker, als Poisson erlaubt. Was macht das Poisson-Modell?',
    o: ['Es findet nichts', 'Es meldet oft einen signifikanten Unterschied', 'Es verweigert die Anpassung'],
    tries: ['Vergleiche die beiden Standardfehler bei θ = 2 und noch einmal bei θ = 20. Was passiert mit der Devianz geteilt durch ihre Freiheitsgrade?', 'Stelle das Ratenverhältnis auf 1 und führe 500 Studien mit θ = 1 durch, dann mit θ = 100. Wann darfst du dem Poisson-Modell trauen?', 'Geh zurück zu θ = 2 und einem Ratenverhältnis von 1,5. Wie viele Wachen braucht das negativ-binomiale Modell, um den Unterschied in den meisten Studien zu finden?'],
    find: 'Das Poisson-Modell nimmt an, dass die Varianz gleich dem Mittelwert ist. Das lässt sich billig prüfen: Die Residualdevianz geteilt durch ihre Freiheitsgrade sollte nahe bei 1 liegen, und ein viel größerer Wert ist eine Warnung. Das negativ-binomiale Modell fügt einen Parameter hinzu, θ, und die Varianz wird λ + λ²/θ (mit λ für den Mittelwert). Ist θ klein, liefert das Poisson-Modell viel zu kleine Standardfehler und findet Unterschiede, die es nicht gibt. Ist θ groß, verschwindet der zusätzliche Term, und die zwei Modelle sind sich einig. Bei wenigen Wachen überschreitet auch das negativ-binomiale Modell die 5% ein wenig, weil θ selbst aus den Daten geschätzt werden muss.'
  },
  '9.6': {
    tab: 'Exposition',
    title: 'Das gefährlichste Schiff',
    lead: 'Das sind echte Daten: die Anzahl der Schadensfälle für fünf Schiffstypen, A bis E, und die Anzahl der Monate, die diese Schiffe in Dienst waren. Beginne mit den Schadensfällen.',
    params: { see: 'Was vergleichst du?' },
    opts: { see: { count: 'Schadensfälle', service: 'Dienstmonate', rate: 'Schadensfälle pro 1000 Monate' } },
    reads: { most: 'Die meisten Schadensfälle', sea: 'Die meisten Dienstmonate', worst: 'Höchste Rate', ratio: 'Rate von Typ E, verglichen mit Typ B' },
    lab: { x: 'Schiffstyp', y: { count: 'Schadensfälle', service: 'Dienstmonate (Tausend)', rate: 'Schadensfälle pro 1000 Monate' }, most: 'höchster Wert', ci: '95%-Intervall (Poisson)', pt: 'Typ {k}: {y} Schadensfälle in {t} Monaten, also {r} pro 1000 Monate', look: 'vergleiche zuerst die Raten' },
    q: 'Typ B hat 253 Schadensfälle, mehr als die vier anderen Typen zusammen. Was sagt dir das über Typ B?',
    o: ['Er ist der gefährlichste Typ', 'Er wird von den schlechtesten Besatzungen gefahren', 'Noch nichts'],
    why: 'Eine Anzahl bedeutet nichts ohne ihre Exposition. Solange du nicht weißt, wie lange diese Schiffe in Dienst waren, kannst du sie nicht vergleichen.',
    tries: ['Schau auf die Dienstmonate. Warum hat Typ B so viele Schadensfälle?', 'Schau jetzt auf die Raten. Welchen Typ würdest du meiden, und vor welchem hätte dich eine Zeitung gewarnt?', 'Typ C hat eine niedrige Rate und nur 12 Schadensfälle. Wie breit ist sein Intervall, verglichen mit dem von Typ B?', 'Angenommen, du könntest auch Schadensfälle pro Seemeile zählen. Für welche Schiffe würde das das Bild ändern?'],
    find: 'Typ B hat die meisten Schadensfälle und die niedrigste Rate von allen fünf, weil er viel länger in Dienst war als die anderen. In einem Poisson-Modell geht die Exposition als Offset ein: der Logarithmus der Dienstmonate, mit einem festen Koeffizienten von 1. Das Modell vergleicht dann Raten und keine Anzahlen, und es kann zugleich das Baujahr und den Betriebszeitraum berücksichtigen. Die Intervalle hier nehmen Poisson-Anzahlen an. Diese Daten schwanken etwas stärker, die wirkliche Unsicherheit ist also größer. (Quelle: McCullagh und Nelder, Generalized Linear Models, 1983; in R als MASS::ships.)'
  }
});
