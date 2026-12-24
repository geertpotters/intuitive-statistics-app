'use strict';
merge(LANG.nl.exp, {
  '5.1': {
    lab: { say: { pair: { sep: 'Verschillende schepen (of motoren, of mensen)', same: 'Dezelfde, twee keer' } }, note: { PT: 'Elk schip is zijn eigen controle, dus de variatie tussen schepen valt weg. De toets werkt met de verschillen.' }, case: { fert: 'Je vergelijkt 15 motoren op een nieuwe cilinderolie met 15 andere motoren op de oude. Na 1000 draaiuren meet je de slijtage, die er ongeveer normaal uitziet.', hearts: 'Je meet het brandstofverbruik van 12 schepen op dezelfde route, voor en na het polijsten van hun schroef. De veranderingen zien er ongeveer normaal uit.', sites: 'Je noteert hoelang schepen in drie havens op een ligplaats wachten, 12 schepen per haven. De meeste schepen wachten een paar uur, sommige wachten dagen.', light: 'Je test drie smeeroliën op 60 motoren, 20 per olie, en meet de slijtage van de voeringen. De waarden zien er ongeveer normaal uit.', mass: 'Je kent de snelheid en het dagelijkse brandstofverbruik van 40 vergelijkbare schepen binnen een smal bereik van snelheden, en je wilt weten hoeveel ton één extra knoop kost.', flowers: 'Je noteert voor 80 geïnspecteerde schepen of ze ouder of jonger zijn dan 15 jaar, en of de inspecteur een tekortkoming vond. Elke cel van de tabel telt minstens 10 schepen.', rare: 'Je noteert voor 16 reddingsbootoefeningen of ze overdag of ’s nachts plaatsvonden, en of er iets misging. In een van de cellen verwacht je maar 4 oefeningen.', parasites: 'Je telt de alarmen per wacht tijdens 15 wachten met het ene alarmsysteem en 15 wachten met het andere. Een paar wachten waren extreem druk.', depth: 'Je meet het licht op veel dieptes onder een onderzoeksvaartuig. Het neemt eerst snel af, dan steeds trager. Hoe sterk gaan diepte en licht samen?' } },
    q: 'Je vergelijkt de wachttijd van schepen in twee havens, en een paar schepen wachtten extreem lang. Welke toets?',
    tries: ['Vraag een paar studies en zoek voor elk de test.', 'Volg de boom voor een vraag van je eigen schip. Is er een vraag die je nog niet kunt beantwoorden?', 'Welke vraag ontbreekt in deze boom? (Experiment 5.5 gaat daarover.)'],
    find: 'Bijna niemand kent alle toetsen uit het hoofd, en dat hoeft ook niet. Is je vraag een vergelijking, een verband of een samenhang tussen categorieën? Is de respons een getal of een categorie, en ziet ze er normaal uit? Een paar antwoorden brengen je bij de toets. De boom neemt één ding aan zonder het te vragen: dat elke meting van een onafhankelijke eenheid komt, zoals een ander schip. Als dat niet zo is, klopt geen enkele tak. Aantallen, ja-of-needata en gecensureerde tijden hebben hun eigen modellen (modules 9 en 15).'
  },
  '5.2': {
    lead: 'Motoren draaien op drie cilinderoliën, en je meet hoe snel hun voeringen slijten. Links zie je elke motor, rechts de drie verschillen tussen de oliën, met gecorrigeerde intervallen. (De getallen zijn verzonnen.)',
    params: { a: 'Waar gemiddelde, olie A (µm per 1000 h)', b: 'Waar gemiddelde, olie B (µm per 1000 h)', c: 'Waar gemiddelde, olie C (µm per 1000 h)', sd: 'Standaardafwijking binnen een groep (µm)', n: 'Motoren per olie' },
    acts: { again: 'Test andere motoren' },
    reads: { ba: 'Olie B − olie A', ca: 'Olie C − olie A', cb: 'Olie C − olie B' },
    lab: { y: 'Slijtage van de voering (µm per 1000 h)', low: 'olie A', medium: 'olie B', high: 'olie C', dx: 'Verschil in gemiddelde slijtage (µm per 1000 h)' },
    o: ['Alle drie de oliën verschillen', 'Minstens één olie verschilt van een andere', 'Olie A is de beste'],
    tries: ['Alle drie de verschillen zijn echt. Test een paar keer andere motoren: welk verschil verschijnt en verdwijnt steeds weer?', 'Verhoog het aantal motoren tot 80. Komt dat verschil nu elke keer tevoorschijn?', 'Maak de drie ware gemiddelden gelijk en trek telkens nieuwe motoren. Hoe vaak geeft de ANOVA een vals alarm?', 'Verhoog de spreiding binnen de groepen van 10 naar 30 µm. Wat gebeurt er met F?'],
    find: 'F vergelijkt de variatie tussen de groepen met de variatie erbinnen. Een grote F betekent dat minstens één gemiddelde afwijkt. Tukey bekijkt daarna alle paren en maakt de intervallen iets breder, als prijs voor de verschillende vergelijkingen. En die intervallen vertellen je hoe groot elk verschil is. Een paar waarvan het interval nul bevat, is niet bewezen gelijk: met 20 motoren per olie blijft een echt verschil van 5 µm vaak verborgen.'
  },
  '5.3': {
    lead: 'De wachttijden van schepen, twee keer: links zoals je ze noteerde, rechts als rangen (de laagste waarde krijgt 1, de volgende 2). De ene toets gebruikt de waarden, de andere alleen de rangen.',
    params: { k: 'Havens', n: 'Schepen per haven', out: 'Eén extreme waarde in haven A' },
    lab: { y: 'Wachttijd (h)', a: 'haven A', b: 'haven B', c: 'haven C' },
    q: 'Eén wachttijd in haven A blijkt tien keer te groot. Wat gebeurt er met de toets op de rangen?',
    why: 'De hoogste waarde heeft de hoogste rang, of het schip nu een uur langer wachtte dan de andere of een maand.'
  },
  '5.4': {
    title: 'Oude schepen, nieuwe schepen en de inspecteur',
    lead: 'Een inspecteur bezoekt 80 schepen en noteert voor elk schip of het ouder of jonger is dan 15 jaar, en of er een tekortkoming is. Hangen de twee samen? De gevulde cirkels zijn jouw aantallen. De ringen tonen wat je zou verwachten als leeftijd er niet toe deed. (De aantallen zijn verzonnen.)',
    params: { a: 'Ouder, tekortkoming', b: 'Ouder, geen', c: 'Jonger, tekortkoming', d: 'Jonger, geen' },
    reads: { share: 'Met tekortkoming, ouder / jonger' },
    lab: { r0: 'ouder', r1: 'jonger', c0: 'tekortkoming', c1: 'geen' },
    q: 'Van de oudere schepen heeft 75% een tekortkoming. Wanneer verwacht je dat chi-kwadraat nul is?',
    o: ['Als de vier aantallen gelijk zijn, en alleen dan', 'Als ook 75% van de jongere schepen er een heeft', 'Als geen enkel jonger schip een tekortkoming heeft'],
    why: 'De toets vergelijkt aandelen. Als het aandeel schepen met een tekortkoming in beide groepen gelijk is, vertelt leeftijd je niets over tekortkomingen.',
    tries: ['Verander de rij van de jongere schepen tot cirkels en ringen samenvallen. Hoe zien de twee aandelen eruit?', 'Deel alle aantallen door vijf (6, 2, 3, 5). De aandelen blijven dezelfde. Wat gebeurt er met p?', 'Kijk nog eens naar die kleine aantallen. Hoe ver liggen de chi-kwadraattoets en de exacte toets van Fisher uit elkaar?'],
    find: 'De verwachte aantallen volgen alleen uit de totalen van de rijen en de kolommen, alsof leeftijd en tekortkomingen niets met elkaar te maken hebben. Elke cel voegt haar eigen afstand tussen waargenomen en verwacht toe, en chi-kwadraat is de som. De grootte van de steekproef telt even zwaar als het patroon: dezelfde aandelen met minder schepen bewijzen minder. Zakt een verwacht aantal onder ongeveer 5, dan wordt chi-kwadraat wankel en is de exacte toets van Fisher veiliger. (R past bij een tabel van twee bij twee een kleine correctie toe, en wij ook.)'
  },
  '5.5': {
    title: 'Twee schepen en 240 noon reports',
    lead: 'Het ene schip krijgt een brandstofadditief, het andere niet. Je neemt 120 noon reports van elk schip en berekent de brandstof per zeemijl. In dit experiment doet het additief helemaal niets.',
    params: { fish: 'Schepen per groep', read: 'Noon reports per schip', sf: 'Standaardafwijking tussen schepen (kg per zeemijl)' },
    acts: { again: 'Neem andere schepen' },
    reads: { naive: 'p, elk noon report geteld', fair: 'p, één gemiddelde per schip', n: 'Noon reports / schepen per groep', m1: 'Valse alarmen in 500 studies, elk noon report', m2: 'Valse alarmen in 500 studies, per schip' },
    lab: { y: 'Brandstof (kg per zeemijl)', c: 'zonder additief', t: 'additief', key: 'Elke wolk is één schip. De lijn is het gemiddelde van dat schip.', none: 'onmogelijk met één schip' },
    q: 'Je neemt 120 noon reports van één schip met het additief en 120 van één schip zonder. Hoe groot is je steekproef per groep?',
    why: 'Het additief werd aan één schip gegeven. De 120 noon reports vertellen je heel veel over dat schip, en bijna niets over schepen in het algemeen.',
    tries: ['Kijk naar de eerste p-waarde en bedenk dat het additief niets doet. Neem dan een paar keer andere schepen.', 'Doe 500 studies. Hoe vaak slaat de naïeve test vals alarm?', 'Vergelijk 3 schepen met 120 noon reports en 20 schepen met 5 noon reports. Welke studie vertrouw je?', 'Zet de variatie tussen schepen op 0. Zit de naïeve toets er nog altijd naast?'],
    find: 'Noon reports van hetzelfde schip lijken op elkaar. Een toets die elk rapport als een apart schip telt, denkt veel meer te weten dan hij weet, en met één schip per groep geeft hij in de meeste studies een vals alarm. De remedie is eenvoudig: vraag op welke eenheid je de behandeling hebt toegepast (het schip, de motor, de cilinder) en analyseer één waarde per eenheid. Meer noon reports maken elk schip preciezer. Alleen meer schepen vertellen je iets over schepen. (Module 14 toont hoe je alle noon reports eerlijk gebruikt.)'
  }
});
