'use strict';
merge(LANG.nl.exp, {
  '9.1': {
    tab: 'Loodsoverstap',
    lead: 'Bij elke golfhoogte van 0 tot 5 meter vraagt een aantal schepen om een loods. Je telt hoe vaak de overstap doorgaat. Verschuif de twee schuiven tot de curve door de gegevens loopt. Laat daarna de computer proberen. (De getallen zijn verzonnen en horen bij geen enkel loodsstation.)',
    params: { n: 'Aanvragen per golfhoogte' },
    acts: { again: 'De telling herhalen' },
    reads: { ld: 'H50 van jouw curve (m)', or: 'Oddsratio per meter', ldb: 'H50 van de beste passing (m)' },
    lab: { x: 'Significante golfhoogte (m)', y: 'Aandeel overstappen', pt: 'Golven van {d} m: {a} van {n} overstappen gingen door', out: '{v}, buiten de waargenomen golfhoogtes' },
    q: 'H50 is de golfhoogte waarbij de helft van de overstappen doorgaat. Welke grootheid geeft die waarde?',
    why: 'Bij H50 is de kans een half, dus de odds zijn 1 en de log-odds 0. Uit β₀ + β₁ × hoogte = 0 volgt −β₀/β₁.',
    tries: ['Zoek de kromme met de kleinste afwijking die je kunt vinden, en toon pas dan de beste.', 'Zet β₀ op 6 en β₁ op −2, de waarden waarmee deze gegevens zijn gesimuleerd. Verhoog daarna β₀ tot 8, voor een loodsboot die beter tegen golven kan. In welke richting schuift H50?', 'Verdubbel zowel β₀ als β₁. Wat gebeurt er met H50, en wat met de vorm?', 'Neem 5 aanvragen per golfhoogte en herhaal de telling een paar keer. Vergelijk hoeveel de beste passing beweegt met 200 aanvragen per golfhoogte.'],
    find: 'Logistische regressie zoekt de S-curve die het minst afwijkt, precies zoals jij met de hand deed. De curve kan nooit buiten het bereik van 0 tot 1 komen, wat een rechte wel zou doen. De helling zegt hoe scherp de kans op een overstap daalt: haar exponent is de oddsratio, de factor waarmee de odds per extra meter worden vermenigvuldigd. H50 volgt uit beide coëfficiënten samen: −β₀/β₁. (Toxicologen noemen dezelfde grootheid de LD50.) Het is een beschrijving en geen veilige grens, want niemand stuurt een collega een loodsladder af op kop of munt.'
  },
  '9.2': {
    lead: 'Een motor start met een bepaalde kans bij de eerste poging. Die kans kun je uitdrukken als kans, als odds of als log-odds. Kies een kans en zet daarna een stap op de log-oddsschaal.'
  },
  '9.3': {
    opts: { fam: { normal: 'Een snelheid' } },
    words: { binomial: 'het antwoord is ja in {m}% van de gevallen' },
    q: 'Je stapt over van een snelheid op een aantal. Welk van de drie onderdelen blijft hetzelfde?'
  },
  '9.4': {
    lead: 'Je telt de tekortkomingen die de havenstaatcontrole per inspectie vindt, op nieuwere en op oudere schepen. De balken tonen de inspecties, de lijn toont wat het gefitte model verwacht.',
    params: { l0: 'Echt gemiddelde, nieuwere schepen', l1: 'Echt gemiddelde, oudere schepen', n: 'Inspecties per groep' },
    acts: { again: 'Andere schepen inspecteren' },
    reads: { lo: 'Nieuwer, gemiddelde en variantie', hi: 'Ouder, gemiddelde en variantie' },
    lab: { x: 'Tekortkomingen per inspectie', c: 'nieuwere schepen', m: 'oudere schepen', pt: '{y} tekortkomingen: {k} inspecties' },
    q: 'Nieuwere schepen hebben gemiddeld 3 tekortkomingen, en de rate ratio is 2. Hoeveel verwacht je er op een ouder schip?',
    tries: ['Schakel over op normale fouten. Welke onmogelijke aantallen tekortkomingen verwacht dit model op de nieuwere schepen?', 'Vergelijk het gemiddelde en de variantie in beide groepen. Welke voorwaarde van lineaire regressie is in gevaar?', 'Herhaal een paar keer met 30 inspecties per groep, en dan met 10. Hoe ver raakt de geschatte rate ratio van de echte?', 'Maak de twee echte gemiddelden gelijk. Hoe vaak bevat het interval van de rate ratio 1?'],
    find: 'In Poissonregressie vermenigvuldigen effecten elkaar. De exponent van de coëfficiënt is een rate ratio: de factor waarmee het verwachte aantal verandert. De spreiding groeit mee met het gemiddelde, want de variantie van een Poissonaantal is gelijk aan zijn gemiddelde. Een lineair model neemt één spreiding aan voor beide groepen, dus het is te breed voor de kleine aantallen en te smal voor de grote, en het houdt plaats vrij voor negatieve aantallen tekortkomingen.'
  },
  '9.5': {
    title: 'Als alarmen in salvo’s komen',
    lead: 'Je telt de alarmen per wacht in de machinekamer, voor en na een update van het alarmsysteem. Eén pomp die uitvalt, zet een hele reeks in gang, dus de aantallen variëren meer dan een Poissonmodel toelaat. Wat doet dat met je conclusie?',
    params: { n: 'Wachten per groep' },
    acts: { again: 'De telling herhalen' },
    lab: { c: 'voor', t: 'na', y: 'Alarmen per wacht', pt: '{y} alarmen' },
    q: 'De update verandert niets, maar de aantallen variëren veel meer dan Poisson toelaat. Wat doet het Poissonmodel?',
    o: ['Het vindt niets', 'Het meldt vaak een significant verschil', 'Het weigert dienst'],
    tries: ['Vergelijk de twee standaardfouten bij θ = 2, en nog eens bij θ = 20. Wat gebeurt er met de deviantie gedeeld door haar vrijheidsgraden?', 'Zet de rate ratio op 1 en doe 500 studies met θ = 1, en nog eens met θ = 100. Wanneer mag je het poissonmodel vertrouwen?', 'Ga terug naar θ = 2 en een rate ratio van 1,5. Hoeveel wachten heeft het negatief-binomiale model nodig om het verschil in de meeste studies te vinden?'],
    find: 'Het Poissonmodel neemt aan dat de variantie gelijk is aan het gemiddelde. Dat kun je goedkoop nagaan: de residuele deviantie gedeeld door haar vrijheidsgraden moet dicht bij 1 liggen, en een veel grotere waarde is een waarschuwing. Het negatief-binomiale model voegt één parameter toe, θ, en de variantie wordt λ + λ²/θ (met λ voor het gemiddelde). Is θ klein, dan geeft het Poissonmodel veel te kleine standaardfouten en vindt het verschillen die er niet zijn. Is θ groot, dan verdwijnt de extra term en zijn de twee modellen het eens. Met weinig wachten gaat ook het negatief-binomiale model wat boven 5%, want θ zelf moet uit de gegevens worden geschat.'
  },
  '9.6': {
    tab: 'Blootstelling',
    title: 'Het gevaarlijkste schip',
    lead: 'Dit zijn echte gegevens: het aantal schadegevallen voor vijf scheepstypes, A tot E, en het aantal maanden dat die schepen in dienst waren. Begin met de schadegevallen.',
    params: { see: 'Wat vergelijk je?' },
    opts: { see: { count: 'Schadegevallen', service: 'Maanden in dienst', rate: 'Schadegevallen per 1000 maanden' } },
    reads: { most: 'Meeste schadegevallen', sea: 'Meeste maanden in dienst', worst: 'Hoogste frequentie', ratio: 'Frequentie van type E vergeleken met type B' },
    lab: { x: 'Scheepstype', y: { count: 'Schadegevallen', service: 'Maanden in dienst (duizenden)', rate: 'Schadegevallen per 1000 maanden' }, most: 'hoogste waarde', ci: '95%-interval (Poisson)', pt: 'Type {k}: {y} schadegevallen in {t} maanden, of {r} per 1000 maanden', look: 'vergelijk eerst de frequenties' },
    q: 'Type B heeft 253 schadegevallen, meer dan de vier andere types samen. Wat zegt dat over type B?',
    o: ['Het is het gevaarlijkste type', 'Er varen de slechtste bemanningen op', 'Nog niets'],
    why: 'Een aantal betekent niets zonder de blootstelling. Zolang je niet weet hoelang die schepen in dienst waren, kun je ze niet vergelijken.',
    tries: ['Kijk naar de maanden in dienst. Waarom heeft type B zoveel schadegevallen?', 'Kijk nu naar de frequenties. Welk type zou je mijden, en voor welk type zou een krant je hebben gewaarschuwd?', 'Type C heeft een lage frequentie en maar 12 schadegevallen. Hoe breed is het interval, vergeleken met dat van type B?', 'Stel dat je ook schadegevallen per zeemijl kon tellen. Voor welke schepen zou dat het beeld veranderen?'],
    find: 'Type B heeft de meeste schadegevallen en de laagste frequentie van alle vijf, want het was veel langer in dienst dan de andere. In een Poissonmodel gaat de blootstelling erin als offset: de logaritme van de maanden in dienst, met een vaste coëfficiënt van 1. Het model vergelijkt dan frequenties en geen aantallen, en het kan tegelijk rekening houden met het bouwjaar en de periode van gebruik. De intervallen hier nemen Poissonaantallen aan. Deze gegevens variëren wat meer dan dat, dus de echte onzekerheid is groter. (Bron: McCullagh en Nelder, Generalized Linear Models, 1983; in R als MASS::ships.)'
  }
});
