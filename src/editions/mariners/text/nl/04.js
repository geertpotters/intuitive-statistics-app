'use strict';
merge(LANG.nl.exp, {
  '4.1': {
    title: 'Honderd notitieboekjes, waarvan vijf verkeerd',
    lead: 'Honderd officieren noteren elk hun eigen steekproef van opvaarten op de rivier van module 1, en elk berekent een betrouwbaarheidsinterval. Het ware gemiddelde is 390 minuten. Hoeveel van de intervallen bevatten het?',
    params: { n: 'Opvaarten per studie' },
    lab: { x: 'Gemiddelde duur (min)' },
    q: 'Je noteert vier keer zoveel opvaarten per studie. Wat gebeurt er met het aandeel 95%-intervallen dat ernaast zit?',
    tries: ['Ga van 30 naar 120 opvaarten. Wat verandert er, en wat niet?', 'Zet het niveau op 50%, en dan op 99%. Wat betaal je voor meer betrouwbaarheid?', 'Kies met je vinger één interval en bedek de lijn van het echte gemiddelde. Kon je zien of het een van de missers is?']
  },
  '4.2': {
    lead: 'Een schip krijgt een nieuwe rompcoating, en je vergelijkt het dagelijkse brandstofverbruik voor en na. De bovenste grafiek toont welke verschillen het toeval alleen zou geven als de coating niets veranderde. Verschuif dan het verschil dat je hebt waargenomen.',
    params: { d: 'Waargenomen besparing (t per dag)', sd: 'Standaardafwijking van de dagen (t)', n: 'Noon reports per coating' },
    lab: { x: 'Oude coating min nieuwe coating (t per dag)' },
    tries: ['Verschuif het verschil tot p net onder 0,05 ligt. Wat gebeurt er op datzelfde moment met het interval?', 'Houd het verschil op 2 t en verander het aantal noon reports. Wanneer wordt hetzelfde verschil verrassend?', 'Zoek een groot verschil met een grote p-waarde. Hoe verklaar je dat?']
  },
  '4.3': {
    title: 'Honderd kilogram, hoogst significant',
    lead: 'Twee coatings verschillen gemiddeld honderd kilogram brandstof per dag, op een verbruik van 30 ton. Niemand aan boord zou het merken. Verzamel nu steeds meer noon reports, van een hele vloot identieke schepen.',
    params: { d: 'Waar verschil (t per dag)', n: 'Noon reports per coating' },
    acts: { again: 'Verzamel andere noon reports' },
    reads: { rel: 'Verschil, als deel van het verbruik', over: 'Kans dat een willekeurige dag met coating B de dorstigste is' },
    lab: { x: 'Brandstofverbruik (t per dag)', plants: 'De dagen met de twee coatings', a: 'coating A', b: 'coating B', dx: 'Verschil in gemiddeld verbruik (t per dag)' },
    q: 'Het ware verschil is honderd kilogram. Kan dat hoogst significant worden?',
    o: ['Nee, het is te klein', 'Ja, met genoeg noon reports', 'Alleen per ongeluk'],
    why: 'Meer noon reports maken de standaardfout kleiner, zonder einde. Vroeg of laat valt elk verschil dat niet precies nul is buiten de ruis.',
    tries: ['Houd het verschil op 0,1 t en ga van 10 naar 100 000 noon reports. Kijk naar p, en kijk naar de twee bovenste krommen. Welke van beide verandert?', 'Zet het verschil op 0,02 t met 100 000 noon reports. Is dat significant?', 'Nu het omgekeerde: 2 t met 10 noon reports per coating. Herhaal dit een paar keer. Is een belangrijk verschil altijd significant?'],
    find: 'De p-waarde zegt of je een verschil door de ruis heen kunt zien. Ze zegt niet of dat verschil ertoe doet. Met een heel grote steekproef wordt bijna alles significant. Met een heel kleine kan een belangrijk effect verborgen blijven. Rapporteer dus de grootte van het effect, met zijn eenheid en zijn interval, en laat de prijs van de brandstof (en van het dokken) beslissen.'
  },
  '4.4': {
    params: { d: 'Ware besparing (t per dag)', sd: 'Standaardafwijking van de dagen (t)', n: 'Noon reports per coating' },
    reads: { need: 'Noon reports per coating voor 80% power' },
    lab: { x: 'Waargenomen verschil (t per dag)' },
    q: 'Je wilt een besparing vinden die half zo groot is. Hoeveel noon reports heb je nodig?',
    why: 'Het is weer de wortel. De standaardfout moet half zo groot worden, en dat kost vier keer zoveel noon reports.',
    tries: ['Verlaag α van 0,05 naar 0,001, voor alle zekerheid. Wat gebeurt er met de gemiste effecten?', 'Hoeveel noon reports per coating vraagt een besparing van 2 t, met een standaardafwijking van 3 t? En een van 1 t?', 'Zet het aantal noon reports op 5. Als dit je proef was, zou je eraan beginnen?'],
    find: 'Je kunt op twee manieren verliezen: je beweert een effect dat niet bestaat, of je mist er een dat wel bestaat. Met hetzelfde aantal dagen verhoogt het ene risico als je het andere verlaagt. Alleen meer gegevens (of minder ruis) verlagen beide. Elk alarm op de brug heeft hetzelfde probleem: een gevoelige instelling geeft valse alarmen, een verdraagzame mist het echte voorval. Power is de kans dat je een effect van een bepaalde grootte vindt, en je berekent ze voor je begint. Voor 2 t met een standaardafwijking van 3 t heb je 37 noon reports per coating nodig om 80% te halen.'
  },
  '4.5': {
    lead: 'De besparing is echt, en ze is telkens dezelfde. Dertig schepen doen dezelfde proef, elk met zijn eigen dagen. Hier zijn hun dertig p-waarden.',
    params: { d: 'Ware besparing (t per dag)', n: 'Noon reports per coating' },
    acts: { again: 'Doe dertig andere proeven', many: 'Doe 1000 proeven' },
    reads: { sig: 'Proeven met p onder 0,05', many: 'Van 1000 proeven, significant' },
    lab: { x: 'Proef', pt: 'Proef {i}: p = {p}' },
    q: 'Dertig schepen doen dezelfde proef met een echte besparing van 2 t, met 15 noon reports per coating. Hoe sterk lijken hun p-waarden op elkaar?',
    tries: ['Neem 60 noon reports per coating. Wordt de dans rustiger?', 'Neem het effect helemaal weg. Hoeveel van de 30 proeven melden toch nog iets?', 'Stel dat de leverancier je alleen de blauwe proeven laat zien. Wat zou je dan geloven?'],
    find: 'Een p-waarde is geen vaste eigenschap van een effect. Ze is een trekking uit een verdeling. Met 15 noon reports per coating vindt minder dan de helft van de proeven deze echte besparing, en de andere melden “niets”. Dat betekent niet dat de proeven elkaar tegenspreken. Een proef met genoeg power brengt de dans tot rust, en een proef herhalen leert je meer dan naar één p-waarde van 0,049 staren.'
  }
});
