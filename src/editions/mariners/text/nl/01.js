'use strict';
merge(LANG.nl.exp, {
  '1.1': {
    title: 'Eén rivier, veel steekproeven',
    lead: 'Je wilt weten hoelang een opvaart gemiddeld duurt, van het loodsstation tot de ligplaats. Je kunt niet elk schip timen, dus noteer je er een paar. (De rivier in de cursus telt 20 000 opvaarten. Deze heeft er 300, zodat je ze allemaal kunt zien. Grotere schepen doen er hier langer over, dus een groot schip in de tekening is een trage opvaart.)',
    params: { n: 'Opvaarten per steekproef' },
    acts: { again: 'Neem een nieuwe steekproef' },
    reads: { pop: 'Gemiddelde van alle opvaarten', cur: 'Gemiddelde van deze steekproef', off: 'Deze steekproef zit ernaast met', range: 'Steekproeven tot nu toe, laagste tot hoogste' },
    lab: { x: 'Gemiddelde duur (min)', lake: 'alle opvaarten', catch: 'deze steekproef', earlier: 'eerdere steekproeven', fish: 'Opvaart van {v} min' },
    q: 'Je neemt twee steekproeven, telkens met 30 opvaarten. Zijn de twee gemiddelden gelijk?',
    o: ['Ja, het is dezelfde rivier', 'Bijna nooit', 'Alleen als de steekproeven aselect zijn'],
    why: 'Het verkeer blijft hetzelfde, maar in elke steekproef zitten andere schepen. Aselect trekken voorkomt dat niet: het maakt de verschillen juist voorspelbaar.',
    tries: ['Neem tien steekproeven van 3 opvaarten. Zet de grootte dan op 60 en neem er nog tien. Wat gebeurt er met de spreiding van de streepjes?', 'Zoek een steekproef van 5 opvaarten die er meer dan 40 minuten naast zit. Had je dat geweten zonder de hele rivier te zien?'],
    find: 'Het gemiddelde van alle opvaarten is een parameter: één vast getal, dat je nooit te zien krijgt. Het gemiddelde van een steekproef is een statistiek: dat ken je, maar een andere steekproef geeft een ander getal. Die variatie tussen steekproeven is geen fout van jou. Ze is er telkens als je met een steekproef werkt, of die nu uit opvaarten, noon reports of flesjes smeerolie bestaat, en grotere steekproeven maken ze kleiner.'
  },
  '1.2': {
    title: 'Duizend notitieboekjes',
    lead: 'In werkelijkheid doe je je studie één keer. Hier kun je ze duizend keer doen, het gemiddelde van elke steekproef opschrijven en naar de verzameling gemiddelden kijken.',
    params: { shape: 'Vorm van het verkeer', sd: 'Spreiding van de opvaarten, σ (min)', n: 'Opvaarten per steekproef, n' },
    acts: { one: '1 steekproef', hundred: '100 steekproeven', thousand: '1000 steekproeven' },
    reads: { trips: 'Steekproeven tot nu toe', sdl: 'Spreiding van de opvaarten (SD)' },
    lab: { x: 'Duur (min)', top: 'Alle opvaarten, met je laatste steekproef', bottom: 'Het gemiddelde van elke steekproef', bar: '{k} steekproeven met een gemiddelde van {a} tot {b} min' },
    q: 'Je wilt dat de gemiddelden half zoveel spreiden. Hoeveel meer opvaarten heb je per steekproef nodig?',
    o: ['Twee keer zoveel', 'Vier keer zoveel', 'Dat hangt af van de vorm van het verkeer'],
    why: 'De steekproefgrootte staat onder een wortel. De spreiding halveren kost vier keer zoveel opvaarten, hoe het verkeer er ook uitziet.',
    tries: ['Neem 1000 steekproeven met n = 10, dan met n = 30 en met n = 100. Hoeveel preciezer word je van tien keer zoveel werk?', 'Breng de spreiding van de opvaarten terug van 60 naar 30 minuten, zoals op een rivier zonder sluizen. Voor je kijkt: wordt de onderste grafiek breder of smaller?', 'Welke steekproefgrootte geeft een standaardfout van ongeveer 6 minuten?', 'Kies het verkeer met twee pieken (sommige schepen varen meteen door, andere wachten op het tij) en n = 1. Verhoog n dan naar 2, 5 en 30. Wanneer verdwijnen de twee pieken uit de onderste grafiek?'],
    find: 'Twee verschillende vragen, twee verschillende getallen. De standaardafwijking zegt hoeveel de opvaarten onderling verschillen, en ze wordt niet kleiner als je er meer noteert. Wie één schip moet ontvangen, heeft dat getal nodig. De standaardfout zegt hoeveel je gemiddelde van steekproef tot steekproef zou verschillen, en ze is gelijk aan σ/√n. Al die verzamelingen gemiddelden liggen rond het ware gemiddelde: een eerlijke steekproef is zuiver, ook als ze mis is. De simulatie en de formule zijn het eens, en daarom mag je de formule vertrouwen als je maar één studie kunt betalen. De gemiddelden vormen bovendien een klokvorm, ook als het verkeer dat niet doet.'
  },
  '1.3': {
    title: 'Meer schepen herstellen het net niet',
    lead: 'In de ene steekproef heeft elke opvaart dezelfde kans. De andere komt van de schepen die je op AIS ziet, zodat grote schepen er vaker in zitten dan kleine, en op deze rivier doen grote schepen er langer over. Beide steekproeven blijven groeien.',
    params: { k: 'Hoe sterk de tweede steekproef grote schepen bevoordeelt', n: 'Genoteerde opvaarten tot nu toe' },
    acts: { again: 'Begin twee nieuwe steekproeven' },
    reads: { fair: 'Eerlijke steekproef', sel: 'Selectieve steekproef', bias: 'Vertekening van de selectieve steekproef' },
    lab: { x: 'Genoteerde opvaarten (logaritmische schaal)', y: 'Geschatte gemiddelde duur (min)', fair: 'eerlijke steekproef', sel: 'selectief' },
    q: 'De selectieve steekproef telt 50 opvaarten en haar gemiddelde is te hoog. Wat gebeurt er na 5000 opvaarten?',
    why: 'Meer opvaarten maken de schatting stabiel. Ze maken haar niet juist, want elke extra opvaart gaat door dezelfde filter.',
    tries: ['Zet de voorkeur op 0. De twee steekproeven zouden nu hetzelfde verhaal moeten vertellen.', 'Zet ze op 0,3 en vergelijk de steekproeven bij 10 opvaarten, en dan bij 5000. Bij welke grootte zou je de vertekening nog voor toeval kunnen houden?'],
    find: 'Meer gegevens verminderen de ruis en laten de vertekening ongemoeid. De selectieve steekproef wordt zelfs gevaarlijker naarmate ze groeit: de schatting ziet er steeds zekerder uit, rond de verkeerde waarde. AIS is zo’n filter, want veel kleine vaartuigen hoeven het niet aan boord te hebben. Een databank van ongevallen is er ook een: een studie over de jaren 2005 tot 2009 schatte dat ongeveer de helft van alle scheepsongevallen nooit gemeld was. Een vlag met veel ongevallen in de databank heeft misschien gevaarlijke schepen, of eerlijke kapiteins. De remedie is een betere steekproef en geen grotere.'
  },
  '1.4': {
    title: 'Twee manieren om je positie te missen',
    lead: 'Je schip ligt langs de kade, op een positie die exact bekend is. Het plaatsbepalingssysteem geeft de ene positie na de andere. Het midden van de roos is de ware positie, elke stip is één bepaling en elke ring staat voor 10 meter.',
    params: { bias: 'Systematische fout (ringen), naar het oosten en naar het noorden', sd: 'Toevallige fout (ringen)', n: 'Aantal plaatsbepalingen' },
    acts: { again: 'Neem nieuwe bepalingen' },
    reads: { verdict: 'Dit systeem is', off: 'Gemiddelde, afstand tot de waarheid (ringen)', spread: 'Spreiding van de bepalingen (ringen)' },
    lab: { shot: 'één bepaling' },
    q: 'Een systeem is precies en onjuist. Welke remedie werkt?',
    o: ['Meer bepalingen nemen', 'Vergelijken met een andere methode', 'Beide werken even goed'],
    why: 'Herhaling middelt de toevallige fout uit. Een systematische fout is telkens dezelfde en overleeft dus elk aantal herhalingen. Je vindt ze alleen als je vergelijkt met iets anders, zoals een peiling.',
    tries: ['Maak de vier combinaties: precies of niet, juist of niet.', 'Neem een grote spreiding zonder systematische fout en ga van 5 naar 200 bepalingen. Wat doet het gemiddelde?', 'Voeg nu een systematische fout van 1,8 ringen toe en doe hetzelfde.'],
    find: 'Precisie gaat over de spreiding van de bepalingen, juistheid over de afstand tussen hun gemiddelde en de ware positie. De twee staan los van elkaar. Meer bepalingen brengen het gemiddelde van een onprecies systeem dichter bij de waarheid, maar ze corrigeren nooit een systematische fout. Als je een WGS84-positie zonder correctie uitzet op een papieren kaart met een ander datum, kun je er meer dan 150 meter naast zitten, ook al zijn al je bepalingen het met elkaar eens. Hetzelfde geldt voor een manometer die niemand gekalibreerd heeft. Een kleine standaardfout zegt dus alleen iets over de precisie. (Hier noemen we een systeem precies als de spreiding hoogstens één ring is, en juist als het gemiddelde hoogstens één ring van het midden ligt. In je eigen werk bepaal jij die grens.)'
  }
});
