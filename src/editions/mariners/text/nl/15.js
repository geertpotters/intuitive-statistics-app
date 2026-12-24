'use strict';
merge(LANG.nl.exp, {
  '15.1': {
    title: 'En de dichtingen die niets deden?',
    lead: 'Je volgt 60 asafdichtingen van pompen vanaf de dag dat ze zijn gemonteerd. Na veertien maanden eindigt de studie, en sommige dichtingen hebben het nog niet begeven. Wat doe je daarmee? (Verzonnen getallen.)',
    params: { how: 'Wat doe je met de dichtingen die het niet hebben begeven?', mean: 'Echte gemiddelde levensduur van een dichting (maanden)', end: 'Einde van de studie (maand)' },
    opts: { how: { event: 'De laatste maand noteren' } },
    acts: { again: 'Andere dichtingen nemen' },
    reads: { d: 'Begeven tijdens de studie', c: 'Werkt nog op het einde' },
    lab: { x: 'Maand', y: 'Werkt nog', lanes: 'Eén lijn per dichting', ger: 'niet geslaagd', cen: 'werkt nog op het einde', med: 'Mediaan (maanden)', avg: 'Gemiddelde (maanden)', left: 'Over na de studie', cap: 'Drie manieren om dezelfde dichtingen te behandelen', h: { event: 'Laatste maand' } },
    q: 'Je laat alle dichtingen weg die het niet begaven, en berekent de gemiddelde levensduur van de andere. Wat krijg je?',
    o: ['Een goede schatting', 'Een te korte levensduur', 'Een te lange levensduur'],
    why: 'Je hebt net de beste dichtingen verwijderd. Wat overblijft, zijn de dichtingen die het vroeg begaven.',
    tries: ['Vergelijk de drie curves met de echte. Welke volgt haar?', 'Beëindig de studie na 6 maanden, en daarna na 40 maanden. Wanneer doet het er het meest toe wat je doet?', 'De laatste maand noteren geeft een degelijke mediaan. Kijk naar het gemiddelde en naar het einde van de curve. Wat gaat daar mis?'],
    find: 'Een dichting die in maand 14 nog werkt, is geen ontbrekende waarde. Je weet er iets over: ze gaat langer mee dan 14 maanden. Dat is een gecensureerde waarneming. Laat je ze weg, dan gooi je de beste dichtingen weg, en noteer je 14 als levensduur, dan verzin je een defect dat niemand heeft gezien. Hou ze en markeer ze als gecensureerd, en de methode gebruikt precies wat je weet. (Het gemiddelde van de gecensureerde versie neemt aan dat de kans op een defect elke maand gelijk blijft, dus dat dichtingen niet slijten. De mediaan en de curve hebben dat niet nodig.)'
  },
  '15.2': {
    lead: 'Tien dichtingen, veertien maanden. Versleep het einde van een lijn naar een andere maand, of verklaar een dichting gecensureerd, en zie hoe de curve wordt opgebouwd.',
    acts: { again: 'Andere dichtingen nemen', all: 'Alle dichtingen laten begeven' },
    reads: { ev: 'Begeven', med: 'Mediaan (maanden)', end: 'Werkt nog bij de laatste waarneming' },
    lab: { lanes: 'Dichting', seed: 'Dichting {n}', day: 'maand {d}', x: 'Maand', y: 'Werkt nog', tog: 'Tik een nummer aan om die dichting te censureren, of om dat ongedaan te maken:', ger: 'niet geslaagd', cen: 'gecensureerd (in die maand het laatst werkend gezien)', day0: 'Maand', ev: 'Begeven', cap: 'De berekening: alleen de momenten waarop een dichting het begaf' },
    q: 'Eén schip wordt in maand 6 verkocht, en zijn dichting verlaat je studie terwijl ze nog werkt. Wat doet de curve in maand 6?',
    why: 'Er begaf niets, dus is er geen trede. Maar vanaf dan lopen er minder dichtingen risico, en weegt elk volgend defect zwaarder.',
    tries: ['Volg de tabel van boven naar onder en vermenigvuldig de breuken zelf.', 'Censureer een vroege dichting, en vergelijk de latere treden voor en na.', 'Laat de laatste dichting het wel of niet begeven. Waar eindigt de curve telkens?', 'Toon het interval. Waarom wordt het naar rechts breder?'],
    find: 'Op elk moment dat iets het begeeft, vraag je: hoeveel liepen er nog risico, en welke fractie daarvan kwam erdoor? De curve is het product van al die fracties. Een gecensureerde dichting telt mee bij de risicogroep tot de laatste keer dat je ze zag, en verlaat de berekening dan in stilte (het streepje op de curve). Zo gebruikt de methode elke dichting zolang ze is gevolgd. Rechts blijven er maar enkele dichtingen over, en daar is de curve het minst zeker.'
  },
  '15.3': {
    title: 'Welke begeeft het eerst?',
    lead: 'Een nieuw type asafdichting gaat langer mee dan het huidige, althans volgens de leverancier. Twee curven, één toets en één getal voor het verschil.',
    params: { a: 'Gemiddelde levensduur, nieuw type (maanden)', b: 'Gemiddelde levensduur, huidig type (maanden)', n: 'Dichtingen per groep', end: 'Einde van de studie (maand)' },
    acts: { again: 'Andere dichtingen nemen', many: 'De studie 100 keer herhalen' },
    reads: { ma: 'Mediaan, nieuw type (maanden)', mb: 'Mediaan, huidig type (maanden)', hr: 'Hazardratio, nieuw tegenover huidig', pw: 'Studies met p onder 0,05' },
    lab: { x: 'Maand', y: 'Werkt nog', a: 'nieuw type', b: 'huidig type', est: 'nieuw tegenover huidig' },
    q: 'De hazardratio van het nieuwe tegenover het huidige type is 0,5. Wat betekent dat?',
    o: ['Nieuwe dichtingen gaan half zo lang mee', 'Op elk moment heeft een nieuwe dichting die nog werkt, half zoveel kans om het te begeven', 'De helft van de nieuwe dichtingen begeeft het'],
    why: 'De hazard is de kans dat het nu gebeurt, voor wie het nog niet is overkomen. De ratio vergelijkt dat tussen de groepen.',
    tries: ['Geef beide types dezelfde gemiddelde levensduur en herhaal de studie 100 keer. Hoe vaak is het verschil significant, en hoe vaak hoort dat?', 'Neem 7 maanden voor het huidige type. Hoeveel dichtingen heb je nodig om te tonen dat het nieuwe beter is?', 'Beëindig de studie in maand 4. Wat verlies je, en is het zoveel als je verwachtte?'],
    find: 'De log-ranktoets vergelijkt twee hele curven: bij elk defect gaat hij na of de defecten over de groepen verdeeld zijn zoals je verwacht op grond van de aantallen die risico lopen. Hij geeft een p-waarde en geen grootte. Het Coxmodel geeft wel een grootte, de hazardratio, en kan ook rekening houden met andere variabelen, zoals de druk of de vloeistof die wordt verpompt. Lees ze zoals in module 9: 1 betekent geen verschil, en onder 1 betekent minder defecten op elk moment, dus een langere levensduur. Het model neemt aan dat de ratio tijdens de hele studie gelijk blijft, en dat klopt hier, want zo hebben we het gesimuleerd.'
  },
  '15.4': {
    lead: 'Dichtingen verdwijnen voor het einde uit je studie. Soms heeft dat niets te maken met hun toestand (het schip is verkocht). Soms vervangt de werktuigkundige ze omdat ze beginnen te lekken. De computer behandelt beide op dezelfde manier.',
    params: { why: 'Waarom verlaten dichtingen de studie?', n: 'Dichtingen' },
    opts: { why: { sick: 'Omdat ze het bijna begeven' } },
    acts: { again: 'Andere dichtingen nemen' },
    reads: { mt: 'Echte mediane levensduur (maanden)', me: 'Geschatte mediane levensduur (maanden)', st: 'Werkt echt nog in maand 14', se: 'Werkt naar schatting nog in maand 14' },
    lab: { x: 'Maand', y: 'Werkt nog' },
    q: 'Dichtingen die het bijna begeven, worden vervangen en als gecensureerd genoteerd. Hoe ziet de curve eruit?',
    why: 'Hun defecten verschijnen nooit in de gegevens. De methode neemt aan dat ze het even goed zouden hebben gedaan als de andere.',
    tries: ['Vergelijk de twee redenen bij hetzelfde aandeel weggehaalde pompen. Wat gebeurt er met de zwarte curve?', 'Laat 80% om een andere reden vertrekken. Is de curve nu fout, of alleen onzeker?', 'Neem 500 dichtingen die vertrekken omdat ze het bijna begeven. Helpt een grotere studie?'],
    find: 'Kaplan–Meier neemt aan dat een gecensureerde dichting dezelfde vooruitzichten had als de dichtingen die bleven. Heeft de reden van vertrek met de uitkomst te maken, dan klopt dat niet, en is de curve systematisch fout, hoe groot de studie ook is. Niets in de uitvoer waarschuwt je, en geen commando herstelt het. Goed onderhoud maakt deze val juist gewoon: hoe beter de werktuigkundige, hoe minder defecten in de registers. Noteer dus waarom elk onderdeel is vervangen, tel de vervanging van een lekkende dichting als een gebeurtenis, en rapporteer hoeveel er vertrokken en om welke reden.'
  }
});
