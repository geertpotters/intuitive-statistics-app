'use strict';
merge(LANG.nl.exp, {
  '7.1': {
    lead: 'Met de nieuwe stuwagesoftware behandelt een kraan 103 containers per shift, met de oude 100. Beide getallen kloppen, en ze blijven kloppen. Kies nu waar de as begint.',
    params: { a: 'Oude software', b: 'Nieuwe software' },
    reads: { look: 'Nieuwe balk, vergeleken met de oude' },
    lab: { c: 'oud', t: 'nieuw' },
    tries: ['Verschuif het begin van de as van 0 naar 99. Vanaf welk punt zou je de grafiek misleidend noemen?', 'Laat de oude software winnen: 103 tegen 100. Werkt de truc in beide richtingen?', 'Open de R-code. Waarom mag een grafiek met punten wel bij 95 beginnen?']
  },
  '7.2': {
    find: 'Een significantieniveau van 5% geldt voor één toets. In een reeks stijgt de kans op minstens één vals alarm snel: 1 − 0,95 tot de macht van het aantal toetsen, of 64% voor 20 toetsen. Niemand heeft dus een fout gemaakt als een van de 20 trends die je volgt significant is. Dat moet je verwachten als er helemaal niets gebeurt. Het volgende experiment toont twee manieren om hiervoor te corrigeren.'
  },
  '7.3': {
    title: 'Tienduizend sensoren en één eerlijke lijst',
    lead: 'Een vloot stuurt de metingen van 10 000 sensorkanalen naar het kantoor. Je vergelijkt motoren met een beginnend defect met gezonde. Maar een paar kanalen veranderen echt (oranje). Elke stip is een kanaal: hoe verder opzij, hoe groter de verandering, en hoe hoger, hoe kleiner de p-waarde.',
    params: { real: 'Kanalen die echt veranderen', n: 'Motoren per groep' },
    reads: { found: 'Kanalen op je lijst' },
    lab: { kreal: 'kanaal dat echt verandert' },
    q: 'Hoeveel van de 9 800 kanalen die niet veranderen komen zonder correctie ongeveer op je lijst terecht?',
    tries: ['Vergelijk de drie rijen van de tabel. Welke lijst zou je sturen naar een werktuigkundige die aan boord elk kanaal moet gaan nakijken?', 'Zet het aantal echte kanalen op 0. Welke methoden geven je nog altijd een lijst?', 'Neem 4 motoren per groep. Welke methode lijdt het meest?', 'En met 20 motoren per groep?'],
    find: 'Zonder correctie is het grootste deel van de lijst vals. Bonferroni deelt de drempel door het aantal toetsen: er glipt nauwelijks een vals alarm door, maar er gaan ook veel echte kanalen verloren. Benjamini–Hochberg belooft iets anders: gemiddeld is hoogstens ongeveer 5% van de lijst vals. Die methode vindt daarom veel meer echte kanalen, in ruil voor een paar valse. Voor een lijst die iemand aan boord zal nakijken, is dat meestal de betere ruil. Een bemanning die honderden valse alarmen krijgt, kijkt al gauw naar geen enkel alarm meer.'
  },
  '7.4': {
    lead: 'Een brandstofadditief doet helemaal niets. Maar de eerste toets stelt je teleur, dus zoek je wat verder: een andere meting, één type motor, één route… Elke stap klinkt redelijk.',
    params: { n: 'Schepen per groep' },
    acts: { again: 'Neem andere schepen' },
    lab: { y0: 'brandstofverbruik', y1: 'uitlaattemperatuur', y2: 'roet', name: { all: 'brandstofverbruik, alle schepen', var: '{a}, alle schepen', sp: '{b}, alleen motortype {a}', plot: '{b}, alleen route {a}' }, paper: 'Je folder: “Het additief heeft een significant effect ({t}, {p}).” Niemand komt te weten dat er andere toetsen waren, tenzij jij het vertelt.' },
    q: 'Het additief doet niets. Je probeert drie metingen, twee types motor, drie routes en drie maanden. Hoe vaak vind je iets met p < 0,05?',
    tries: ['Zet de stappen een voor een. Bij welke stap vind je je eerste significante resultaat?', 'Herhaal 500 keer bij stap 0, en nog eens bij stap 5.', 'Meer schepen helpt vast. Of toch niet? Probeer er 60 per groep.'],
    find: 'De stappen zijn: (1) twee metingen erbij, (2) elk type motor, (3) elke route, (4) elke maand, (5) de uitschieters weglaten. Geen ervan is fraude, en elk getal is echt. Maar wie zoekt tot er iets opduikt, vindt bijna altijd iets, en meer schepen helpen niet. Alleen de winnaar rapporteren is cherry-picking. Doen alsof je hem voorspeld had, is HARKing: hypothesizing after the results are known. Verkennen mag, zolang je zegt hoeveel toetsen je deed en de vondst opnieuw toetst op nieuwe gegevens. Als een leverancier je dus één schitterende grafiek toont, vraag dan hoeveel grafieken er gemaakt zijn.'
  },
  '7.5': {
    lead: 'Een nieuwe koelinstelling verlaagt de temperatuur van de cilindervoeringen, en jij weet met hoeveel, want je hebt het zelf ingesteld. Een kleine proef met 4 motoren per groep vindt “geen significant effect”. Wat mag je daaruit besluiten? (Verzonnen getallen, en geen operationele limiet.)',
    params: { d: 'Waar effect (°C)', n: 'Motoren per groep', need: 'Kleinste effect dat ertoe doet (°C)' },
    acts: { again: 'Neem andere motoren', many: 'Hoe vaak zou deze proef het vinden?' },
    reads: { pw: 'Proeven die p < 0,05 zouden halen' },
    lab: { y: 'Temperatuur van de voering (°C)', c: 'oude instelling', t: 'nieuwe instelling', x: 'Daling van de voeringtemperatuur (°C)' },
    q: 'Acht motoren, p = 0,30. Wat besluit je?',
    o: ['De nieuwe instelling werkt niet', 'Deze proef kan niet zeggen of de instelling werkt', 'De instelling werkt, maar slechts een beetje'],
    why: 'Met zo weinig motoren verdrinkt zelfs een behoorlijk effect meestal in de ruis. Kijk naar het interval: het bevat nul, maar het bevat ook effecten die ertoe doen.',
    tries: ['Neem een paar keer andere motoren. Hoe vaak vind je het effect?', 'Hoeveel motoren per groep heb je nodig om het bijna altijd te vinden?', 'Zet het ware effect op 0. Hoeveel motoren heb je nodig voor je mag zeggen dat er geen effect is dat ertoe doet?'],
    find: 'Niet significant betekent dat je geen verschil hebt gevonden. Dat is een uitspraak over je proef, niet over de koeling. Kijk liever naar het interval. Is het breed en reikt het tot in de effecten die ertoe doen, dan is de eerlijke conclusie dat je het niet weet. Pas met een smal interval dat onder alles blijft wat ertoe doet, kun je zeggen dat er geen relevant effect is, en daarvoor is meestal een grote proef nodig. Een ongevallenrapport dat geen oorzaak vond, heeft niet aangetoond dat er geen was.'
  }
});
