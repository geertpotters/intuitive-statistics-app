'use strict';
merge(LANG.nl.exp, {
  '18.1': {
    title: 'Half zoveel effect, vier keer zoveel schepen',
    params: { d: 'Besparing die je wilt aantonen (t per dag)', sd: 'Standaardafwijking tussen schepen (t)', n: 'Schepen per groep die je kunt krijgen' },
    reads: { pw: 'Power met jouw aantal schepen', need: 'Schepen per groep voor 80%', half: 'Hetzelfde, voor de helft van de besparing', dbl: 'Hetzelfde, voor het dubbele van de besparing', env: 'Op een envelop: 16 × SD² / besparing²', eff: 'Kleinste besparing die jouw aantal kan aantonen' },
    lab: { x: 'Schepen per groep', d: 'besparing van {d} t' },
    q: 'Je hebt 37 schepen per groep nodig om een besparing van 2 t per dag aan te tonen. Hoeveel heb je er nodig voor 1 t?',
    why: 'De verhouding tussen ruis en effect staat in het kwadraat. Half zoveel effect vraagt vier keer zoveel schepen.',
    tries: ['Halveer de besparing, en vergelijk het aantal schepen. Halveer daarna in plaats daarvan de standaardafwijking.', 'Hoe goed is de berekening op de envelop? Wanneer schiet ze tekort?', 'Je kunt 10 schepen per groep krijgen. Welke besparing kun je aantonen? Zou die de moeite waard zijn om te kennen?', 'Volg één curve. Hoeveel schepen vraagt het om van 50% naar 80% te gaan, en van 80% naar 95%?'],
    find: 'Voor een besparing van 2 t per dag en een standaardafwijking van 3 t heb je 37 schepen per groep nodig, voor 1 t zijn het er 143, en voor 4 t maar 10. Halveer de ruis, en je hebt een kwart van de schepen nodig. Vaak weet je beter hoeveel schepen je kunt krijgen dan hoe groot het effect is. Draai de vraag dan om: tien schepen per groep missen waarschijnlijk alles wat kleiner is dan 4 t. Geef je om 2 t, dan is dat niet de proef die je moet doen, en nu weet je dat voor de schepen het dok in gaan.'
  },
  '18.2': {
    lead: 'Je kent de standaardafwijking niet, dus doe je een voorproef met enkele schepen en plan je je proef met de uitkomst. De echte waarde is 3 t per dag, maar de bedrijven in dit experiment weten dat niet.',
    params: { n0: 'Schepen in de voorproef', d: 'Besparing die je wilt aantonen (t per dag)' },
    reads: { nr: 'Schepen per groep die dan nodig zouden zijn' },
    lab: { x: 'Gepland aantal schepen per groep', y: 'Bedrijven' },
    q: 'Een voorproef met 5 schepen geeft een standaardafwijking van 3 t. Hoeveel schepen per groep kun je nodig hebben, als je rekening houdt met de onzekerheid van die 3?',
    why: 'Een standaardafwijking uit vijf schepen is zelf een wilde schatting: alles van 1,8 tot 8,6 t past erbij.',
    tries: ['Doe een paar pilots, een voor een, en kijk hoe het plan op en neer springt.', 'Doe 500 voorproeven met 5 schepen. Hoeveel bedrijven plannen een te kleine proef?', 'Hoe groot moet de pilot zijn voor de plannen in de buurt van de waarheid komen?', 'Wat zou je doen in plaats van een grotere pilot?'],
    find: 'Na een voorproef met vijf schepen lopen de geplande groottes van een handvol tot meer dan honderd schepen, en plant meer dan de helft van de bedrijven er te weinig. Pas met een voorproef die ongeveer zo groot is als de echte proef, kun je de standaardafwijking vertrouwen. Gebruik een voorproef dus om na te gaan of je werkwijze aan boord lukt. Combineer voor de standaardafwijking eerdere proeven en de noon reports die je al hebt, en toon altijd wat er met de steekproefgrootte gebeurt als je gok er een kwart naast zit.'
  },
  '18.3': {
    lead: 'Eén vraag, één besparing, één ruisniveau, en zeven proefopzetten. Hoeveel kost elk ervan voor een power van 80%?',
    params: { d: 'Aan te tonen besparing (t per dag)', sd: 'Standaardafwijking tussen waarnemingen (t)', sh: 'Deel van de variantie tussen routes (%)', icc: 'Deel van de variantie tussen schepen (%)', m: 'Reizen per schip' },
    reads: { two: 'Twee groepen: schepen per groep', block: 'Routes, met elk twee schepen', nested: 'Meerdere reizen: schepen per groep', worth: 'Wat de reizen van één schip samen waard zijn' },
    lab: { x: 'Waarnemingen in de hele proef', paired: 'Paren: twee zusterschepen die samen varen', block: 'Blokken: beide coatings op elke route', multi: 'Twee nieuwe coatings tegenover de oude', nested: 'Meerdere reizen van één schip' },
    q: 'Twee onafhankelijke groepen vragen 74 schepen. Je gebruikt paren van zusterschepen die op elkaar lijken (correlatie 0,7). Hoeveel schepen heb je nu nodig?',
    why: 'Wat de twee zusterschepen gemeen hebben, valt weg uit de vergelijking. Alleen de variatie binnen een paar blijft over.',
    tries: ['Verlaag de correlatie binnen de paren. Vanaf welke waarde besparen paren niets meer?', 'Verhoog het aantal reizen per schip van 5 tot 100. Hoeveel schepen bespaart dat?', 'Zet het deel van de variantie tussen schepen op 0, en daarna op 100%. Wanneer is een reis evenveel waard als een schip?', 'Vergelijk de hoofdeffecten met de interactie. Hoeveel keer meer schepen vraagt de interactie?'],
    find: 'Dezelfde vraag kost 74 schepen in twee groepen, 44 in blokken en 26 in paren, want paren en blokken halen variatie weg die je vooraf kunt herkennen. Een factoriële opzet beantwoordt twee vragen voor de prijs van één, maar een even grote interactie vraagt ongeveer vier keer zoveel schepen. Meer reizen met hetzelfde schip helpen eerst een beetje, en al snel nauwelijks: honderd ervan zijn minder waard dan vier onafhankelijke schepen als een kwart van de variantie tussen de schepen zit. Zoek dus een betere opzet voor je om meer schepen vraagt.'
  },
  '18.4': {
    tab: 'Schepen of rapporten',
    title: 'Meer noon reports maken niet meer schepen',
    lead: 'Een nieuwe coating verlaagt het brandstofverbruik. Een schip dokken is duur en noon reports zijn bijna gratis, dus waarom volg je niet een paar schepen heel lang?',
    params: { f: 'Schepen per groep', k: 'Noon reports per schip', d: 'Effect van de coating (kg per zeemijl)', sf: 'SD tussen schepen', sr: 'SD tussen rapporten van één schip' },
    acts: { sim: '200 proeven uitvoeren' },
    reads: { tot: 'Rapporten in totaal', top: 'Power met eindeloos veel rapporten per schip', more: 'Power met één schip per groep meer' },
    lab: { x: 'Noon reports per schip', you: '{f} schepen per groep (jouw keuze)', others: 'andere aantallen schepen', sim: 'gesimuleerde proeven' },
    q: 'Drie schepen per groep, elk tien noon reports. Je gaat naar veertig rapporten per schip. Wat gebeurt er met de power?',
    why: 'Meer rapporten vertellen je meer over deze zes schepen. Ze vertellen je niets over hoeveel schepen verschillen.',
    tries: ['Verhoog het aantal rapporten voor drie schepen. Waar stopt de curve?', 'Voeg nu in plaats daarvan schepen toe. Hoeveel heb je er nodig voor 80%?', 'Voer 200 proeven uit, en vergelijk de uitkomst met de curve. Doe het daarna opnieuw. Hoeveel schommelt ze?', 'Zet de SD tussen schepen op 0. Helpen de rapporten nu? Wanneer zou dat realistisch zijn?'],
    find: 'Drie schepen per groep hebben een power van ongeveer 24%, of je nu tien rapporten neemt of veertig. Elke lijn wordt al snel vlak, en alleen meer schepen tillen je naar de volgende lijn: tien per groep brengen je op ongeveer 80%. Hetzelfde getal vind je met simulatie: laat de computer de proef een paar honderd keer doen, en tel hoe vaak hij het effect vindt. Dat werkt voor elke opzet, ook als er geen formule bestaat. En kun je niet opschrijven hoe je je proef zou simuleren, dan ben je er nog niet klaar voor.'
  },
  '18.5': {
    lead: 'Vijfduizend bedrijven testen dezelfde coating. De echte besparing is voor allemaal gelijk, maar de proeven zijn klein. Zoals een leverancier die alleen het goede nieuws afdrukt, kijken we naar de significante.',
    params: { n: 'Schepen per groep', d: 'Ware besparing (t per dag)' },
    acts: { again: '5000 andere bedrijven het laten doen' },
    reads: { pw: 'Significante proeven', all: 'Gemiddelde schatting, alle proeven', sig: 'Gemiddelde schatting, significante proeven', plan: 'Schepen per groep in een vervolgproef die daarop is gepland' },
    lab: { x: 'Geschatte besparing (t per dag)', y: 'Proeven' },
    q: 'De echte besparing is 2 t per dag, en elk bedrijf gebruikt 10 schepen per groep. Wat vinden de significante proeven gemiddeld?',
    o: ['Ongeveer 2 t', 'Minder dan 2 t', 'Ongeveer 3,5 t'],
    why: 'Met zo weinig schepen volstaat een besparing van 2 t niet om significant te worden. Alleen bedrijven met geluk raken door de filter.',
    tries: ['Vergelijk het gemiddelde van alle proeven met dat van de significante.', 'Verhoog het aantal schepen tot 37, en daarna tot 100. Wat gebeurt er met de overdrijving?', 'Met 4 schepen per groep: vinden sommige bedrijven een significant effect in de verkeerde richting?', 'Je plant een vervolgproef op een significante schatting uit een kleine proef. Hoe groot is je echte kans op succes?'],
    find: 'Alle proeven samen hebben gemiddeld gelijk. Maar met 10 schepen per groep melden de significante ongeveer 3,5 t waar de waarheid 2 t is, en bijna geen ervan heeft de grootte juist. Dat is de vloek van de winnaar: bij lage power gaan significant zijn en nauwkeurig zijn nauwelijks samen. Plan een nieuwe proef op zo’n schatting, en je neemt 13 schepen per groep met een echte power van ongeveer 37%. Dan “valt de coating tegen in de praktijk”, hoewel niemand vals speelde. Met genoeg power verdwijnt de vloek.'
  },
  '18.6': {
    lead: 'Je resultaat is niet significant, en de technisch manager vraagt naar de “waargenomen power”: de power, berekend uit de besparing en de standaardafwijking die je vond. Wat voegt dat getal toe?',
    params: { d: 'Ware besparing (t per dag)', n: 'Schepen per groep' },
    acts: { one: 'Eén proef', many: '50 proeven' },
    reads: { p: 'p-waarde van de laatste proef', ci: '95%-interval van de besparing', n: 'Proeven' },
    lab: { last: 'de laatste proef' },
    q: 'Een proef geeft precies p = 0,05. Wat is de waargenomen power?',
    tries: ['Doe 50 proeven. Verlaat er één de curve?', 'Kijk naar de proeven met p boven 0,05. Hoe hoog raakt hun waargenomen power?', 'Vergelijk de waargenomen power met de echte. Vertelt de ene je iets over de andere?', 'Kijk naar het interval van een proef die niet significant is. Wat kan het uitsluiten?'],
    find: 'Alle proeven liggen op één curve. Ken je p, dan ken je de waargenomen power, dus die voegt niets toe. Een resultaat dat niet significant is, heeft altijd een waargenomen power onder ongeveer 50%, wat de echte power ook is, en de berekening zal dus elk negatief resultaat “verklaren” als een gebrek aan power. Wil je weten wat een afgelopen proef kon uitsluiten, kijk dan naar het interval. Loopt het van −0,3 tot 0,4 t per dag, dan is er geen belangrijk effect. Loopt het van −3 tot 4 t, dan heb je heel weinig geleerd.'
  }
});
