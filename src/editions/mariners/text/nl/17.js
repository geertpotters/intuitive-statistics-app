'use strict';
merge(LANG.nl.exp, {
  '17.1': {
    lead: 'Drie sensoren in de machinekamer, gevolgd tijdens de zes uren van een manoeuvre. Voor een computer kan groeperen wat op elkaar lijkt, moet iemand zeggen wat “op elkaar lijken” betekent. Die iemand ben jij.',
    lab: { x: 'Uur', y: 'Meetwaarde' },
    q: 'B reageert precies zoals A, maar op een veel hoger niveau. C heeft ongeveer hetzelfde niveau als A, en reageert omgekeerd. Welke sensor lijkt het meest op A?',
    why: 'Vraag je welke sensoren ongeveer dezelfde waarde geven, dan telt het niveau. Vraag je welke sensoren samen reageren, dan telt de vorm.',
    tries: ['Wissel tussen niveau en vorm. Welk paar ligt telkens het dichtst bij elkaar?', 'Blijf bij het niveau, en verlaag B stap voor stap. Vanaf waar verkiest A sensor B boven sensor C?', 'Vergelijk de vorm, en zet de respons van C op 0,25: bijna vlak, maar in de maat met A. Hoe ver liggen ze nu uit elkaar?', 'Zou je het niveau of de vorm gebruiken voor schepen met een vergelijkbaar dagverbruik? En voor sensoren die op hetzelfde defect reageren?'],
    find: 'De afstand in rechte lijn vergelijkt niveaus, dus ze koppelt A aan C. De correlatieafstand kijkt alleen naar stijgen en dalen, dus ze zet A en B op afstand 0 en C aan het andere uiteinde, op 2. Geen van beide is goed of fout. De vergissing is de software te laten kiezen, want die neemt altijd de rechte lijn en zegt dat nooit. Merk op dat de correlatie ook de grootte van de reactie negeert: een sensor die nauwelijks beweegt, kan op afstand 0 liggen van een die veel beweegt.'
  },
  '17.2': {
    opts: { data: { iris: 'Schepen' } },
    q: 'De 150 schepen van experiment 11.2 behoren tot drie types. Je vraagt k-means om drie groepen, zonder de namen te tonen. Worden de groepen de types?',
    o: ['Ja, precies', 'Eén type perfect, de andere twee door elkaar', 'Helemaal niet'],
    why: 'De containerschepen liggen apart. Tussen de bulkcarriers en de tankers is er geen kloof, dus k-means snijdt de wolk in twee compacte helften.',
    tries: ['Speel de schepen stap voor stap af. Wanneer houden de centra op met bewegen?', 'Neem de grote groep met twee kleine, en speel tien keer vanaf nieuwe centra. Kom je altijd op dezelfde plaats uit?', 'Kijk naar de drie lange banden, zoals het verkeer in drie rijstroken. Wat maakt k-means daarvan, en waarom?', 'Vraag vijf groepen waar er drie zijn. Protesteert k-means?']
  },
  '17.3': {
    lead: 'Vijftien oliestalen, op één ochtend genomen van het water en de kades van een haven, elk getest op zes markerstoffen. Drijft er één lozing rond, of zijn het er meer? Bouw een boom: verbind de twee die het dichtst bij elkaar liggen, dan de volgende twee, tot alles samenhangt. (Verzonnen getallen.)',
    params: { sd: 'Ruis binnen één olie (mg/kg)' },
    acts: { again: 'Andere stalen nemen' },
    reads: { ok: 'Overeenkomst met de echte bronnen (1 = perfect)' },
    lab: { low: 'Nummer van het staal, en zijn echte bron' },
    q: 'Twee stalen staan onderaan de boom naast elkaar. Lijken ze op elkaar?',
    tries: ['Draai de takken een paar keer om. Wat verandert er, en wat blijft hetzelfde?', 'Snij de boom in 2, 3 en 5 groepen. Welke snede zou je verdedigen tegenover de havenkapitein?', 'Verhoog de ruis tot 6 of meer. Krijg je nog altijd een nette boom? Toont hij nog de bronnen?', 'Behoud die ruis, en kies de dichtste leden. Wat gebeurt er met de groepsgroottes?'],
    find: 'Met weinig ruis scheiden lange takken drie groepen, en vindt elke methode de drie oliën. Naar die lange verticale stukken moet je zoeken. Verhoog de ruis, en je krijgt nog altijd een boom met takken en groepen, maar ze volgen de bronnen niet meer: een boom ziet er altijd overtuigend uit. De dichtste leden geven dan één grote groep en een paar achterblijvers, want één brug van punten volstaat om twee groepen te verbinden. Hangt je conclusie af van de methode, zeg dat dan, en vertrouw ze niet te veel. (In een echte zaak is de vergelijking werk voor een forensisch labo.)'
  },
  '17.4': {
    find: 'Liggen de groepen ver uit elkaar, dan vinden beide methoden het juiste aantal. In één wolk zonder structuur kiest de silhouet nog altijd een aantal groepen, en zegt alleen de gap-statistiek één. Daarom moet je die vraag eerst stellen. Schuif de groepen dichter bij elkaar, en de gap-statistiek wordt voorzichtig: ze zegt één voor jij dat zou doen. Geen van beide kent het scheepsregister. Voor de 150 schepen van experiment 11.2 zegt de silhouet twee, terwijl het register drie types telt, om redenen die deze vier metingen niet tonen.'
  },
  '17.5': {
    opts: { data: { iris: 'Schepen' } },
    lab: { real: { iris: '3 types' } },
    why: 'Toevalsgroepen komen zelden terug, dus stabiliteit is een goed teken. Maar het verschil tussen twee dataloggers komt ook elke keer terug.',
    tries: ['Doe het 50 keer voor de schepen met 2 groepen, en daarna met 3.', 'Vraag om 5 groepen schepen. Welk deel van het beeld verandert van keer tot keer?', 'Neem nu de wolk zonder groepen. Hoe stabiel zijn groepen die niet bestaan?', 'Neem een paar keer een andere wolk, met 2 tot 6 groepen. Wat is de beste overeenkomst die je uit niets kunt halen?'],
    find: 'Twee groepen schepen komen elke keer identiek terug, en drie bijna (boven 0,9), hoewel de derde groep de types van het register niet volgt. Met meer groepen daalt de overeenkomst, want de sneden lopen door het midden van een wolk. In een wolk zonder groepen is de overeenkomst meestal veel lager, maar niet nul, en af en toe vrij hoog. Stabiliteit is dus noodzakelijk en niet voldoende. Ze zegt je dat je dezelfde groepen zou vinden in gegevens die op dezelfde manier zijn verzameld. Of ze iets betekenen, is een vraag voor nieuwe gegevens.'
  },
  '17.6': {
    title: 'Het defect dat er niet was',
    lead: 'Tweehonderd motoren, vijftig sensorkanalen, en niets dan ruis. Je clustert de motoren in twee groepen, en toetst dan elk kanaal op een verschil tussen de groepen, met een degelijke correctie voor meervoudig toetsen. Hoeveel symptomen van het “nieuwe defect” vind je?',
    params: { test: 'Welke kanalen toets je?', d: 'Echt verschil tussen twee soorten motoren, in 10 van de kanalen (SD)' },
    opts: { test: { same: 'De kanalen die de groepen maakten', other: 'Andere kanalen' } },
    acts: { again: 'Neem andere motoren' },
    reads: { hit: 'Gevonden symptomen', true: 'Echte symptomen daaronder', n: 'Getoetste kanalen' },
    lab: { gene: 'Kanaal', best: 'Meetwaarde van kanaal {j}' },
    q: 'Er zit helemaal geen structuur in deze gegevens. Hoeveel van de 50 kanalen verschillen na de correctie significant tussen de twee groepen?',
    why: 'De groepen zijn gemaakt om net in deze kanalen zoveel mogelijk te verschillen. Natuurlijk verschillen ze dan.',
    tries: ['Neem een paar keer andere motoren. Hoeveel symptomen vind je telkens, en hoe klein is de kleinste p?', 'Toets nu de kanalen die geen rol speelden bij het maken van de groepen. Wat blijft er over?', 'Maak twee echte soorten motoren, met een echt verschil van 1 SD. Overleven ze de eerlijke toets?', 'En een echt verschil van 0,5 SD? Wat vertellen beide aanpakken je?'],
    find: 'Met zuivere ruis vind je zo’n vijftien tot twintig “symptomen”, met heel kleine p-waarden. De t-toets vraagt hoe verrassend het verschil zou zijn als de groepen waren gevormd zonder naar de gegevens te kijken, maar ze zijn net gevormd door te kijken. Geen correctie voor meervoudig toetsen herstelt dat. Toets op kanalen die de groepen niet hebben gemaakt, en het defect verdwijnt, zoals het hoort. Een echt verschil overleeft die toets als het groot genoeg is. Nog beter is een ander soort bewijs: open de motor en kijk.'
  }
});
