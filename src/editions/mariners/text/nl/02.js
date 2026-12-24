'use strict';
merge(LANG.nl.exp, {
  '2.1': {
    lead: 'Elke stip is het brandstofverbruik van één dag, zoals het in een noon report staat, op een meetlat geplaatst. Sleep een dag naar een andere plaats (of selecteer hem en gebruik de pijltjestoetsen) en kijk wat het gemiddelde en de mediaan doen.',
    params: { sp: 'Schip', n: 'Aantal noon reports' },
    opts: { sp: { sym: 'Een lijnschip, elke dag dezelfde snelheid', tail: 'Een schip in de wilde vaart, soms gehaast' } },
    acts: { twig: 'Maak of herstel een tikfout', again: 'Neem andere noon reports' },
    lab: { x: 'Brandstofverbruik (t per dag)', leaf: 'Een dag met {v} t' },
    q: 'Iemand tikt 320 in plaats van 32 in één noon report. Welke centrummaat verschuift het meest?',
    why: 'Het gemiddelde is het punt waar de meetlat in evenwicht is, dus een gewicht ver van het midden trekt hard. De mediaan vraagt alleen welke dag in het midden van de rij staat.',
    tries: ['Sleep de dorstigste dag verder naar rechts. Wanneer merkt de mediaan dat?', 'Vergelijk de twee schepen met 41 noon reports. Bij welk schip gaan het gemiddelde en de mediaan uit elkaar?', 'Maak de tikfout en vergelijk de vier getallen voor en na. Welke twee bewegen nauwelijks?'],
    find: 'Het gemiddelde gebruikt de grootte van elke waarde, de mediaan alleen de volgorde. Dat maakt de mediaan (en de interkwartielafstand) robuust, en het gemiddelde (en de standaardafwijking) gevoelig voor extreme waarden. De kloof tussen gemiddelde en mediaan is op zich al nuttig: een gemiddelde ver boven de mediaan wijst op een staart rechts, een gemiddelde ver eronder op een staart links. Rapporteer voor een scheve variabele, zoals een vertraging of een hersteltijd, de mediaan met de interkwartielafstand.'
  },
  '2.2': {
    title: 'Tonnen in het kwadraat',
    lead: 'Hoe ver liggen deze dagen van hun gemiddelde? Elke afstand is getekend als een echt vierkant. Sleep een dag en kijk welke vierkanten groeien.',
    params: { n: 'Aantal noon reports' },
    acts: { again: 'Neem andere noon reports' },
    reads: { dev: 'Afwijkingen van het gemiddelde (t)' },
    lab: { x: 'Brandstofverbruik (t per dag)', mean: 'gemiddelde {m} t', leaf: 'Een dag met {v} t', sq: 'gekwadrateerde afwijking van één dag' },
    q: 'De ene dag ligt twee keer zo ver van het gemiddelde als de andere. Hoeveel meer draagt hij bij aan de variantie?',
    tries: ['Probeer de som van de afwijkingen iets anders dan nul te maken.', 'Zet alle dagen dicht bij elkaar en sleep er dan een ver weg. Welk deel van de totale oppervlakte hoort bij die ene dag?', 'Wat is de eenheid van de variantie? Heeft iemand ooit zo’n eenheid gebunkerd?'],
    find: 'Afwijkingen boven en onder het gemiddelde heffen elkaar altijd op, want het gemiddelde is het evenwichtspunt. Kwadraten heffen elkaar niet op, en ze laten verre dagen zwaar wegen. De variantie is het gemiddelde kwadraat (met n − 1 onder de streep, zie het volgende experiment), in vierkante tonnen. De wortel ervan brengt je terug naar tonnen: de standaardafwijking, ruwweg de typische afstand tussen een dag en het gemiddelde.'
  },
  '2.3': {
    title: 'De ontbrekende dag',
    lead: 'De ware variantie van het dagverbruik van dit schip is 16 t². Neem veel kleine steekproeven van noon reports, bereken de variantie van elke steekproef op twee manieren en kijk waar de gemiddelden uitkomen.',
    params: { n: 'Noon reports per steekproef, n' },
    lab: { y: 'Gemiddelde schatting van de variantie (t²)' },
    why: 'Je meet de afstanden tot het gemiddelde van de steekproef zelf, en geen enkel ander punt ligt dichter bij deze dagen. De afstanden tot het ware gemiddelde zouden iets groter zijn.',
    tries: ['Neem 1000 steekproeven van 2 dagen, en dan van 30. Waar doet de correctie ertoe?', 'Vergelijk het tekort bij n = 5 met de uitlezing. Kun je de regel raden?'],
    find: 'Delen door n geeft een variantie die te klein is, gemiddeld met een fractie 1/n. De reden is dat het steekproefgemiddelde aan de steekproef is aangepast. Delen door n − 1 herstelt precies dat. Met 2 noon reports verdubbelt de correctie de uitkomst, met 50 merk je er nauwelijks iets van. R deelt altijd door n − 1.'
  },
  '2.4': {
    lead: 'Drie maten voor de spreiding van hetzelfde schip: de spreidingsbreedte, de standaardafwijking en de interkwartielafstand. Je verzamelt steeds meer noon reports, terwijl het schip en zijn dienst niet veranderen.',
    params: { n: 'Aantal noon reports', out: 'Tikfouten van 320 t' },
    acts: { again: 'Neem andere noon reports' },
    lab: { x: 'Aantal noon reports (logaritmische schaal)', y: 'Spreiding (t)' },
    q: 'Je leest 1000 noon reports in plaats van 10, van hetzelfde schip. Wat gebeurt er met de spreidingsbreedte?',
    why: 'De spreidingsbreedte steunt op de twee meest extreme dagen. Hoe meer dagen je verzamelt, hoe groter de kans dat je een uitzonderlijke storm of een uitzonderlijke windstilte tegenkomt.',
    tries: ['Herhaal de trekking een paar keer. Welke van de drie lijnen is het rustigst zodra je 100 dagen hebt?', 'Voeg één tikfout toe aan 50 noon reports, en dan aan 1000. Welke maat lijdt het meest, en welke trekt er zich niets van aan?', 'Hoeveel tikfouten heb je bij 10 noon reports nodig voor de interkwartielafstand bezwijkt?'],
    find: 'De spreidingsbreedte hangt van maar twee waarden af, en ze kruipt omhoog met de grootte van je steekproef terwijl het schip hetzelfde blijft. De standaardafwijking komt tot rust, maar een paar extreme waarden blazen haar op. De interkwartielafstand beschrijft de middelste helft van de gegevens en merkt extremen nauwelijks op, tot die ongeveer een kwart van de steekproef uitmaken.'
  },
  '2.5': {
    find: 'Een boxplot is uitstekend om groepen te vergelijken, maar hij toont vijf getallen en geen vorm. Bij twee pieken kan zijn mediaan zelfs een plaats aanduiden waar geen gegevens liggen. Het histogram en de vioolplot tonen de pieken wel. Het aantal klassen doet ertoe: te weinig verbergt de structuur, te veel maakt van toeval structuur. Probeer er dus een paar. Twee pieken betekenen vaak dat je steekproef twee populaties bevat, zoals dagen op zee en dagen voor anker.'
  },
  '2.7': {
    title: 'Een paar heel grote lozingen',
    lead: 'De omvang van 500 gesimuleerde olielozingen in één gebied. De meeste zijn klein, zoals een slang die lekte tijdens het bunkeren, en een paar zijn enorm. Wat is hier een typische lozing?',
    opts: { scale: { raw: 'Ruw volume' } },
    acts: { again: 'Trek andere lozingen' },
    reads: { below: 'Lozingen onder het gemiddelde', top: 'Aandeel van alle olie dat uit de 25 grootste lozingen komt' },
    lab: { x: 'Volume van de lozing (liter)', xlog: 'log10 van het volume' },
    q: 'Hoeveel van de lozingen liggen op de ruwe schaal onder het gemiddelde?',
    why: 'Een handvol heel grote lozingen trekt het gemiddelde omhoog, weg van de gewone. De helft van de lozingen ligt per definitie onder de mediaan, maar veel meer dan de helft ligt onder het gemiddelde.',
    tries: ['Schakel over op de logschaal. Wat gebeurt er met de afstand tussen gemiddelde en mediaan?', 'Verkort de staart tot 0,1. Heb je dan nog een logaritme nodig?', 'Maak de staart zo lang mogelijk. Welk deel van alle olie komt uit 25 lozingen?'],
    find: 'De omvang van lozingen, ongevallen en schadeclaims heeft meestal een lange staart naar rechts, en dan beschrijft het ruwe gemiddelde nauwelijks één enkel geval. De logaritme trekt de staart in. De verdeling wordt ongeveer symmetrisch en het gemiddelde valt terug op de typische lozing. Dat maakt de grote lozingen niet onbelangrijk: de meeste olie komt daarvan. De schaal kies je volgens de vorm van de gegevens, en de vraag beslist welk getal je rapporteert.'
  }
});
