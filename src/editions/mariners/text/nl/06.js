'use strict';
merge(LANG.nl.exp, {
  '6.1': {
    lead: 'Eén kraan werkt een klein feederschip af. Hoe langer het langs de kade ligt, hoe meer containers er verplaatst worden. Pak de twee blauwe handvatten vast en leg de lijn zo goed mogelijk door de punten. Vraag het daarna aan de computer. (De getallen zijn verzonnen.)',
    params: { n: 'Aantal havenbezoeken' },
    acts: { far: 'Voeg een vreemd bezoek toe of haal het weg', again: 'Neem andere bezoeken' },
    reads: { line: 'Jouw lijn: containers =' },
    lab: { x: 'Tijd langs de kade (h)', y: 'Verplaatste containers', len: 'uren', pt: '{x} h, {y} containers', left: 'Linkerhandvat, bij {v} containers', right: 'Rechterhandvat, bij {v} containers' },
    q: 'Eén schip lag 39,5 uur langs de kade met een kapotte kraan, en er werden maar 40 containers verplaatst. Wat doet de beste lijn?',
    o: ['Ze negeert dit bezoek', 'Ze buigt naar dit bezoek toe', 'Ze schuift omhoog'],
    why: 'Het residu van dat bezoek is groot, en het telt als kwadraat. De lijn kan het totaal sterk verlagen door eraan toe te geven.',
    tries: ['Hoe dicht kom je op het oog bij het minimum?', 'Toon de beste lijn en verschuif dan één handvat een beetje. Kun je een lijn vinden met een kleiner totaal?', 'Voeg het vreemde bezoek toe en toon opnieuw de beste lijn. Wat gebeurt er met de helling? En met 20 bezoeken in plaats van 8?']
  },
  '6.2': {
    params: { b1: 'Ware helling (containers per uur)', sd: 'Ruis rond de lijn (containers)', n: 'Aantal havenbezoeken' },
    acts: { again: 'Neem andere bezoeken' },
    lab: { x: 'Tijd langs de kade (h)', y: 'Verplaatste containers', pt: '{x} h, {y} containers', say: { slope: 'De helling: elk extra uur langs de kade gaat gemiddeld samen met {b} containers meer. Dit is het effect, met zijn eenheid.', int: 'Het intercept: de lijn voorspelt {a} containers voor een schip dat 0 uur blijft. Geen enkel schip doet dat. Een negatief getal past hier bij de tijd die verloren gaat aan afmeren, sjorren en papierwerk voor de eerste container beweegt.', se: 'De standaardfout van de helling is {se}. Met andere bezoeken zou de helling een beetje anders uitvallen, ergens tussen {lo} en {hi} (95%-interval).', s: 'De typische afstand tussen een bezoek en de lijn: {s} containers. De band toont aan weerszijden één residuele standaardfout.', r2: 'R² is {r}: het deel van de variatie in het aantal containers dat verdwijnt als je het gemiddelde (streepjes) vervangt door de lijn.' } },
    why: 'De helling hoort bij de kraan, de ruis bij de spreiding rond de lijn. Meer ruis maakt de standaardfout groter, niet de helling zelf.',
    tries: ['Druk één keer op elk getal in de tabel. Welk zou je in je rapport aan het kantoor zetten?', 'Verhoog de ruis van 40 naar 150. Welke getallen veranderen, en welke blijven ongeveer gelijk?', 'Zet de ware helling op 0 en neem een paar keer andere bezoeken. Hoe groot wordt de helling door toeval?', 'Ga van 20 naar 250 bezoeken. Wat gebeurt er met de standaardfout, en wat met R²?'],
    find: 'Van al deze getallen telt de helling met haar interval het meest: ze zegt hoeveel y met x verandert, in echte eenheden. De standaardfout vertelt hoe precies je haar kent, en t en p zeggen of je haar van nul kunt onderscheiden. R² zegt hoe dicht de punten bij de lijn liggen, dus dat hangt af van de ruis en nauwelijks van het aantal bezoeken. Het intercept betekent alleen iets als x = 0 mogelijk is, zoals in het volgende experiment.'
  },
  '6.3': {
    tab: 'Kalibratie',
    title: 'Boven het gekalibreerde niveau: stilte',
    lead: 'Een niveausensor in een tank zet de hoogte van de vloeistof om in een stroom, vanaf 4 mA. Je hebt de tank tot zeven bekende niveaus gevuld, telkens twee keer, en nu lees je een onbekend niveau van de lijn af. Het gekleurde deel is het bereik van je kalibratie. (Een verzonnen sensor.)',
    params: { c: 'Waar niveau in de tank (m)', world: 'Wat de sensor boven 12 m doet', sd: 'Meetfout (mA)' },
    opts: { world: { flat: 'Raakt verzadigd' } },
    reads: { a: 'Stroom bij het onbekende niveau', true: 'Waar niveau', in: 'Vergeleken met de kalibratie' },
    lab: { x: 'Niveau (m)', y: 'Stroom (mA)', std: 'Kalibratie bij {c} m: {a} mA', kstd: 'kalibratie', kest: 'jouw onbekende niveau', ktrue: 'het niveau, in werkelijkheid', kcurve: 'wat de sensor echt doet' },
    q: 'De sensor geeft meer stroom dan bij je hoogste gekalibreerde niveau. Wat doe je?',
    o: ['De lijn doortrekken en het niveau aflezen', 'Het niveau op een andere manier meten, bijvoorbeeld door te peilen', 'Het hoogste gekalibreerde niveau rapporteren'],
    why: 'Je kalibratie zegt niets over dat gebied. Een tweede methode hangt niet van de lijn af.',
    tries: ['Lees een paar niveaus onder 12 m af. Hoe ver zit je naast de waarheid?', 'Neem nu een niveau van 25 m, voor beide soorten sensor. Kun je aan de gegevens zien met welke van de twee je te maken hebt?', 'Wat is hier het intercept? Is dat getal zinloos, zoals bij de containers?'],
    find: 'Binnen het bereik van de kalibratie maakt de lijn zonder moeite van een stroom een niveau. Erboven geven twee verschillende werelden je dezelfde kalibratie en totaal verschillende antwoorden, en niets in je gegevens vertelt je in welke je leeft. Meet dus op een andere manier, of breid de kalibratie uit. Het intercept betekent hier wel iets: 4 mA is het signaal van een lege tank. En omdat een gezonde sensor nooit 0 mA geeft, verraadt een gebroken draad zich meteen.'
  },
  '6.5': {
    tab: 'Grootte en vermogen',
    title: 'Van sloep tot bulkcarrier, langs één lijn',
    lead: 'Het vermogen dat 60 gesimuleerde schepen nodig hebben voor dezelfde snelheid van 12 knopen, van 10 tot 100 000 ton waterverplaatsing. Op de ruwe schaal kruipen ze bijna allemaal in een hoekje.',
    acts: { again: 'Meet andere schepen' },
    reads: { dbl: 'Dubbele waterverplaatsing: vermogen', neg: 'Voorspeld vermogen voor een schip van 0 t' },
    lab: { x: 'Waterverplaatsing (t)', xl: 'Waterverplaatsing (t, logaritmische schaal)', y: 'Vermogen bij 12 knopen (kW)', yl: 'Vermogen bij 12 knopen (kW, logaritmische schaal)', pt: '{m} t: {r} kW', neg: 'onder nul voor sommige schepen' },
    q: 'Een schip wordt twee keer zo zwaar en houdt zijn snelheid. Wat gebeurt er, bij een exponent van 0,65, met het vermogen dat het nodig heeft?',
    o: ['Die verdubbelt', 'Het stijgt met ongeveer 57%', 'Het stijgt met 65%'],
    why: 'Twee tot de macht 0,65 is ongeveer 1,57. Grotere schepen hebben meer vermogen nodig, maar minder per ton.',
    tries: ['Bekijk de residuen op de gewone schaal. Welke twee problemen uit het vorige experiment herken je?', 'Schakel over op log-logassen. Wat gebeurt er met de kromme, en wat met de kegel?', 'Zet de ware exponent op 1. Zou er dan nog een reden zijn om grote schepen te bouwen?'],
    find: 'Op de ruwe schaal is een rechte lijn het verkeerde model: het verband buigt, en de spreiding groeit met de grootte van het schip. Na het nemen van logaritmen op beide assen verdwijnen de twee problemen tegelijk. De helling van de nieuwe lijn is de exponent. Scheepsbouwers gebruiken voor dit verband al lang een exponent van twee derde, in de Admiraliteitsformule, omdat het natte oppervlak van een romp trager groeit dan zijn volume. Een exponent onder 1 betekent dat een ton op een groot schip goedkoper reist dan een ton op een klein. De schroefwet, met haar exponent van ongeveer 3 voor de snelheid, vind je op dezelfde manier.'
  },
  '6.6': {
    title: 'Het schip stilhouden',
    lead: 'Golven kosten vermogen, en grootte ook. Jammer genoeg voeren in jouw gegevens de grotere schepen ook door de hogere golven. Wat is het effect van de golven zelf?',
    params: { r: 'Correlatie tussen golven en waterverplaatsing', b: 'Waar effect van de golven', z: 'Waar effect van de waterverplaatsing', inc: 'Waterverplaatsing in het model', n: 'Aantal reizen' },
    acts: { again: 'Neem andere reizen' },
    reads: { true: 'Waar effect van de golven', one: 'Schatting zonder waterverplaatsing', two: 'Schatting met waterverplaatsing', size: 'Geschat effect van de waterverplaatsing' },
    lab: { x: 'Golfhoogte (gestandaardiseerd)', y: 'Vermogen (× 100 kW)', yadj: 'Vermogen, bij een vaste waterverplaatsing van 50 000 t', bx: 'Geschat effect van de golven', without: 'zonder waterverplaatsing', with: 'met waterverplaatsing', small: 'kleine schepen', large: 'grote schepen' },
    q: 'Grotere schepen kwamen hogere golven tegen en hebben ook meer vermogen nodig. Je laat de waterverplaatsing uit het model. Wat gebeurt er met het effect van de golven?',
    why: 'Een deel van wat de waterverplaatsing doet, wordt aan de golven toegeschreven, omdat de twee samengaan.',
    tries: ['Kijk naar de kleuren in de linkergrafiek en zet dan de waterverplaatsing in het model. Wat zie je gebeuren?', 'Zet het ware effect van de golven op 0. Wat zou je zonder de waterverplaatsing gerapporteerd hebben?', 'Zet de correlatie op 0. Is het eenvoudige model nu fout? Vergelijk de twee intervallen.', 'Verhoog de correlatie naar 0,9. Welke prijs betaalt het interval van het betere model?'],
    find: 'In een model met verschillende voorspellers is een coëfficiënt het effect van een ervan terwijl de andere gelijk blijven. Dat corrigeert voor een verstorende variabele (module 3), zolang je die gemeten hebt en in het model zet. Zelfs zonder enige correlatie loont het om de waterverplaatsing op te nemen: ze verklaart een deel van de ruis, en het interval wordt smaller. Als de voorspellers sterk gecorreleerd zijn, kunnen de gegevens ze nauwelijks uit elkaar houden en worden de intervallen breed. Alleen een experiment, waarin het toeval beslist wie wat krijgt, beschermt je tegen verstorende variabelen waaraan je niet gedacht hebt, en niemand kan golven door loting toewijzen.'
  },
  '6.7': {
    title: 'Van vissersboot tot supertanker in één regel code',
    lead: 'Je past een model aan op schepen tot 1 000 ton. Dan vraag je R hoeveel vermogen een supertanker van 400 000 ton nodig heeft voor 12 knopen. R aarzelt geen moment. (Beide assen zijn logaritmisch, dus een rechte lijn op de ruwe schaal verschijnt als een kromme. De getallen zijn verzonnen.)',
    params: { top: 'Grootste schip in je gegevens (t)', at: 'Waterverplaatsing waarvoor je voorspelt (t)', world: 'De echte wet, boven 1 000 t' },
    acts: { again: 'Meet andere schepen' },
    reads: { in: 'Deze waterverplaatsing is' },
    lab: { x: 'Waterverplaatsing (logaritmische schaal)', y: 'Vermogen bij 12 knopen (kW, logaritmische schaal)', outside: '{k} keer je grootste schip' },
    q: 'Je model heeft een R² van 0,95. Hoeveel zegt dat over zijn voorspelling voor een supertanker?',
    why: 'R² beschrijft hoe goed het model binnen je gegevens past. Geen enkel schip in je gegevens komt in de buurt van een supertanker.',
    tries: ['Voorspel voor 500 t, dan voor 1 000 t, enzovoort. Waar gaat de rechte lijn de mist in?', 'Neem het betere model, de lijn op logschaal. Wat als de echte wet boven 1 000 t buigt? Hadden je gegevens je kunnen waarschuwen?', 'Pas je model aan op schepen tot maar 50 t. Hoe goed doet het het bij 500 t?']
  }
});
