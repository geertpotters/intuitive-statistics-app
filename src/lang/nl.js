/* Dutch texts. The keys are those of en.js; a text that is missing here is shown in English. */
LANG.nl = {
  name: 'Nederlands',
  ui: {
    title: 'Intuïtieve statistiek voor biologen',
    home: 'Alle modules',
    intro: 'Verander een instelling, kijk wat er gebeurt en zoek uit waarom. Elk experiment hoort bij een module van de cursus.',
    start: 'Begin met module 1',
    plan: 'Powercalculator',
    part1: 'Deel I: de kern',
    part2: 'Deel II: uitbreidingen',
    ready: '{n} experimenten',
    soon: 'Nog niet gemaakt',
    module: 'Module {n}',
    predict: 'Voorspel eerst',
    tryit: 'Om uit te proberen',
    finding: 'Wat je gevonden zou moeten hebben',
    rcode: 'Hetzelfde in R',
    rnote: 'Deze code volgt je huidige instellingen. R trekt andere toevalsgetallen dan deze app, dus verwacht hetzelfde patroon en niet dezelfde cijfers.',
    copy: 'Kopieer de code',
    copied: 'Gekopieerd',
    reset: 'Terug naar de beginwaarden',
    prev: 'Vorige',
    next: 'Volgende',
    right: 'Inderdaad.',
    wrong: 'Niet helemaal.',
    offline: 'Werkt zonder internetverbinding. Niets van wat je hier doet, wordt bewaard of verstuurd.',
    simulated: 'De gegevens in deze app zijn gesimuleerd, behalve drie klassieke datasets die bij R horen (PlantGrowth, iris en anscombe).'
  },
  modules: {
    1: 'Statistisch denken in de biologie',
    2: 'Beschrijvende statistiek',
    3: 'Correlatie en causaliteit',
    4: 'Inferentiële statistiek',
    5: 'De juiste test kiezen',
    6: 'Regressieanalyse',
    7: 'Veelvoorkomende valkuilen',
    8: 'Van gegevens naar beslissing',
    9: 'Veralgemeende lineaire modellen',
    10: 'Proefopzet',
    11: 'Principaalcomponentenanalyse (PCA)',
    12: 'Reproduceerbaarheid en open data',
    13: 'Tweewegs-ANOVA en proeven met meer factoren',
    14: 'Herhaalde metingen en gemengde modellen',
    15: 'Overlevingsanalyse',
    16: 'Resampling: bootstrap en permutatietests',
    17: 'Clusteranalyse',
    18: 'Power en steekproefgrootte',
    19: 'Bayesiaanse statistiek'
  },
  intro: {
    1: 'Je ziet nooit de hele populatie, alleen een steekproef eruit. Wat vertelt die steekproef je, en hoe ver kan ze ernaast zitten?',
    2: 'Een lijst met getallen zegt weinig. Waar ligt het midden, hoe breed is de spreiding, en welke maat kun je vertrouwen als de gegevens zich misdragen?',
    3: 'Twee dingen gaan samen op en neer. Veroorzaakt het ene het andere, of is er iets anders aan de hand?',
    4: 'Wat kan een steekproef je vertellen over de wereld daarbuiten? En hoe zeg je eerlijk hoe zeker je bent?',
    5: 'Er zijn veel tests, en de meeste beantwoorden dezelfde paar vragen. Hoe vind je de test die bij je gegevens past?',
    6: 'Een lijn door een puntenwolk kan verklaren en voorspellen. Hoe teken je ze, hoe lees je ze, en wanneer moet je ze wantrouwen?',
    7: 'De meeste statistische fouten worden gemaakt door eerlijke mensen met weinig tijd. Hier kun je ze zelf maken, zonder schade.',
    8: 'Van ruwe gegevens naar een zin in je artikel: de hele route, stap voor stap, met een beslissing bij elke stap.',
    9: 'Dood of levend, aanwezig of afwezig, een aantal mutaties: zulke gegevens volgen geen rechte lijn met normaal verdeelde fouten. Hoe modelleren we ze?',
    10: 'Geen enkele statistische methode kan een slecht opgezet experiment redden. Wat moet je beslissen voor je begint?',
    11: 'Vier metingen per bloem, of 20 000 genen per staal: niemand kan naar zoveel dimensies kijken. Hoe vind je het beeld dat het meeste toont?',
    12: 'Zou een collega, of jijzelf volgend jaar, met dezelfde gegevens hetzelfde resultaat krijgen? Een paar gewoontes maken het verschil.',
    13: 'Twee factoren tegelijk: genotype en geneesmiddel, licht en mest. Hangt het effect van de eerste af van de tweede?',
    14: 'Tien metingen aan één vis zijn geen tien vissen. Hoe gebruik je ze allemaal, zonder jezelf voor de gek te houden?',
    15: 'Hoe lang duurt het tot er iets gebeurt? En wat doe je met de individuen bij wie het nog niet gebeurd is?',
    16: 'Wat als er geen formule bestaat, of als je de aannames ervan niet vertrouwt? Laat de computer het experiment dan herhalen, met de gegevens die je hebt.',
    17: 'Een computer vindt groepen in alle gegevens, ook als er geen zijn. Hoe kies je wat “gelijkend” betekent, en wanneer mag je de groepen geloven?',
    18: 'Hoeveel heb je er nodig? Voor twee groepen ken je het antwoord uit module 4. Hier volgt het voor de proefopzetten die je echt gebruikt.',
    19: 'Hoe waarschijnlijk is het dat iets waar is, gegeven wat je hebt gezien? Voor dat antwoord moet je eerst zeggen wat je vooraf aannemelijk vond.'
  },
  exp: {
    '1.1': {
      tab: 'Steekproef',
      title: 'Eén meer, veel vangsten',
      lead: 'Je wilt het gemiddelde gewicht van de baarzen in een meer kennen. Je kunt ze niet allemaal wegen, dus gooi je een net uit. (In het meer van het boek zwemmen 20 000 baarzen. In dit meer zijn het er 300, zodat je ze allemaal kunt zien.)',
      params: { n: 'Vissen per vangst' },
      acts: { again: 'Gooi het net opnieuw uit' },
      reads: { pop: 'Gemiddelde van het meer', cur: 'Gemiddelde van deze vangst', off: 'Deze vangst zit ernaast met', range: 'Vangsten tot nu toe, laagste tot hoogste' },
      lab: { x: 'Gemiddeld gewicht (g)', lake: 'meer', catch: 'deze vangst', earlier: 'eerdere vangsten', fish: 'Baars van {v} g' },
      q: 'Je gooit het net twee keer uit, telkens voor 30 vissen. Zijn de twee gemiddelden gelijk?',
      o: ['Ja, het is hetzelfde meer', 'Bijna nooit', 'Alleen als de vangsten aselect zijn'],
      a: 1,
      why: 'Het meer blijft hetzelfde, maar in elke vangst zitten andere vissen. Een aselecte steekproef voorkomt dat niet: ze maakt de verschillen juist voorspelbaar.',
      tries: [
        'Gooi tien netten uit voor 3 vissen. Zet de vangst daarna op 60 en gooi er nog tien uit. Wat gebeurt er met de spreiding van de streepjes?',
        'Zoek een vangst van 5 vissen die er meer dan 80 g naast zit. Had je dat geweten, zonder het meer te zien?'
      ],
      find: 'Het gemiddelde van het meer is een parameter: één vast getal, dat je nooit te zien krijgt. Het gemiddelde van een vangst is een statistiek: je kent het, maar een andere vangst geeft een ander getal. Die variatie tussen steekproeven is geen fout van jou. Ze is er altijd als je met een steekproef werkt, en grotere vangsten maken ze kleiner.'
    },
    '1.2': {
      tab: 'Standaardfout',
      title: 'Duizend keer vissen',
      lead: 'In het echt ga je één keer vissen. Hier kun je duizend keer gaan, telkens het gemiddelde noteren en naar al die gemiddelden samen kijken.',
      params: { shape: 'Vorm van het meer', sd: 'Spreiding van de vissen, σ (g)', n: 'Vissen per tocht, n' },
      opts: { shape: { normal: 'Symmetrisch', skew: 'Scheef', two: 'Twee pieken' } },
      acts: { one: '1 tocht', hundred: '100 tochten', thousand: '1000 tochten', clear: 'Opnieuw beginnen' },
      reads: { trips: 'Tochten tot nu toe', sdl: 'Spreiding van de vissen (SD)', sdm: 'Spreiding van de gemiddelden, gesimuleerd', se: 'Spreiding van de gemiddelden, σ/√n' },
      lab: {
        x: 'Gewicht (g)',
        top: 'De vissen in het meer, met je laatste vangst',
        bottom: 'Het gemiddelde van elke tocht',
        theory: 'voorspeld door σ/√n',
        bar: '{k} tochten met een gemiddelde van {a} tot {b} g'
      },
      q: 'Je wilt de spreiding van de gemiddelden halveren. Hoeveel meer vissen heb je per tocht nodig?',
      o: ['Twee keer zoveel', 'Vier keer zoveel', 'Dat hangt af van de vorm van het meer'],
      a: 1,
      why: 'De steekproefgrootte staat onder een wortelteken. De spreiding halveren kost vier keer zoveel vissen, hoe het meer er ook uitziet.',
      tries: [
        'Maak 1000 tochten met n = 10, dan met n = 30 en met n = 100. Hoeveel nauwkeuriger word je van tien keer zoveel moeite?',
        'Verlaag de spreiding van de vissen van 120 naar 60 g. Voor je kijkt: wordt de onderste grafiek breder of smaller?',
        'Welke steekproefgrootte geeft een standaardfout van ongeveer 12 g?',
        'Kies het meer met twee pieken en n = 1. Verhoog n dan naar 2, 5 en 30. Wanneer verdwijnen de twee pieken uit de onderste grafiek?'
      ],
      find: 'Twee verschillende vragen, twee verschillende getallen. De standaardafwijking zegt hoeveel de vissen van elkaar verschillen, en ze krimpt niet als je er meer vangt. De standaardfout zegt hoeveel je gemiddelde zou verschillen van tocht tot tocht, en ze is gelijk aan σ/√n. Al die gemiddelden liggen rond het echte gemiddelde: een eerlijke steekproef is zuiver, ook als ze ernaast zit. De simulatie en de formule komen overeen, en daarom mag je de formule vertrouwen als je maar één tocht kunt betalen. De gemiddelden vormen ook een klokvorm, zelfs als het meer dat niet doet.'
    },
    '1.3': {
      tab: 'Vertekening',
      title: 'Meer vissen repareren het net niet',
      lead: 'Het ene net vangt elke vis met dezelfde kans. Het andere heeft te grove mazen, zodat kleine vissen erdoor glippen. Beide blijven vissen.',
      params: { k: 'Hoe sterk het tweede net grote vissen bevoordeelt', n: 'Vissen tot nu toe' },
      acts: { again: 'Vis opnieuw' },
      reads: { mu: 'Echt gemiddelde', fair: 'Eerlijk net', sel: 'Selectief net', bias: 'Vertekening van het selectieve net' },
      lab: { x: 'Gevangen vissen (logaritmische schaal)', y: 'Geschat gemiddeld gewicht (g)', truth: 'echt gemiddelde', fair: 'eerlijk net', sel: 'selectief net' },
      q: 'Het selectieve net heeft 50 vissen gevangen en het gemiddelde is te hoog. Wat gebeurt er na 5000 vissen?',
      o: ['De schatting schuift naar het echte gemiddelde', 'Ze blijft op een verkeerde waarde hangen', 'Ze blijft schommelen'],
      a: 1,
      why: 'Meer vissen maken de schatting stabiel. Ze maken ze niet juist, want elke extra vis gaat door hetzelfde net.',
      tries: [
        'Zet de voorkeur op 0. Nu zouden de twee netten hetzelfde verhaal moeten vertellen.',
        'Zet ze op 0,3 en vergelijk de netten bij 10 vissen en dan bij 5000. Bij welk aantal kon je de vertekening nog voor toeval houden?'
      ],
      find: 'Meer gegevens verminderen de ruis en laten de vertekening ongemoeid. Het selectieve net wordt zelfs gevaarlijker naarmate het meer vangt: de schatting lijkt steeds zekerder, rond de verkeerde waarde. Dat overkwam het Amerikaanse tijdschrift dat voor de presidentsverkiezingen van 1936 zo’n tien miljoen stembiljetten rondstuurde. Meer dan twee miljoen kwamen er terug, maar de lijst (telefoonboeken, ledenlijsten van clubs, autoregistraties) vertegenwoordigde de kiezers niet. Je hebt dan een beter net nodig en geen grotere vangst.'
    },
    '1.4': {
      tab: 'Precisie',
      title: 'Twee manieren om te missen',
      lead: 'Een toestel meet steeds opnieuw hetzelfde. Het midden van de roos is de echte waarde, en elke stip is één meting.',
      params: { bias: 'Systematische fout (vertekening), naar rechts en naar boven', sd: 'Toevallige fout (spreiding)', n: 'Aantal metingen' },
      acts: { again: 'Meet opnieuw' },
      reads: { verdict: 'Dit toestel is', off: 'Gemiddelde, afstand tot de echte waarde', spread: 'Spreiding van de metingen' },
      verdicts: ['juist en precies', 'precies en onjuist', 'juist en onprecies', 'onjuist en onprecies'],
      lab: { mean: 'gemiddelde', shot: 'één meting' },
      q: 'Een toestel is precies maar onjuist. Wat helpt?',
      o: ['Vaker meten', 'Het toestel ijken', 'Beide werken even goed'],
      a: 1,
      why: 'Herhaling middelt de toevallige fout uit. Een systematische fout is elke keer dezelfde en overleeft dus elk aantal herhalingen.',
      tries: [
        'Maak de vier combinaties: precies of niet, juist of niet.',
        'Neem een grote spreiding zonder vertekening en ga van 5 naar 200 metingen. Wat doet het gemiddelde?',
        'Voeg nu een vertekening van 1,8 toe en doe hetzelfde.'
      ],
      find: 'Precisie gaat over de spreiding van de metingen, juistheid over de afstand tussen hun gemiddelde en de echte waarde. De twee staan los van elkaar. Meer herhalingen brengen het gemiddelde van een onprecies toestel dichter bij het doel, maar een vertekening verbeteren ze nooit. Een kleine standaardfout zegt dus alleen iets over precisie. (Hier noemen we een toestel precies als de spreiding hoogstens één ring bedraagt, en juist als de vertekening het hoogstens één ring van het midden brengt. In je eigen werk bepaal je die grens zelf.)'
    },
    '2.1': {
      tab: 'Gemiddelde, mediaan',
      title: 'Waar blijft de lat in evenwicht?',
      lead: 'Elke stip is één blad, op een lat gelegd bij zijn eigen lengte. Sleep een blad naar een andere plaats (of selecteer het en gebruik de pijltjestoetsen) en kijk wat het gemiddelde en de mediaan doen.',
      params: { sp: 'Soort', n: 'Aantal bladeren' },
      opts: { sp: { sym: 'A. symmetrica', tail: 'B. caudata' } },
      acts: { twig: 'Voeg het verkeerd gelabelde takje toe of haal het weg', again: 'Pluk andere bladeren' },
      reads: { mean: 'Gemiddelde', median: 'Mediaan', gap: 'Gemiddelde min mediaan', sd: 'Standaardafwijking', iqr: 'Interkwartielafstand' },
      lab: { x: 'Bladlengte (mm)', mean: 'gemiddelde', median: 'mediaan', leaf: 'Blad van {v} mm' },
      q: 'Eén blad blijkt een takje van 500 mm te zijn. Welke maat voor het midden verschuift het meest?',
      o: ['Het gemiddelde', 'De mediaan', 'Beide even ver'],
      a: 0,
      why: 'Het gemiddelde is het punt waar de lat in evenwicht blijft, dus een gewicht ver van het midden trekt hard. De mediaan vraagt alleen welk blad midden in de rij staat.',
      tries: [
        'Sleep het langste blad verder naar rechts. Wanneer merkt de mediaan dat?',
        'Vergelijk de twee soorten met 41 bladeren. Bij welke lopen het gemiddelde en de mediaan uiteen?',
        'Voeg het takje toe en vergelijk de vier getallen voor en na. Welke twee bewegen nauwelijks?'
      ],
      find: 'Het gemiddelde gebruikt de grootte van elke waarde, de mediaan alleen de volgorde. Daardoor zijn de mediaan (en de interkwartielafstand) robuust, en het gemiddelde (en de standaardafwijking) gevoelig voor extreme waarden. Het verschil tussen gemiddelde en mediaan is op zich al nuttig: een gemiddelde ver boven de mediaan wijst op een staart rechts, een gemiddelde ver eronder op een staart links. Geef bij een scheve variabele de mediaan met de interkwartielafstand.'
    },
    '2.2': {
      tab: 'Variantie',
      title: 'Bladeren in het kwadraat',
      lead: 'Hoe ver liggen deze bladeren van hun gemiddelde? Elke afstand is getekend als een echt vierkant. Sleep een blad en kijk welke vierkanten groeien.',
      params: { n: 'Aantal bladeren' },
      acts: { again: 'Pluk andere bladeren' },
      reads: { dev: 'Afwijkingen van het gemiddelde (mm)', sum: 'Som van de afwijkingen', ss: 'Som van de kwadraten', var: 'Variantie', sd: 'Standaardafwijking' },
      lab: {
        x: 'Bladlengte (mm)',
        mean: 'gemiddelde {m} mm',
        leaf: 'Blad van {v} mm',
        sq: 'gekwadrateerde afwijking van één blad',
        avg: 'vierkant met de standaardafwijking als zijde'
      },
      q: 'Een blad ligt twee keer zo ver van het gemiddelde als een ander. Hoeveel meer draagt het bij aan de variantie?',
      o: ['Evenveel', 'Twee keer zoveel', 'Vier keer zoveel'],
      a: 2,
      why: 'De afwijking wordt gekwadrateerd. Een vierkant met een zijde die twee keer zo lang is, heeft een vier keer zo grote oppervlakte.',
      tries: [
        'Probeer de som van de afwijkingen iets anders dan nul te maken.',
        'Leg alle bladeren dicht bij elkaar en sleep er dan één ver weg. Welk deel van de totale oppervlakte hoort bij dat ene blad?',
        'Wat is de eenheid van de variantie? En waarom is de standaardafwijking makkelijker te vermelden?'
      ],
      find: 'Afwijkingen boven en onder het gemiddelde heffen elkaar op, altijd, want het gemiddelde is het evenwichtspunt. Kwadraten heffen elkaar niet op, en ze laten verre bladeren zwaar doorwegen. De variantie is het gemiddelde kwadraat (met n − 1 onder de streep, zie het volgende experiment), in vierkante millimeter. De wortel daarvan brengt je terug bij millimeters: de standaardafwijking, ruwweg de typische afstand tussen een blad en het gemiddelde.'
    },
    '2.3': {
      tab: 'Waarom n − 1',
      title: 'Het ontbrekende blad',
      lead: 'De echte variantie van deze bladeren is 144 mm². Neem veel kleine steekproeven, bereken van elk de variantie op twee manieren en kijk waar de gemiddelden uitkomen.',
      params: { n: 'Bladeren per steekproef, n' },
      acts: { one: '1 steekproef', hundred: '100 steekproeven', thousand: '1000 steekproeven', clear: 'Opnieuw beginnen' },
      reads: { truth: 'Echte variantie', n: 'Gemiddeld, bij delen door n', n1: 'Gemiddeld, bij delen door n − 1', short: 'Verwacht tekort met n', t: 'Steekproeven tot nu toe' },
      lab: {
        x: 'Aantal steekproeven (logaritmische schaal)',
        y: 'Gemiddelde schatting van de variantie (mm²)',
        n: 'gedeeld door n',
        n1: 'gedeeld door n − 1',
        truth: 'echte variantie'
      },
      q: 'Je deelt de som van de kwadraten door n. Wat krijg je, gemiddeld?',
      o: ['De echte variantie', 'Te weinig', 'Te veel'],
      a: 1,
      why: 'Je meet de afstanden vanaf het gemiddelde van de steekproef zelf, en geen ander punt ligt dichter bij deze bladeren. De afstanden tot het echte gemiddelde zouden iets groter zijn.',
      tries: ['Neem 1000 steekproeven van 2 bladeren en dan van 30. Waar doet de correctie ertoe?', 'Vergelijk het tekort bij n = 5 met de uitlezing. Kun je de regel raden?'],
      find: 'Delen door n geeft een variantie die te klein is, gemiddeld met een fractie 1/n. Dat komt doordat het steekproefgemiddelde aan de steekproef is aangepast. Delen door n − 1 herstelt precies dat. Met 2 bladeren verdubbelt de correctie de uitkomst, met 50 bladeren merk je er nauwelijks iets van. R deelt altijd door n − 1.'
    },
    '2.4': {
      tab: 'Robuuste spreiding',
      title: 'De spreidingsbreedte die blijft groeien',
      lead: 'Drie maten voor de spreiding van dezelfde bladeren: de spreidingsbreedte, de standaardafwijking en de interkwartielafstand. Je verzamelt steeds meer bladeren uit één populatie die niet verandert.',
      params: { n: 'Aantal bladeren', out: 'Verkeerd gelabelde takjes van 500 mm' },
      acts: { again: 'Pluk andere bladeren' },
      reads: { range: 'Spreidingsbreedte', sd: 'Standaardafwijking', iqr: 'Interkwartielafstand' },
      lab: { x: 'Aantal bladeren (logaritmische schaal)', y: 'Spreiding (mm)', range: 'spreidingsbreedte', sd: 'standaardafwijking', iqr: 'interkwartielafstand' },
      q: 'Je meet 1000 bladeren in plaats van 10, van dezelfde bomen. Wat gebeurt er met de spreidingsbreedte?',
      o: ['Ze blijft ongeveer gelijk', 'Ze groeit', 'Ze krimpt'],
      a: 1,
      why: 'De spreidingsbreedte rust op de twee meest extreme bladeren. Hoe meer bladeren je verzamelt, hoe groter de kans dat je een heel lang of een heel kort tegenkomt.',
      tries: [
        'Herhaal de steekproef een paar keer. Welke van de drie lijnen is het rustigst zodra je 100 bladeren hebt?',
        'Voeg één takje toe aan 50 bladeren, en dan aan 1000. Welke maat lijdt het meest, en welke trekt er zich niets van aan?',
        'Hoeveel takjes heb je bij 10 bladeren nodig voor de interkwartielafstand bezwijkt?'
      ],
      find: 'De spreidingsbreedte hangt van maar twee waarden af, en ze kruipt omhoog met de grootte van je steekproef terwijl de biologie dezelfde blijft. De standaardafwijking komt tot rust, maar een paar extreme waarden blazen ze op. De interkwartielafstand beschrijft de middelste helft van de gegevens en merkt extremen nauwelijks op, tot die ongeveer een kwart van de steekproef uitmaken.'
    },
    '2.5': {
      tab: 'Boxplots',
      title: 'Wat de box voor zich houdt',
      lead: 'Dezelfde 150 waarden in drie tekeningen: een histogram, een boxplot en een vioolplot (de vorm van het histogram, gladgestreken en gespiegeld).',
      params: { shape: 'Vorm van de gegevens', bins: 'Aantal staven in het histogram' },
      opts: { shape: { one: 'Eén piek', skew: 'Scheef', two: 'Twee pieken' } },
      acts: { again: 'Trek andere waarden' },
      reads: { five: 'Minimum · Q1 · mediaan · Q3 · maximum', mean: 'Gemiddelde', near: 'Waarden binnen 5 eenheden van de mediaan' },
      lab: { hist: 'Histogram', box: 'Boxplot', violin: 'Vioolplot', x: 'Waarde' },
      q: 'Je gegevens hebben twee aparte pieken. Waar kun je dat zien?',
      o: ['In de boxplot', 'In het histogram', 'In beide'],
      a: 1,
      why: 'Een boxplot tekent vijf getallen. Twee pieken en één brede heuvel kunnen dezelfde vijf getallen hebben.',
      tries: [
        'Kies twee pieken en kijk alleen naar de boxplot. Had je iets vermoed?',
        'Hoeveel waarden liggen er dicht bij de mediaan in de gegevens met twee pieken?',
        'Zet het histogram op 2 staven, en dan op 60. Wat verlies je telkens?'
      ],
      find: 'Een boxplot is uitstekend om groepen te vergelijken, maar hij toont vijf getallen en geen vorm. Bij twee pieken kan de mediaan zelfs een plaats aanduiden waar geen gegevens liggen. Het histogram en de vioolplot tonen de pieken wel. Het aantal staven telt: te weinig verbergen de structuur, te veel maken structuur van toeval. Probeer er dus een paar. Twee pieken betekenen vaak dat er twee populaties in je steekproef zitten.'
    },
    '2.6': {
      tab: 'Zelfde samenvatting',
      title: 'Vier datasets stappen een tabel binnen',
      lead: 'In 1973 maakte de statisticus Francis Anscombe vier kleine datasets. Kijk eerst naar de getallen, voor alle vier. Kijk pas daarna naar de grafieken.',
      params: { set: 'Dataset', see: 'Toon de grafiek' },
      opts: { set: { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' }, see: { no: 'Nog niet', yes: 'Ja' } },
      acts: {  },
      reads: { mx: 'Gemiddelde van x', my: 'Gemiddelde van y', sx: 'SD van x', sy: 'SD van y', r: 'Correlatie', line: 'Gefitte lijn' },
      lab: {
        hidden: 'Loop de vier datasets af en vergelijk de getallen. Hoe verwacht je dat de grafieken eruitzien?',
        pt: 'x = {x}, y = {y}',
        pic: 'Puntenwolk met gefitte lijn'
      },
      q: 'Twee datasets hebben dezelfde gemiddelden, standaardafwijkingen en correlatie. Wat zegt dat over hun grafieken?',
      o: ['Ze lijken op elkaar', 'Ze hebben dezelfde vorm en andere waarden', 'Bijna niets'],
      a: 2,
      why: 'Veel heel verschillende puntenwolken delen dezelfde paar getallen. De vier in dit experiment zijn het bekendste bewijs.',
      tries: [
        'Welke van de vier zou je met een rechte lijn willen beschrijven?',
        'Sleep in dataset III de uitschieter terug naar de lijn. Wat gebeurt er met de correlatie?',
        'Sleep in dataset IV het punt helemaal rechts naar beneden. Wat blijft er over van het verband?'
      ],
      find: 'De getallen komen tot op twee decimalen overeen, en de vier verhalen hebben niets gemeen: een wolk rond een lijn, een kromme, een perfecte lijn met één uitschieter, en één enkel punt dat een trend maakt. Geen enkele samenvatting had je gewaarschuwd. Teken dus eerst, en reken daarna. (Deze gegevens zijn niet gesimuleerd. Ze zitten in R onder de naam anscombe.)'
    },
    '2.7': {
      tab: 'Logaritme',
      title: 'Een paar heel luide genen',
      lead: 'De expressie van 500 gesimuleerde genen. De meeste zijn stil, een paar zijn uiterst actief. Wat is hier een typisch gen?',
      params: { sd: 'Lengte van de rechterstaart', scale: 'Schaal' },
      opts: { scale: { raw: 'Ruwe expressie', log: 'log10' } },
      acts: { again: 'Meet andere genen' },
      reads: {
        mean: 'Gemiddelde, op deze schaal',
        median: 'Mediaan, op deze schaal',
        below: 'Genen onder het gemiddelde',
        top: 'Aandeel van de 25 actiefste genen in alle expressie'
      },
      lab: { x: 'Expressie', xlog: 'log10 van de expressie', mean: 'gemiddelde', median: 'mediaan' },
      q: 'Hoeveel van de genen liggen op de ruwe schaal onder het gemiddelde?',
      o: ['Ongeveer de helft', 'Duidelijk meer dan de helft', 'Duidelijk minder dan de helft'],
      a: 1,
      why: 'Een handvol heel actieve genen trekt het gemiddelde omhoog, weg van de gewone genen. Onder de mediaan ligt per definitie de helft van de genen, maar onder het gemiddelde liggen er veel meer.',
      tries: [
        'Schakel over op de logschaal. Wat gebeurt er met de afstand tussen gemiddelde en mediaan?',
        'Verkort de staart tot 0,1. Heb je dan nog een logaritme nodig?',
        'Maak de staart zo lang mogelijk. Welk deel van alle expressie komt van 25 genen?'
      ],
      find: 'Expressiegegevens hebben meestal een lange staart naar rechts, en dan beschrijft het ruwe gemiddelde bijna geen enkel gen. De logaritme trekt de staart in. De verdeling wordt ongeveer symmetrisch en het gemiddelde valt terug op het typische gen. Daarom staat expressie bijna overal op een logschaal: de schaal past bij de vorm van de gegevens.'
    },
    '3.1': {
      tab: 'Correlatie',
      title: 'Strak is niet hetzelfde als steil',
      lead: 'De correlatiecoëfficiënt r zegt hoe goed een rechte lijn een puntenwolk beschrijft. Verander de wolk, of versleep losse punten, en volg het getal.',
      params: { r: 'Sterkte en richting', b: 'Hoe steil de wolk is', n: 'Aantal punten' },
      acts: { again: 'Trek andere punten' },
      reads: { r: 'Correlatie r van deze punten', slope: 'Helling van de lijn', mm: 'r, met x in eenheden die 1000 keer kleiner zijn' },
      lab: { x: 'x', y: 'y', pt: 'x = {x}, y = {y}' },
      q: 'Je maakt de wolk twee keer zo steil, zonder meer spreiding rond de lijn. Wat gebeurt er met r?',
      o: ['Die verdubbelt', 'Die blijft gelijk', 'Die wordt kleiner'],
      a: 1,
      why: 'Als y twee keer zoveel varieert, rekken de lijn en de spreiding samen uit. Hoe strak de punten de lijn volgen, verandert niet, en dat is alles wat r meet.',
      tries: [
        'Zet de sterkte op 1 en verander de steilheid. Wat doet r, en wat doet de helling?',
        'Zet de sterkte op 0,2. Zou je y uit x durven voorspellen?',
        'Neem 10 punten met sterkte 0 en trek een paar nieuwe wolken. Hoe ver van nul kan r door toeval belanden?',
        'Neem 10 punten en sleep er één naar een verre hoek. Hoeveel kan één punt aanrichten?'
      ],
      find: 'De coëfficiënt loopt van −1 tot +1. Het teken geeft de richting, de grootte zegt hoe strak de punten een rechte lijn volgen. Hij heeft geen eenheid, dus het maakt niet uit of je in millimeter of in meter meet. Hij zegt niet hoeveel y verandert als x verandert: dat is de helling, het onderwerp van module 6. En in een kleine steekproef kan één ver punt een correlatie maken of breken.'
    },
    '3.2': {
      tab: 'Geen lijn',
      title: 'Het enzym dat de coëfficiënt breekt',
      lead: 'Een enzym werkt het best rond 40 °C. Daaronder is het traag, daarboven valt het eiwit uit elkaar. Kies het temperatuurbereik waarin je meet.',
      params: { lo: 'Laagste temperatuur (°C)', hi: 'Hoogste temperatuur (°C)', fit: 'Vorm van het model' },
      opts: { fit: { line: 'Rechte lijn', curve: 'Kwadratische kromme' } },
      acts: { again: 'Herhaal de metingen' },
      reads: { r: 'Correlatie r (Pearson)', rho: 'Rangcorrelatie ρ (Spearman)', r2: 'R² van het model', win: 'Gebruikt bereik' },
      lab: { x: 'Temperatuur (°C)', y: 'Enzymactiviteit (relatief)', pt: '{t} °C: activiteit {a}' },
      q: 'Je meet van 10 tot 70 °C en vindt een duidelijke bult. Wat zal r ongeveer zijn?',
      o: ['Dicht bij 1', 'Dicht bij 0', 'Dicht bij −1'],
      a: 1,
      why: 'De stijging en de daling heffen elkaar op, dus geen enkele rechte lijn doet het beter dan een vlakke. De coëfficiënt beantwoordt zijn eigen vraag eerlijk: er is geen lineaire trend.',
      tries: [
        'Zoek een bereik waarin r boven 0,9 ligt, en een ander waarin r onder −0,9 ligt.',
        'Verhoog de hoogste temperatuur tot 100 °C. Wat volgt het teken van r nu?',
        'Ga terug naar 10 tot 70 °C en vergelijk r met ρ. Helpen rangen?',
        'Schakel over op de kwadratische kromme. Wat gebeurt er met R²?'
      ],
      find: 'Een correlatie rond nul betekent dat er geen lineair verband is. Ze betekent niet dat er geen verband is. Hetzelfde enzym geeft een r rond +1, 0 of −1, afhankelijk van het bereik dat je toevallig bestudeert. Rangen herstellen alleen een verband dat blijft stijgen of blijft dalen, dus bij een bult helpen ze niet. Wat wel helpt, is een model met de juiste vorm. En die vorm ken je pas nadat je naar de grafiek hebt gekeken.'
    },
    '3.3': {
      tab: 'Vier verhalen',
      title: 'Brengen ooievaars de baby’s?',
      lead: 'In twintig regio’s gaat het aantal ooievaars samen met het aantal thuisbevallingen. Vier verschillende werelden kunnen deze grafiek opleveren. Hoe kom je te weten in welke je leeft?',
      params: { world: 'Wat er echt gebeurt', how: 'Wat je doet' },
      opts: {
        world: { xy: 'Ooievaars brengen baby’s', yx: 'Baby’s lokken ooievaars', z: 'Landelijke regio’s hebben meer van beide', luck: 'Toeval' },
        how: { see: 'Alleen kijken', hold: 'Vergelijk even landelijke regio’s', give: 'Laat het lot het aantal ooievaars bepalen' }
      },
      acts: { again: 'Bestudeer twintig andere regio’s' },
      reads: { r: 'Correlatie r', p: 'p-waarde', say: 'Veroorzaken ooievaars geboorten?' },
      lab: {
        nx: 'Ooievaars',
        ny: 'Thuisbevallingen',
        nz: 'Landelijkheid',
        x: 'Ooievaars',
        xgive: 'Ooievaars, door het lot bepaald',
        y: 'Thuisbevallingen',
        cut: 'doorgeknipt',
        held: 'constant gehouden',
        coin: 'door het lot bepaald',
        none: 'geen enkele pijl',
        size: 'Grotere stippen zijn landelijkere regio’s.',
        open: 'dat kun je nog niet zeggen',
        yes: 'ja, zo te zien',
        no: 'geen spoor van'
      },
      q: 'Landelijkheid drijft beide getallen. Wat blijft er over van de correlatie als je regio’s vergelijkt die even landelijk zijn?',
      o: ['Die blijft gelijk', 'Ze verdwijnt', 'Ze keert om'],
      a: 1,
      why: 'Als landelijkheid de enige schakel is tussen ooievaars en geboorten, dan verbindt niets de twee nog in regio’s die even landelijk zijn.',
      tries: [
        'Kijk alleen, en loop de vier werelden af. Zie je een verschil tussen de grafieken?',
        'Kies toeval en bestudeer twintig andere regio’s. Wat gebeurt er met het verband?',
        'Laat nu het lot het aantal ooievaars bepalen. In welke van de vier werelden overleeft het verband?',
        'In welke wereld overleeft het verband de vergelijking van even landelijke regio’s, en zou je dat een bewijs noemen?'
      ],
      find: 'Vier werelden, één grafiek: de coëfficiënt ziet twee kolommen getallen en nooit het verhaal erachter. Nieuwe gegevens ontmaskeren toeval. De derde variabele constant houden ontmaskert een verstorende variabele, maar alleen een waaraan je dacht en die je gemeten hebt. Een experiment doet meer: als je de ooievaars door het lot toewijst, knip je elke pijl door die naar hen wijst, ook de pijlen die je niet kent. Wat er dan nog aan verband overblijft, komt van de ooievaars.'
    },
    '3.4': {
      tab: 'Simpson',
      title: 'Iedereen wint, het gemiddelde verliest',
      lead: 'Patiënten krijgen verschillende doses van een geneesmiddel, en je noteert hoe goed ze herstellen. Sommigen waren licht ziek, anderen ernstig. Kijk eerst naar alle patiënten samen.',
      params: {
        gap: 'Hoeveel slechter ernstig zieken herstellen',
        dose: 'Hoeveel meer geneesmiddel ernstig zieken krijgen',
        slope: 'Echt effect van één eenheid geneesmiddel',
        view: 'Kijk naar'
      },
      opts: { view: { pool: 'Alle patiënten samen', split: 'De twee groepen apart' } },
      acts: { again: 'Behandel andere patiënten' },
      reads: { all: 'Correlatie, alle patiënten', mild: 'Correlatie, lichte gevallen', severe: 'Correlatie, ernstige gevallen' },
      lab: { x: 'Dosis', y: 'Herstelscore', mild: 'licht', severe: 'ernstig', hid: 'splits eerst de groepen' },
      q: 'In beide groepen gaat een hogere dosis samen met beter herstel. Kan de trend over alle patiënten dalen?',
      o: ['Nee, dat is onmogelijk', 'Ja, als de groepen genoeg verschillen', 'Alleen door een fout'],
      a: 1,
      why: 'Als de ziekste patiënten de hoogste doses krijgen en toch minder goed herstellen, ligt hun wolk lager en verder naar rechts. Een lijn door beide wolken daalt dan.',
      tries: [
        'Kijk naar alle patiënten samen. Zou je stoppen met dit geneesmiddel? Splits nu de groepen.',
        'Breng het verschil in dosis naar 0. Wat gebeurt er met de paradox?',
        'Bouw het spiegelbeeld: een geneesmiddel dat in beide groepen schaadt en over het geheel lijkt te helpen.'
      ],
      find: 'Dit is de paradox van Simpson: een trend die in elke groep geldt, keert om als je de groepen samenvoegt. Hier is de ernst van de ziekte een verstorende variabele, want ze bepaalt zowel de dosis als het herstel. In beide gevallen klopt het rekenwerk. De vraag is welke vergelijking eerlijk is, en alleen kennis van de patiënten kan die beantwoorden. Vraag je dus af voor je samenvoegt: welke groepen kunnen er in deze gegevens verborgen zitten?'
    },
    '4.1': {
      tab: 'Betrouwbaarheidsinterval',
      title: 'Honderd netten, vijf ervan leeg',
      lead: 'Honderd onderzoeksgroepen vangen elk hun eigen steekproef baarzen uit het meer van module 1, en elk berekent een betrouwbaarheidsinterval. Het echte gemiddelde is 450 g. Hoeveel groepen hebben het in hun net?',
      params: { n: 'Vissen per studie', level: 'Betrouwbaarheidsniveau (%)' },
      acts: { again: 'Nog 100 studies', many: 'Nog 1000 studies', clear: 'Opnieuw beginnen' },
      reads: { now: 'Studies op het scherm die de waarheid vangen', all: 'Alle studies tot nu toe', wide: 'Gemiddelde breedte van een interval' },
      lab: { x: 'Gemiddeld gewicht (g)', truth: 'echt gemiddelde', hit: 'vangt de waarheid', miss: 'mist ze' },
      q: 'Je gebruikt vier keer zoveel vissen per studie. Wat gebeurt er met het aandeel 95%-intervallen dat mist?',
      o: ['Die wordt kleiner', 'Het blijft ongeveer 5%', 'Het wordt groter'],
      a: 1,
      why: 'Grotere steekproeven maken elk interval smaller, en precies zoveel smaller dat er nog altijd 5% mist. Dat aandeel hangt af van het betrouwbaarheidsniveau, niet van de steekproefgrootte.',
      tries: [
        'Ga van 30 naar 120 vissen. Wat verandert er, en wat niet?',
        'Zet het niveau op 50%, en dan op 99%. Wat betaal je voor meer betrouwbaarheid?',
        'Kies met je vinger één interval en bedek de lijn van het echte gemiddelde. Kon je zien of het een van de missers is?'
      ],
      find: 'De 95% beschrijft de methode: als je de studie steeds opnieuw doet, bevat ongeveer 95% van de intervallen de echte waarde. Het is geen uitspraak over jouw ene interval, dat de waarheid bevat of niet. In werkelijkheid heb je alleen dat ene, zonder de lijn van het echte gemiddelde. De intervallen die missen, zijn geen fouten. Ze zijn de prijs voor een methode die 95 van de 100 keer werkt.'
    },
    '4.2': {
      tab: 'p-waarde',
      title: 'Hoe verbaasd moet je zijn?',
      lead: 'Je vergelijkt de hoogte van planten in twee groepen. De bovenste grafiek toont welke verschillen het toeval alleen je zou geven als de groepen niet echt verschilden. Verschuif daarna het verschil dat je hebt waargenomen.',
      params: { d: 'Waargenomen verschil (cm)', sd: 'Standaardafwijking van de planten (cm)', n: 'Planten per groep' },
      acts: {  },
      reads: { se: 'Standaardfout van het verschil', t: 't', p: 'p-waarde (rode oppervlakte)', ci: '95%-interval', zero: 'Nul ligt' },
      lab: {
        x: 'Verschil in gemiddelde hoogte (cm)',
        null: 'Als er niets aan de hand is',
        obs: 'waargenomen',
        ci: 'Je schatting, met haar 95%-interval',
        in: 'binnen het interval',
        out: 'buiten het interval'
      },
      q: 'Wat betekent p = 0,03?',
      o: [
        'De kans dat er geen effect is, is 3%',
        'Zonder effect komen gegevens die minstens zo extreem zijn in 3% van de studies voor',
        'Het effect is met 97% zekerheid echt'
      ],
      a: 1,
      why: 'De p-waarde wordt berekend alsof er geen effect is. Ze kan je dus niet zeggen hoe waarschijnlijk die aanname is.',
      tries: [
        'Verschuif het verschil tot p net onder 0,05 ligt. Wat gebeurt er op datzelfde moment met het interval?',
        'Houd het verschil op 2 cm en verander het aantal planten. Wanneer wordt hetzelfde verschil verrassend?',
        'Zoek een groot verschil met een grote p-waarde. Hoe verklaar je dat?'
      ],
      find: 'De rode oppervlakte is de p-waarde: hoe vaak het toeval alleen, zonder echt verschil, een resultaat geeft dat minstens zo extreem is als het jouwe. Het interval vertelt hetzelfde verhaal van de andere kant: het sluit nul uit precies wanneer p onder 0,05 ligt. Maar het interval zegt meer, want het toont ook hoe groot het verschil kan zijn. Vermeld daarom liever eerst het interval.'
    },
    '4.3': {
      tab: 'Echt of relevant',
      title: 'Eén millimeter, hoogst significant',
      lead: 'Twee groepen planten verschillen gemiddeld één millimeter, op een hoogte van twaalf centimeter. Niemand zou het merken. Meet nu steeds meer planten.',
      params: { d: 'Echt verschil (cm)', n: 'Planten per groep' },
      acts: { again: 'Meet andere planten' },
      reads: {
        p: 'p-waarde',
        diff: 'Geschat verschil',
        ci: '95%-interval',
        rel: 'Verschil, als deel van de hoogte',
        over: 'Kans dat een willekeurige plant van groep B de hoogste is'
      },
      lab: {
        x: 'Hoogte van een plant (cm)',
        plants: 'De twee groepen planten',
        a: 'groep A',
        b: 'groep B',
        dx: 'Verschil in gemiddelde hoogte (cm)',
        zoom: 'Het verschil, van dichtbij'
      },
      q: 'Het echte verschil is één millimeter. Kan dat hoogst significant worden?',
      o: ['Nee, het is te klein', 'Ja, met genoeg planten', 'Alleen per ongeluk'],
      a: 1,
      why: 'Meer planten maken de standaardfout kleiner, zonder einde. Vroeg of laat valt elk verschil dat niet precies nul is buiten de ruis.',
      tries: [
        'Houd het verschil op 0,1 cm en ga van 10 naar 100 000 planten. Volg p, en volg de twee bovenste krommen. Wat verandert er?',
        'Zet het verschil op 0,02 cm met 100 000 planten. Is dat significant?',
        'Nu het omgekeerde: 2 cm met 10 planten per groep. Herhaal dit een paar keer. Is een belangrijk verschil altijd significant?'
      ],
      find: 'De p-waarde zegt of je een verschil door de ruis heen kunt zien. Ze zegt niet of dat verschil ertoe doet. Met een heel grote steekproef wordt bijna alles significant. Met een heel kleine kan een belangrijk effect verborgen blijven. Vermeld dus de grootte van het effect, met zijn eenheid en zijn interval, en laat de biologie oordelen.'
    },
    '4.4': {
      tab: 'Power',
      title: 'Twee manieren om de weddenschap te verliezen',
      lead: 'De linkse kromme toont de verschillen die je mag verwachten als er geen effect is, de rechtse die je mag verwachten als het effect echt is. De stippellijn is je drempel: daarvoorbij beweer je dat er een effect is.',
      params: { d: 'Echt effect (cm)', sd: 'Standaardafwijking van de planten (cm)', n: 'Planten per groep', a: 'Significantieniveau α' },
      acts: {  },
      reads: { alpha: 'Vals alarm (type I), als er geen effect is', beta: 'Gemist effect (type II), als er een is', power: 'Power', need: 'Planten per groep voor 80% power' },
      lab: { x: 'Waargenomen verschil (cm)', h0: 'geen effect', h1: 'echt effect', alpha: 'vals alarm', beta: 'gemist effect', power: 'effect gevonden' },
      q: 'Je wilt een effect vinden dat half zo groot is. Hoeveel planten heb je nodig?',
      o: ['Twee keer zoveel', 'Ongeveer vier keer zoveel', 'Hetzelfde aantal'],
      a: 1,
      why: 'Het is weer de wortel. De standaardfout moet half zo groot worden, en dat kost vier keer zoveel planten.',
      tries: [
        'Verlaag α van 0,05 naar 0,001, voor alle zekerheid. Wat gebeurt er met de gemiste effecten?',
        'Hoeveel planten per groep vraagt een effect van 2 cm, bij een standaardafwijking van 3 cm? En een van 1 cm?',
        'Zet het aantal planten op 5. Zou je eraan beginnen als dit jouw studie was?'
      ],
      find: 'Je kunt op twee manieren verliezen: je beweert een effect dat niet bestaat, of je mist er een dat wel bestaat. Met dezelfde planten verhoogt het ene risico als je het andere verlaagt. Alleen meer gegevens (of minder ruis) verlagen beide. De power is de kans dat je een effect van een bepaalde grootte vindt, en je berekent die voor je begint. Voor 2 cm met een standaardafwijking van 3 cm heb je 37 planten per groep nodig om 80% te halen.'
    },
    '4.5': {
      tab: 'De dans',
      title: 'De dans van de p-waarde',
      lead: 'Het effect is echt, en het is elke keer hetzelfde. Dertig groepen doen dezelfde studie, elk met hun eigen planten. Hier zijn hun dertig p-waarden.',
      params: { d: 'Echt effect (cm)', n: 'Planten per groep' },
      acts: { again: 'Doe dertig andere studies', many: 'Doe 1000 studies' },
      reads: { sig: 'Studies met p onder 0,05', span: 'Laagste en hoogste p', pw: 'Verwacht aandeel (de power)', many: 'Significant op 1000 studies' },
      lab: { x: 'Studie', y: 'p-waarde (logaritmische schaal)', pt: 'Studie {i}: p = {p}', press: 'druk op de knop' },
      q: 'Dertig groepen doen dezelfde studie naar een echt effect van 2 cm, met 15 planten per groep. Hoezeer lijken hun p-waarden op elkaar?',
      o: ['Bijna gelijk', 'Allemaal onder 0,05, maar verschillend', 'Alles, van heel klein tot heel groot'],
      a: 2,
      why: 'De p-waarde wordt uit een steekproef berekend, dus ze varieert van steekproef tot steekproef, zoals elke statistiek. In een kleine studie varieert ze wild.',
      tries: [
        'Neem 60 planten per groep. Komt de dans tot rust?',
        'Haal het effect helemaal weg. Hoeveel van de 30 studies melden toch nog iets?',
        'Stel dat alleen de blauwe studies gepubliceerd worden. Wat zou een lezer geloven?'
      ],
      find: 'Een p-waarde is geen vaste eigenschap van een effect. Het is weer een trekking uit een verdeling. Met 15 planten per groep vindt minder dan de helft van de studies dit echte effect, en de andere melden “niets”. Dat betekent niet dat de studies elkaar tegenspreken. Een studie met genoeg power brengt de dans tot rust, en een studie herhalen leert je meer dan staren naar één p-waarde van 0,049.'
    },
    '5.1': {
      tab: 'Beslissingsboom',
      title: 'Welke test was het ook alweer?',
      lead: 'Twee vragen beslissen bijna alles: wat wil je weten, en wat voor gegevens heb je gemeten? Beantwoord ze een voor een, voor je eigen studie of voor een van de onze.',
      params: {  },
      acts: { study: 'Geef me een studie', clear: 'Begin opnieuw' },
      reads: { steps: 'Beantwoorde vragen', test: 'Test' },
      lab: {
        first: 'Beantwoord eerst de vragen. De code van de test waarbij je uitkomt, verschijnt hier.',
        ask: {
          q: 'Wat wil je weten?',
          groups: 'Hoeveel groepen vergelijk je?',
          pair: 'Waar komen de twee reeksen metingen vandaan?',
          shape2: 'Hoe zien de metingen eruit?',
          shape3: 'Hoe zien de metingen eruit?',
          shapeP: 'Hoe zien de verschillen binnen de paren eruit?',
          aim: 'Wat wil je zeggen over de twee gemeten variabelen?',
          line: 'Hoe ziet het verband eruit?',
          cells: 'Hoe groot zijn de kleinste verwachte aantallen in je tabel?'
        },
        say: {
          q: {
            compare: 'Verschillen groepen in iets dat ik gemeten heb?',
            relate: 'Gaan twee gemeten variabelen samen?',
            assoc: 'Hangen twee categorieën samen (ik heb geteld)?'
          },
          groups: { two: 'Twee', more: 'Drie of meer' },
          pair: { sep: 'Verschillende individuen', same: 'Dezelfde individuen, twee keer' },
          shape2: { normal: 'Ongeveer normaal', skew: 'Scheef, of met uitschieters' },
          shape3: { normal: 'Ongeveer normaal', skew: 'Scheef, of met uitschieters' },
          shapeP: { normal: 'Ongeveer normaal', skew: 'Scheef, of met uitschieters' },
          aim: { strength: 'Hoe sterk ze samengaan', predict: 'Hoeveel y verandert met x' },
          line: { straight: 'Ongeveer een rechte lijn', bent: 'Het blijft stijgen of dalen, maar niet in een rechte lijn' },
          cells: { big: 'Allemaal ongeveer 5 of meer', small: 'Minstens één onder ongeveer 5' }
        },
        test: {
          T: 't-toets voor twee steekproeven',
          PT: 'Gepaarde t-toets',
          PW: 'Rangtekentoets van Wilcoxon',
          MW: 'Mann-Whitney-U-toets',
          ANOVA: 'ANOVA, gevolgd door Tukey',
          KW: 'Kruskal-Wallis-toets, gevolgd door gecorrigeerde paarsgewijze tests',
          PEARSON: 'Pearsoncorrelatie',
          SPEARMAN: 'Rangcorrelatie van Spearman',
          REG: 'Regressie',
          CHI: 'Chi-kwadraattoets',
          FISHER: 'Exacte toets van Fisher'
        },
        note: {
          T: 'Vermeld het verschil tussen de gemiddelden, met zijn interval. In R gebruikt t.test() de versie van Welch, die geen gelijke varianties nodig heeft.',
          PT: 'Elk individu is zijn eigen controle, dus de variatie tussen individuen valt weg. De test werkt met de verschillen.',
          PW: 'De tegenhanger van de gepaarde t-toets, op de rangen van de verschillen.',
          MW: 'Hij vergelijkt rangen, dus één extreme waarde kan niet alles overheersen.',
          ANOVA: 'ANOVA zegt dat er ergens een verschil is. Tukey zegt waar. Zie experiment 5.2.',
          KW: 'De eerste test zegt dat niet alle groepen gelijk zijn, de tweede welke paren verschillen. Zie experiment 5.3.',
          PEARSON: 'Sterkte en richting van een lineair verband. Zie module 3.',
          SPEARMAN: 'De correlatie van de rangen. Ze vraagt of y blijft stijgen (of dalen) met x, in welke vorm ook.',
          REG: 'Een vergelijking, met een effect in echte eenheden: zoveel meer y per eenheid x. Zie module 6.',
          CHI: 'Hij vergelijkt je aantallen met de aantallen die je zonder samenhang zou verwachten. Zie experiment 5.4.',
          FISHER: 'Hij beantwoordt dezelfde vraag als de chi-kwadraattoets, en werkt ook bij kleine aantallen.'
        },
        case: {
          fert: 'Je geeft 15 planten mest en 15 andere planten niet. Na een maand meet je hun hoogte, die er ongeveer normaal uitziet.',
          hearts: 'Je meet de hartslag in rust van 12 vrijwilligers, en opnieuw na zes weken training. De veranderingen zien er ongeveer normaal uit.',
          sites: 'Je telt insecten in vallen op drie plaatsen, 12 vallen per plaats. In de meeste vallen zitten een paar insecten, in sommige heel veel.',
          light: 'Je kweekt kiemplanten onder zwak, matig en sterk licht, telkens 20 planten, en meet hun groei. De waarden zien er ongeveer normaal uit.',
          mass: 'Je kent de lichaamsmassa en het metabolisme van 40 zoogdieren, en je wilt weten hoeveel het metabolisme stijgt per kilogram.',
          flowers: 'Je noteert voor 80 planten of ze in de zon of in de schaduw staan, en of hun bloemen paars of wit zijn. In elke cel van de tabel staan minstens 10 planten.',
          rare: 'Je noteert voor 16 orchideeën of ze op kalk of op zand staan, en of er een schimmel aanwezig is. In een van de cellen verwacht je maar 4 planten.',
          parasites: 'Je telt de parasieten op 15 vissen uit het ene meer en 15 vissen uit het andere. Een paar vissen dragen extreme aantallen.',
          depth: 'Je meet het licht op veel dieptes in een meer. Eerst neemt het snel af, dan steeds trager. Hoe sterk gaan diepte en licht samen?'
        },
        hit: 'Die test zouden wij ook kiezen.',
        miss: 'Wij zouden ergens anders uitkomen. Lees de studie nog eens: welk antwoord past niet?'
      },
      q: 'Je vergelijkt het aantal parasieten op vissen uit twee meren, en een paar vissen dragen extreme aantallen. Welke test?',
      o: ['t-toets voor twee steekproeven', 'Mann-Whitney-U-toets', 'Chi-kwadraattoets'],
      a: 1,
      why: 'Je vergelijkt twee groepen, maar de waarden zijn scheef verdeeld. De Mann-Whitney-toets werkt met rangen, en extreme waarden brengen hem niet van de wijs.',
      tries: [
        'Vraag een paar studies en zoek voor elk de test.',
        'Volg de boom voor een eigen experiment. Is er een vraag die je nog niet kunt beantwoorden?',
        'Welke vraag ontbreekt in deze boom? (Experiment 5.5 gaat daarover.)'
      ],
      find: 'Bijna niemand kent alle tests uit het hoofd, en dat hoeft ook niet. Is je vraag een vergelijking, een verband of een samenhang tussen categorieën? Is de respons een getal of een categorie, en ziet ze er normaal uit? Een paar antwoorden brengen je bij de test. De boom neemt één ding aan zonder het te vragen: dat elke meting van een onafhankelijk individu komt. Is dat niet zo, dan is geen enkele tak juist. Aantallen, ja-of-neegegevens en gecensureerde tijden hebben hun eigen modellen (modules 9 en 15).'
    },
    '5.2': {
      tab: 'ANOVA, Tukey',
      title: 'Ergens, maar waar?',
      lead: 'Planten groeien onder zwak, matig en sterk licht. Links zie je elke plant, rechts de drie verschillen tussen de groepen, met gecorrigeerde intervallen.',
      params: {
        a: 'Echt gemiddelde, zwak licht (cm)',
        b: 'Echt gemiddelde, matig licht (cm)',
        c: 'Echt gemiddelde, sterk licht (cm)',
        sd: 'Standaardafwijking binnen een groep (cm)',
        n: 'Planten per groep'
      },
      acts: { again: 'Kweek andere planten' },
      reads: { f: 'F', p: 'p-waarde van de ANOVA', ba: 'Matig − zwak', ca: 'Sterk − zwak', cb: 'Sterk − matig' },
      lab: { y: 'Groei (cm)', low: 'zwak', medium: 'matig', high: 'sterk', dx: 'Verschil in gemiddelde groei (cm)', sig: 'interval sluit nul uit', ns: 'interval bevat nul' },
      q: 'De ANOVA geeft p < 0,001. Wat weet je nu?',
      o: ['De drie groepen verschillen allemaal', 'Minstens één groep verschilt van een andere', 'Sterk licht werkt het best'],
      a: 1,
      why: 'ANOVA stelt één vraag: kunnen al deze groepen hetzelfde gemiddelde hebben? Is het antwoord nee, dan moet je nog uitzoeken welke verschillen.',
      tries: [
        'De drie verschillen zijn alle drie echt. Kweek een paar keer andere planten: welk verschil verschijnt en verdwijnt steeds weer?',
        'Verhoog het aantal planten naar 80. Duikt dat verschil nu elke keer op?',
        'Maak de drie echte gemiddelden gelijk en trek steeds nieuwe planten. Hoe vaak slaat de ANOVA vals alarm?',
        'Verhoog de spreiding binnen de groepen van 2 naar 6 cm. Wat gebeurt er met F?'
      ],
      find: 'F vergelijkt de variatie tussen de groepen met de variatie erbinnen. Een grote F betekent dat minstens één gemiddelde afwijkt. Tukey bekijkt daarna alle paren en maakt de intervallen iets breder, als prijs voor meerdere vergelijkingen. En die intervallen zeggen hoe groot elk verschil is. Een paar waarvan het interval nul bevat, is daarmee niet bewezen gelijk: met 20 planten per groep blijft een echt verschil van 1 cm vaak verborgen.'
    },
    '5.3': {
      tab: 'Rangen',
      title: 'Wie er eerst was, ongeacht met hoeveel',
      lead: 'Twee keer dezelfde gegevens: links zoals je ze gemeten hebt, rechts als rangen (de laagste waarde krijgt 1, de volgende 2). De ene test gebruikt de waarden, de andere alleen de rangen.',
      params: { k: 'Groepen', shape: 'Vorm van de gegevens', n: 'Waarnemingen per groep', out: 'Eén extreme waarde in groep A' },
      opts: { k: { two: 'Twee', three: 'Drie' }, shape: { skew: 'Scheef', normal: 'Normaal' }, out: { no: 'Nee', yes: 'Ja' } },
      acts: { again: 'Trek andere gegevens', many: 'Doe 500 studies' },
      reads: {
        t: 'p, t-toets (waarden)',
        w: 'p, Mann-Whitney (rangen)',
        f: 'p, ANOVA (waarden)',
        kw: 'p, Kruskal-Wallis (rangen)',
        pw: 'Gecorrigeerde p per paar',
        many: 'Op 500 studies, p < 0,05 (waarden / rangen)'
      },
      lab: {
        y: 'Gemeten waarde',
        rank: 'Rang',
        a: 'plaats A',
        b: 'plaats B',
        c: 'plaats C',
        line: 'De horizontale lijnen tonen het gemiddelde van elke groep.',
        press: 'druk op de knop'
      },
      q: 'Eén waarde in groep A blijkt tien keer te groot. Wat gebeurt er met de test op de rangen?',
      o: ['Hij verandert evenveel als de t-toets', 'Hij verandert nauwelijks', 'Hij is niet meer bruikbaar'],
      a: 1,
      why: 'De hoogste waarde heeft de hoogste rang, of ze nu met een millimeter wint of met een kilometer.',
      tries: [
        'Voeg de extreme waarde toe en vergelijk de twee p-waarden. Kijk dan naar de lijnen in beide grafieken.',
        'Doe 500 studies met normale gegevens zonder extreme waarde. Wat kost de test op rangen je?',
        'Doe opnieuw 500 studies, met scheve gegevens en één extreme waarde. Wie wint nu?',
        'Neem drie groepen. Welke paren verschillen, na correctie?'
      ],
      find: 'Rangen gooien weg hoe ver de waarden uit elkaar liggen en behouden hun volgorde. Daarom hebben ze nauwelijks last van uitschieters en scheefheid. De prijs is klein: bij normale gegevens vindt de test op rangen iets minder effecten. Bij extreme waarden faalt juist de t-toets, omdat één enkele waarde zowel het gemiddelde als de spreiding opblaast. Bij drie groepen of meer zegt Kruskal-Wallis alleen dat er iets verschilt, en heb je nog gecorrigeerde tests per paar nodig.'
    },
    '5.4': {
      tab: 'Chi-kwadraat',
      title: 'Paars in de zon, wit in de schaduw',
      lead: 'Je noteert de kleur en de standplaats van 80 bloemen. Hangen de twee samen? De gevulde cirkels zijn je aantallen. De ringen tonen wat je zou verwachten als de standplaats er niet toe deed.',
      params: { a: 'Zonnig, paars', b: 'Zonnig, wit', c: 'Schaduw, paars', d: 'Schaduw, wit' },
      acts: {  },
      reads: { share: 'Paars in de zon / in de schaduw', x: 'Chi-kwadraat', p: 'p, chi-kwadraattoets', fish: 'p, exacte toets van Fisher', low: 'Kleinste verwachte aantal' },
      lab: {
        r0: 'zonnig',
        r1: 'schaduw',
        c0: 'paars',
        c1: 'wit',
        pic: 'Waargenomen en verwachte aantallen per cel',
        key: 'Onder elke cirkel: het waargenomen aantal, met het verwachte aantal tussen haakjes.',
        part: 'Bijdrage van elke cel aan chi-kwadraat',
        shaky: '(onder 5)',
        empty: 'Eén rij of kolom is leeg. Dan valt er niets te vergelijken.'
      },
      q: 'In de zon is 75% van de bloemen paars. Wanneer verwacht je dat chi-kwadraat nul is?',
      o: ['Als de vier aantallen gelijk zijn, en alleen dan', 'Als ook in de schaduw 75% van de bloemen paars is', 'Als er geen witte bloemen in de zon staan'],
      a: 1,
      why: 'De test vergelijkt aandelen. Als het aandeel paarse bloemen op beide standplaatsen gelijk is, zegt de standplaats niets over de kleur.',
      tries: [
        'Verander de schaduwrij tot cirkels en ringen samenvallen. Hoe zien de twee aandelen er dan uit?',
        'Deel alle aantallen door vijf (6, 2, 3, 5). De aandelen blijven dezelfde. Wat gebeurt er met p?',
        'Kijk nog eens naar die kleine aantallen. Hoe ver liggen de chi-kwadraattoets en de exacte toets van Fisher uit elkaar?'
      ],
      find: 'De verwachte aantallen volgen uit de totalen van de rijen en de kolommen alleen, alsof kleur en standplaats niets met elkaar te maken hebben. Elke cel voegt zijn eigen afstand tussen waargenomen en verwacht toe, en chi-kwadraat is de som. De grootte van de steekproef telt evenzeer als het patroon: dezelfde aandelen met minder planten bewijzen minder. Zakt een verwacht aantal onder ongeveer 5, dan wordt chi-kwadraat wankel en is de exacte toets van Fisher veiliger. (R past op een tabel van twee bij twee een kleine correctie toe, en wij ook.)'
    },
    '5.5': {
      tab: 'Pseudoreplicatie',
      title: 'Twee vissen en 240 hartslagen',
      lead: 'De ene zebravis krijgt een geneesmiddel, de andere niet. Je meet de hartslag van elke vis 120 keer. In dit experiment doet het geneesmiddel helemaal niets.',
      params: { fish: 'Vissen per groep', read: 'Metingen per vis', sf: 'Standaardafwijking tussen vissen (slagen per minuut)' },
      acts: { again: 'Neem andere vissen', many: 'Doe 500 studies' },
      reads: {
        naive: 'p, elke meting geteld',
        fair: 'p, één gemiddelde per vis',
        n: 'Metingen / vissen per groep',
        m1: 'Valse alarmen in 500 studies, elke meting',
        m2: 'Valse alarmen in 500 studies, per vis'
      },
      lab: {
        y: 'Hartslag (slagen per minuut)',
        c: 'controle',
        t: 'geneesmiddel',
        key: 'Elke wolk is één vis. De lijn is het gemiddelde van die vis.',
        none: 'onmogelijk met één vis',
        press: 'druk op de knop'
      },
      q: 'Je doet 120 metingen aan één behandelde vis en 120 aan één controlevis. Hoe groot is je steekproef per groep?',
      o: ['120', '1', '240'],
      a: 1,
      why: 'Het geneesmiddel ging naar één vis. De 120 metingen vertellen je veel over die vis, en bijna niets over vissen in het algemeen.',
      tries: [
        'Kijk naar de eerste p-waarde, en bedenk dat het geneesmiddel niets doet. Neem dan een paar keer andere vissen.',
        'Doe 500 studies. Hoe vaak slaat de naïeve test vals alarm?',
        'Vergelijk 3 vissen met 120 metingen met 20 vissen met 5 metingen. Welke studie vertrouw je?',
        'Zet de variatie tussen vissen op 0. Zit de naïeve test er dan nog naast?'
      ],
      find: 'Metingen aan dezelfde vis lijken op elkaar. Een test die elke meting als een aparte vis telt, denkt veel meer te weten dan hij weet, en met één vis per groep slaat hij in de meeste studies vals alarm. De oplossing is eenvoudig: vraag je af op welke eenheid je de behandeling toepaste (de vis, de tank, het perceel), en analyseer één waarde per eenheid. Meer metingen maken elke vis preciezer. Alleen meer vissen zeggen iets over vissen. (Module 14 toont hoe je alle metingen eerlijk gebruikt.)'
    },
    '6.1': {
      tab: 'Kleinste kwadraten',
      title: 'Teken je eigen lijn',
      lead: 'Grotere vissen dragen meer eitjes. Neem de twee blauwe handvatten vast en leg de lijn zo goed mogelijk door de punten. Vraag het daarna aan de computer.',
      params: { n: 'Aantal vissen', sq: 'Toon de kwadraten' },
      opts: { sq: { yes: 'Ja', no: 'Nee' } },
      acts: { best: 'Toon de beste lijn', far: 'Voeg een vreemde vis toe of haal hem weg', again: 'Vang andere vissen' },
      reads: { line: 'Jouw lijn: eitjes =', mine: 'Som van de gekwadrateerde residuen', over: 'Vergeleken met de beste lijn' },
      lab: {
        x: 'Lichaamslengte (cm)',
        y: 'Legselgrootte (eitjes)',
        len: 'lengte',
        pt: '{x} cm, {y} eitjes',
        left: 'Linkerhandvat, op {v} eitjes',
        right: 'Rechterhandvat, op {v} eitjes',
        min: 'dit is het minimum',
        more: '{p}% meer'
      },
      q: 'Er duikt een vis van 39,5 cm op met maar 40 eitjes. Wat doet de beste lijn?',
      o: ['Ze negeert deze vis', 'Ze buigt naar deze vis toe', 'Ze schuift omhoog'],
      a: 1,
      why: 'Het residu van die vis is groot, en het telt als kwadraat. De lijn kan het totaal sterk verlagen door toe te geven.',
      tries: [
        'Hoe dicht kom je op het oog bij het minimum?',
        'Toon de beste lijn en verschuif dan één handvat een beetje. Kun je een lijn vinden met een kleiner totaal?',
        'Voeg de vreemde vis toe en toon opnieuw de beste lijn. Wat gebeurt er met de helling? En met 20 vissen in plaats van 8?'
      ],
      find: 'Een residu is de verticale afstand tussen een punt en de lijn. De kleinste-kwadratenmethode kiest de lijn waarvoor de som van alle gekwadrateerde residuen zo klein mogelijk is, en er is precies één zo’n lijn. Door de kwadraten wegen verre punten zwaar, vooral als ze helemaal links of rechts liggen: daar werken ze als een hand aan het uiteinde van een hefboom. Kijk dus altijd naar de punten voor je de lijn vertrouwt.'
    },
    '6.2': {
      tab: 'summary(lm)',
      title: 'De kleine lettertjes lezen',
      lead: 'Dit drukt R af na een regressie. Druk op een getal in de tabel, en de grafiek toont waar het voor staat.',
      params: { b1: 'Echte helling (eitjes per cm)', sd: 'Ruis rond de lijn (eitjes)', n: 'Aantal vissen' },
      acts: { again: 'Vang andere vissen' },
      reads: { slope: 'Helling, met 95%-interval', s: 'Standaardfout van de residuen', r2: 'R²' },
      lab: {
        x: 'Lichaamslengte (cm)',
        y: 'Legselgrootte (eitjes)',
        pt: '{x} cm, {y} eitjes',
        cap: 'Coëfficiënten',
        say: {
          slope: 'De helling: een vis die 1 cm langer is, draagt gemiddeld {b} eitjes meer. Dit is het effect, met zijn eenheid.',
          int: 'Het intercept: de lijn voorspelt {a} eitjes voor een vis van 0 cm. Zo’n vis bestaat niet, dus zoek er niets achter.',
          se: 'De standaardfout van de helling is {se}. Met andere vissen zou de helling een beetje anders uitvallen, ergens tussen {lo} en {hi} (95%-interval).',
          t: 't is de schatting gedeeld door haar standaardfout: deze helling ligt {t} standaardfouten van nul. De p-waarde volgt daaruit.',
          s: 'De typische afstand tussen een vis en de lijn: {s} eitjes. De band toont één standaardfout van de residuen aan elke kant.',
          r2: 'R² is {r}: het deel van de variatie in legselgrootte dat verdwijnt als je het gemiddelde (streepjes) vervangt door de lijn.'
        }
      },
      q: 'Je verdubbelt de ruis rond de lijn. Wat gebeurt er met de helling?',
      o: ['Ze wordt half zo steil', 'Ze blijft ongeveer gelijk, maar je kent ze minder precies', 'Die verdubbelt'],
      a: 1,
      why: 'De helling hoort bij de vissen, de ruis bij de spreiding rond de lijn. Meer ruis maakt de standaardfout groter, niet de helling zelf.',
      tries: [
        'Druk één keer op elk getal in de tabel. Welk zou je in de samenvatting van je artikel zetten?',
        'Verhoog de ruis van 40 naar 150. Welke getallen veranderen, en welke blijven ongeveer gelijk?',
        'Zet de echte helling op 0 en vang een paar keer andere vissen. Hoe groot wordt de helling door toeval?',
        'Ga van 20 naar 250 vissen. Wat gebeurt er met de standaardfout, en wat met R²?'
      ],
      find: 'Van al deze getallen is de helling met haar interval het belangrijkst: ze zegt hoeveel y verandert met x, in echte eenheden. De standaardfout zegt hoe precies je haar kent, en t en p zeggen of je haar van nul kunt onderscheiden. R² zegt hoe dicht de punten bij de lijn liggen, en hangt dus af van de ruis en nauwelijks van het aantal vissen. Het intercept betekent alleen iets als x = 0 mogelijk is, zoals in het volgende experiment.'
    },
    '6.3': {
      tab: 'IJklijn',
      title: 'Boven de hoogste standaard: stilte',
      lead: 'Je hebt de absorbantie van zeven bekende eiwitconcentraties gemeten, in duplo, en je leest een onbekend monster af van de lijn. Het gekleurde deel is het bereik van je standaarden.',
      params: { c: 'Echte concentratie van het onbekende monster (mg/ml)', world: 'Wat de test doet boven 1,2 mg/ml', sd: 'Meetfout (absorbantie)' },
      opts: { world: { line: 'Blijft lineair', flat: 'Vlakt af' } },
      acts: { again: 'Meet opnieuw', show: 'Toon of verberg de waarheid' },
      reads: { eq: 'Gefitte lijn', a: 'Absorbantie van het onbekende monster', est: 'Afgelezen van de lijn', true: 'Echte concentratie', in: 'Vergeleken met de standaarden' },
      lab: {
        x: 'Eiwit (mg/ml)',
        y: 'Absorbantie',
        std: 'Standaard van {c} mg/ml: absorbantie {a}',
        kstd: 'standaarden',
        kest: 'jouw onbekende monster',
        ktrue: 'het onbekende monster, in werkelijkheid',
        kcurve: 'wat de test echt doet',
        hid: 'verborgen',
        in: 'binnen',
        ok: 'binnen hun bereik',
        out: 'boven de hoogste'
      },
      q: 'De absorbantie van het onbekende monster ligt boven je hoogste standaard. Wat doe je?',
      o: ['De lijn doortrekken en de concentratie aflezen', 'Het monster verdunnen en opnieuw meten', 'De hoogste standaard vermelden'],
      a: 1,
      why: 'Je standaarden zeggen niets over dat gebied. Door te verdunnen breng je het monster terug naar waar je de lijn wel kent.',
      tries: [
        'Lees een paar onbekende monsters onder 1,2 mg/ml af. Hoe ver zit je naast de waarheid?',
        'Neem nu een onbekend monster van 2,5 mg/ml, voor beide soorten test. Kun je aan de gegevens zien in welke van de twee je zit?',
        'Wat is hier het intercept? Is dat getal betekenisloos, zoals bij de vissen?'
      ],
      find: 'Binnen het bereik van de standaarden zet de lijn een absorbantie zonder moeite om in een concentratie. Daarboven geven twee verschillende werelden je dezelfde standaarden en totaal andere antwoorden, en niets in je gegevens zegt in welke wereld je leeft. Verdun dus, en meet opnieuw. Het intercept betekent hier wel iets: het is de absorbantie van de blanco, zonder eiwit.'
    },
    '6.4': {
      tab: 'LINE',
      title: 'Wat de residuen fluisteren',
      lead: 'Lineair, onafhankelijk (independent), normaal, gelijke variantie (equal variance): LINE. Bederf de gegevens expres en leer het spoor herkennen dat elk probleem in de residuen achterlaat.',
      params: { curve: 'Kromming', fan: 'Spreiding die toeneemt met x', skew: 'Scheve fouten', n: 'Aantal punten' },
      acts: { again: 'Trek andere gegevens' },
      reads: { b: 'Helling, met 95%-interval (echte waarde 2)', sw: 'p, Shapiro-Wilk (normale fouten?)', bp: 'p, Breusch-Pagan (gelijke spreiding?)' },
      lab: {
        x: 'x',
        y: 'y',
        fit: 'Voorspelde waarde',
        res: 'Residu',
        q: 'Verwacht bij een normale verdeling',
        key: 'Gezonde residuen vormen een wolk zonder vorm rond nul, overal even breed (bovenste grafieken), en volgen de lijn in de Q-Q-plot onderaan. De donkere lijn verbindt de gemiddelden van zes groepen residuen.'
      },
      q: 'De residuen vormen een kegel die naar rechts breder wordt. Welke voorwaarde is in gevaar?',
      o: ['Lineair', 'Normaal', 'Gelijke variantie'],
      a: 2,
      why: 'De spreiding rond de lijn neemt toe met de voorspelde waarde, en de standaardfouten gaan ervan uit dat ze overal gelijk is.',
      tries: [
        'Zet telkens één probleem aan. In welke grafiek merk je elk ervan het eerst?',
        'Neem een beetje scheefheid (0,3) met 20 punten, en dan met 1000. Wat zegt de Shapiro-Wilk-toets, en wat zeggen je ogen?',
        'Zet de kromming op 0,6. Waarschuwt een van de twee tests je?',
        'Welke letter van LINE heeft hier geen schuifregelaar, en waarom?'
      ],
      find: 'Kromming zie je als een boog in de residuen, ongelijke spreiding als een kegel, en scheve fouten als een bocht in de Q-Q-plot. De tests helpen, maar ze missen ernstige problemen in kleine steekproeven en klagen over onschuldige in grote. Kijk dus eerst. En let op wat ze niet testen: geen van beide is bedoeld om een kromme op te sporen. Voor onafhankelijkheid bestaat helemaal geen grafiek. Die ken je alleen als je weet hoe de gegevens verzameld zijn.'
    },
    '6.5': {
      tab: 'Kleiber',
      title: 'Van spitsmuis tot rat, langs één lijn',
      lead: 'Het metabolisme van 60 gesimuleerde zoogdieren, van 0,1 g tot 1 kg. Op de gewone schaal kruipen ze bijna allemaal samen in een hoek.',
      params: { scale: 'Assen', k: 'Echte exponent', sd: 'Ruis' },
      opts: { scale: { raw: 'Gewoon', log: 'Log-log' } },
      acts: { again: 'Meet andere dieren' },
      reads: { b: 'Helling, met 95%-interval', r2: 'R²', dbl: 'Dubbele massa: metabolisme', neg: 'Voorspeld metabolisme voor een dier van 0 g' },
      lab: {
        x: 'Lichaamsmassa (g)',
        xl: 'Lichaamsmassa (g, logaritmische schaal)',
        y: 'Metabolisme',
        yl: 'Metabolisme (logaritmische schaal)',
        res: 'Residu',
        pt: '{m} g: metabolisme {r}',
        neg: 'onder nul voor sommige dieren'
      },
      q: 'Een dier wordt twee keer zo zwaar. Wat gebeurt er met zijn metabolisme, bij een exponent van 0,75?',
      o: ['Die verdubbelt', 'Het stijgt met ongeveer 68%', 'Het stijgt met 75%'],
      a: 1,
      why: 'Twee tot de macht 0,75 is ongeveer 1,68. Grotere dieren verbranden meer, maar minder per gram.',
      tries: [
        'Bekijk de residuen op de gewone schaal. Welke twee problemen uit het vorige experiment herken je?',
        'Schakel over op log-logassen. Wat gebeurt er met de kromme, en wat met de kegel?',
        'Zet de echte exponent op 1. Wat zou dat betekenen voor het metabolisme per gram?'
      ],
      find: 'Op de gewone schaal is een rechte lijn het verkeerde model: het verband buigt, en de spreiding neemt toe met de massa. Neem je op beide assen logaritmen, dan verdwijnen beide problemen tegelijk. De helling van de nieuwe lijn is de exponent, dicht bij 0,75, zoals Max Kleiber in 1932 beschreef. Een exponent onder 1 betekent dat een gram muis meer verbrandt dan een gram rat.'
    },
    '6.6': {
      tab: 'Twee verklarende variabelen',
      title: 'De olifant stilhouden',
      lead: 'Een behandeling beïnvloedt de respons, en de lichaamsgrootte ook. Helaas kregen de grotere dieren ook meer van de behandeling. Wat is het effect van de behandeling zelf?',
      params: {
        r: 'Correlatie tussen behandeling en lichaamsgrootte',
        b: 'Echt effect van de behandeling',
        z: 'Echt effect van de lichaamsgrootte',
        inc: 'Lichaamsgrootte in het model',
        n: 'Aantal dieren'
      },
      opts: { inc: { no: 'Nee', yes: 'Ja' } },
      acts: { again: 'Meet andere dieren' },
      reads: {
        true: 'Echt effect van de behandeling',
        one: 'Schatting zonder lichaamsgrootte',
        two: 'Schatting met lichaamsgrootte',
        size: 'Geschat effect van de lichaamsgrootte'
      },
      lab: {
        x: 'Behandeling',
        y: 'Respons',
        yadj: 'Respons, met de lichaamsgrootte vast op 50',
        bx: 'Geschat effect van de behandeling',
        truth: 'waarheid',
        without: 'zonder lichaamsgrootte',
        with: 'met lichaamsgrootte',
        small: 'kleine dieren',
        mid: 'matig',
        large: 'grote dieren'
      },
      q: 'Grotere dieren kregen meer behandeling en reageren ook sterker. Je laat de lichaamsgrootte weg uit het model. Wat gebeurt er met het effect van de behandeling?',
      o: ['Je overschat het', 'Je onderschat het', 'Het blijft juist, maar minder precies'],
      a: 0,
      why: 'Een deel van wat de lichaamsgrootte doet, wordt aan de behandeling toegeschreven, omdat de twee samengaan.',
      tries: [
        'Kijk naar de kleuren in de linkergrafiek en zet dan de lichaamsgrootte in het model. Wat zie je gebeuren?',
        'Zet het echte effect van de behandeling op 0. Wat had je gepubliceerd zonder de lichaamsgrootte?',
        'Zet de correlatie op 0. Is het eenvoudige model nu fout? Vergelijk de twee intervallen.',
        'Verhoog de correlatie naar 0,9. Welke prijs betaalt het interval van het betere model?'
      ],
      find: 'In een model met meerdere verklarende variabelen is een coëfficiënt het effect van één ervan terwijl de andere gelijk blijven. Zo corrigeer je voor een verstorende variabele (module 3), tenminste als je die gemeten hebt en in het model zet. Zelfs zonder enige correlatie loont het om de lichaamsgrootte mee te nemen: ze verklaart een deel van de ruis, en het interval wordt smaller. Hangen de verklarende variabelen sterk samen, dan kunnen de gegevens ze nauwelijks uit elkaar houden en worden de intervallen breed. Alleen een experiment, waarin het lot de behandeling toewijst, beschermt je tegen verstorende variabelen waar je niet aan dacht.'
    },
    '6.7': {
      tab: 'Extrapolatie',
      title: 'Van muis naar olifant in één regel code',
      lead: 'Je past een model toe op zoogdieren tot 100 g. Dan vraag je R naar het metabolisme van een olifant van 4 000 kg. R aarzelt geen moment. (Beide assen zijn logaritmisch, dus een rechte lijn op de gewone schaal verschijnt hier als een kromme.)',
      params: { top: 'Zwaarste dier in je gegevens (g)', at: 'Massa waarvoor je voorspelt (g)', model: 'Jouw model', world: 'De echte wet, boven 100 g' },
      opts: { model: { line: 'Rechte lijn', power: 'Lijn op logschaal' }, world: { holds: 'Blijft dezelfde', bends: 'Buigt af' } },
      acts: { again: 'Meet andere dieren' },
      reads: { r2: 'R² binnen je gegevens', pred: 'Voorspelling', true: 'Waarheid', off: 'Voorspelling vergeleken met de waarheid', in: 'Deze massa is' },
      lab: {
        x: 'Lichaamsmassa (logaritmische schaal)',
        y: 'Metabolisme (logaritmische schaal)',
        data: 'jouw gegevens',
        fit: 'jouw model',
        truth: 'de waarheid',
        high: '{k} keer te hoog',
        low: '{k} keer te laag',
        close: 'ongeveer juist',
        inside: 'binnen je gegevens',
        outside: '{k} keer je zwaarste dier'
      },
      q: 'Je model heeft een R² van 0,95. Hoeveel zegt dat over zijn voorspelling voor een olifant?',
      o: ['De voorspelling is voor 95% betrouwbaar', 'Bijna niets', 'De fout is hoogstens 5%'],
      a: 1,
      why: 'R² beschrijft hoe goed het model past binnen je gegevens. Geen enkel dier in je gegevens komt ook maar in de buurt van een olifant.',
      tries: [
        'Voorspel voor 50 g, dan voor 1 kg, en zo verder. Waar gaat de rechte lijn de mist in?',
        'Neem het betere model, de lijn op logschaal. Wat als de echte wet boven 100 g afbuigt? Hadden je gegevens je kunnen waarschuwen?',
        'Pas je model toe op dieren tot slechts 5 g. Hoe goed doet het het bij 100 g?'
      ],
      find: 'Binnen het bereik van de gegevens doen beide modellen het redelijk, en hun R² ziet er prima uit. Ver daarbuiten leidt de verkeerde vorm tot absurde antwoorden. De betere vorm helpt alleen zolang de wet zelf doorloopt, en niets in je gegevens kan je zeggen of dat zo is. Voorspel dus binnen het bereik van je gegevens. Moet je toch verder, zeg dat dan, en behandel het antwoord als een gok.'
    },
    '7.1': {
      tab: 'Afgesneden as',
      title: 'Hoe je drie procent op een triomf laat lijken',
      lead: 'De behandelde planten halen 103, de controleplanten 100. Beide getallen kloppen, en ze blijven kloppen. Kies nu waar de as begint.',
      params: { a: 'Controle', b: 'Behandeld', from: 'De as begint bij' },
      acts: {  },
      reads: { real: 'Echt verschil', look: 'Balk van de behandelde planten, vergeleken met die van de controle', lie: 'Verschil op papier, vergeleken met het echte' },
      lab: { c: 'controle', t: 'behandeld', yours: 'Jouw grafiek: de as begint bij {v}', zero: 'De as begint bij 0', times: '{k} keer zo hoog' },
      q: 'Je laat de as beginnen bij 99. Hoeveel hoger lijkt de balk van 103 dan de balk van 100?',
      o: ['3% hoger', 'Twee keer zo hoog', 'Vier keer zo hoog'],
      a: 2,
      why: 'Boven 99 heeft de ene balk een hoogte van 1 en de andere een hoogte van 4. Je oog vergelijkt die hoogtes, en leest niet eerst de as.',
      tries: [
        'Verschuif het begin van de as van 0 naar 99. Vanaf welk punt zou je de grafiek misleidend noemen?',
        'Laat de controle winnen: 103 tegen 100. Werkt de truc in beide richtingen?',
        'Open de R-code. Waarom mag een grafiek met punten wel bij 95 beginnen?'
      ],
      find: 'Een balk lezen we aan zijn lengte, dus een balk moet bij nul beginnen. Snijd je de as af, dan blijft elk getal juist en is de indruk vals. Punten en lijnen lezen we aan hun plaats, en daar is een kortere as prima, zolang je het zegt. En vraag je af: is een verschil van 3% het tonen waard? Zo ja, toon het dan met zijn interval, in plaats van het groot te laten lijken.'
    },
    '7.2': {
      tab: 'Veel tests',
      title: 'De machine van het meervoudig testen',
      lead: 'Elk vakje is een test op iets dat niet bestaat: twee groepen uit dezelfde populatie. De rode vakjes komen er toch als significant uit.',
      params: { m: 'Aantal tests', a: 'Significantieniveau α' },
      acts: { again: 'Doe de tests opnieuw', many: 'Herhaal 500 keer', clear: 'Opnieuw beginnen' },
      reads: { now: 'Valse alarmen in deze reeks', th: 'Kans op minstens één', obs: 'Reeksen tot nu toe met minstens één', exp: 'Valse alarmen die je mag verwachten' },
      lab: { x: 'Aantal tests', y: 'Kans op minstens één vals alarm', pic: 'De p-waarden van alle tests' },
      q: 'Je doet 20 tests, en in geen enkele is er iets aan de hand. Hoe waarschijnlijk is minstens één significant resultaat?',
      o: ['5%', '36%', '64%'],
      a: 2,
      why: 'Elke test heeft 95% kans om stil te blijven. Dat alle twintig zwijgen, gebeurt in 0,95 tot de macht 20, of 36% van de reeksen.',
      tries: [
        'Doe de reeks van 20 tests tien keer. In hoeveel ervan vind je iets om te publiceren?',
        'Hoeveel tests heb je nodig om bijna zeker te zijn van een vals alarm?',
        'Verlaag α naar 0,001. Hoeveel tests kun je je nu veroorloven?'
      ],
      find: 'Een significantieniveau van 5% geldt voor één test. In een reeks groeit de kans op minstens één vals alarm snel: 1 − 0,95 tot de macht van het aantal tests, of 64% bij 20 tests. Niemand heeft dus een fout gemaakt als een van je 20 kenmerken significant is. Dat mag je verwachten als er helemaal niets gebeurt. Het volgende experiment toont twee manieren om daarvoor te corrigeren.'
    },
    '7.3': {
      tab: 'Correcties',
      title: 'Tienduizend genen en één eerlijke lijst',
      lead: 'Je vergelijkt 10 000 genen tussen controle- en tumormonsters. Slechts enkele daarvan veranderen echt (oranje). Elk punt is een gen: hoe verder opzij, hoe groter de verandering, en hoe hoger, hoe kleiner de p-waarde.',
      params: { real: 'Genen die echt veranderen', d: 'Grootte van hun verandering', n: 'Monsters per groep', how: 'Methode' },
      opts: { how: { raw: 'p < 0.05', bonf: 'Bonferroni', bh: 'Benjamini-Hochberg' } },
      acts: { again: 'Herhaal de studie' },
      reads: { found: 'Genen op je lijst', true: 'Waarvan echte', false: 'Waarvan valse alarmen' },
      lab: {
        x: 'Verschil (in standaardafwijkingen)',
        y: '−log10 van de p-waarde',
        kreal: 'gen dat echt verandert',
        kfalse: 'vals alarm op je lijst',
        kcut: 'jouw drempel',
        raw: 'p < 0.05',
        bonf: 'Bonferroni',
        bh: 'Benjamini-Hochberg',
        tp: 'Gevonden',
        fn: 'Gemist',
        fp: 'Valse alarmen',
        fdr: 'Vals deel van de lijst',
        cap: 'De drie methodes op dezelfde gegevens'
      },
      q: 'Hoeveel van de 9 800 genen die niet veranderen, komen zonder correctie ongeveer op je lijst terecht?',
      o: ['Ongeveer 5', 'Ongeveer 50', 'Ongeveer 490'],
      a: 2,
      why: 'Vijf procent van 9 800 is 490. Dat zijn er meer dan de echte, want dat zijn er hoogstens 200.',
      tries: [
        'Vergelijk de drie rijen van de tabel. Welke lijst zou je geven aan een collega die elk gen in het lab moet testen?',
        'Zet het aantal echte genen op 0. Welke methodes geven je nog een lijst?',
        'Neem 4 monsters per groep. Welke methode lijdt het meest?',
        'En met 20 monsters per groep?'
      ],
      find: 'Zonder correctie is het grootste deel van de lijst vals. Bonferroni deelt de drempel door het aantal tests: er glipt nauwelijks een vals alarm door, maar ook veel echte genen gaan verloren. Benjamini-Hochberg belooft iets anders: gemiddeld is hoogstens ongeveer 5% van de lijst vals. Zo vindt die methode veel meer echte genen, in ruil voor een paar valse. Voor een lijst die je verder gaat testen, is dat meestal de betere deal.'
    },
    '7.4': {
      tab: 'Vissen naar resultaat',
      title: 'Zoekt en gij zult iets vinden',
      lead: 'Een behandeling doet helemaal niets. Maar de eerste test stelt je teleur, dus kijk je wat verder: nog een kenmerk, één soort, één perceel… Elke stap klinkt redelijk.',
      params: { steps: 'Hoe ver je gaat', n: 'Planten per groep' },
      acts: { again: 'Kweek andere planten', many: 'Herhaal 500 keer' },
      reads: { tests: 'Tests die je gedaan hebt', low: 'Laagste p tot nu toe', sig: 'Resultaten onder 0,05', many: 'Studies waarin je iets vindt' },
      lab: {
        x: 'Test',
        y: 'p-waarde',
        y0: 'hoogte',
        y1: 'aantal bladeren',
        y2: 'zaadgewicht',
        press: 'druk op de knop',
        name: {
          all: 'hoogte, alle planten',
          var: '{a}, alle planten',
          sp: '{b}, alleen soort {a}',
          plot: '{b}, alleen perceel {a}',
          mon: '{b}, alleen maand {a}',
          out: '{a}, zonder de uitschieters'
        },
        paper: 'Je artikel: “De behandeling heeft een significant effect ({t}, {p}).” Niemand weet van de andere tests, tenzij je het vertelt.',
        nopaper: 'Nog niets onder 0,05. Het beste wat je hebt, is {t}, met {p}. Zullen we nog wat verder kijken?'
      },
      q: 'De behandeling doet niets. Je probeert drie kenmerken, twee soorten, drie percelen en drie maanden. Hoe vaak vind je iets met p < 0,05?',
      o: ['In 5% van de studies', 'In ongeveer 20% van de studies', 'In veel meer dan de helft van de studies'],
      a: 2,
      why: 'Je hebt meer dan twintig tests gedaan. Elk heeft zijn eigen kans op een vals alarm, en je stopt pas als er een afgaat.',
      tries: [
        'Zet de stappen een voor een. Bij welke stap vind je je eerste significante resultaat?',
        'Herhaal 500 keer bij stap 0, en nog eens bij stap 5.',
        'Meer planten helpen vast. Of toch niet? Probeer er 60 per groep.'
      ],
      find: 'De stappen zijn: (1) nog twee kenmerken, (2) elke soort, (3) elk perceel, (4) elke maand, (5) de uitschieters weglaten. Geen ervan is fraude, en elk getal is echt. Maar wie zoekt tot er iets opduikt, vindt bijna altijd iets, en meer planten helpen niet. Alleen de winnaar melden heet cherrypicking. Doen alsof je hem voorspeld had, heet HARKing: hypothesen opstellen nadat de resultaten bekend zijn (hypothesizing after the results are known). Verkennen mag, zolang je zegt hoeveel tests je gedaan hebt en de vondst op nieuwe gegevens opnieuw test.'
    },
    '7.5': {
      tab: 'Geen effect?',
      title: 'Afwezigheid van bewijs',
      lead: 'Een geneesmiddel verlaagt de bloeddruk, en je weet met hoeveel, want je stelt het zelf in. Een kleine studie met 4 patiënten per groep vindt “geen significant effect”. Wat mag je daaruit besluiten?',
      params: { d: 'Echt effect (mm Hg)', n: 'Patiënten per groep', need: 'Kleinste effect dat ertoe doet (mm Hg)' },
      acts: { again: 'Neem andere patiënten', many: 'Hoe vaak zou deze studie het vinden?' },
      reads: { p: 'p-waarde', diff: 'Geschat effect, met 95%-interval', say: 'Wat je mag zeggen', pw: 'Studies die p < 0,05 zouden halen' },
      lab: {
        y: 'Bloeddruk (mm Hg)',
        c: 'controle',
        t: 'behandeld',
        x: 'Daling van de bloeddruk (mm Hg)',
        zero: 'geen effect',
        need: 'effecten die ertoe doen',
        ki: 'schatting met 95%-interval',
        kt: 'de waarheid',
        press: 'druk op de knop',
        v1: 'een effect dat ertoe doet',
        v2: 'een effect, grootte onzeker',
        v3: 'een effect, maar te klein om ertoe te doen',
        v4: 'we kunnen het niet zeggen',
        v5: 'geen effect dat ertoe doet'
      },
      q: 'Acht patiënten, p = 0,30. Wat besluit je?',
      o: ['Het geneesmiddel werkt niet', 'Deze studie kan niet zeggen of het geneesmiddel werkt', 'Het geneesmiddel werkt, maar slechts een beetje'],
      a: 1,
      why: 'Met zo weinig patiënten verdrinkt zelfs een stevig effect meestal in de ruis. Kijk naar het interval: het bevat nul, maar ook effecten die ertoe doen.',
      tries: [
        'Neem een paar keer andere patiënten. Hoe vaak vind je het effect?',
        'Hoeveel patiënten per groep heb je nodig om het bijna altijd te vinden?',
        'Zet het echte effect op 0. Hoeveel patiënten heb je nodig voor je mag zeggen dat er geen effect is dat ertoe doet?'
      ],
      find: 'Niet significant betekent dat je geen verschil hebt aangetoond. Dat is een uitspraak over je studie, niet over het geneesmiddel. Kijk dus naar het interval. Is dat breed en reikt het tot bij de effecten die ertoe doen, dan luidt de eerlijke conclusie dat je het niet weet. Alleen met een smal interval dat onder alles blijft wat ertoe doet, mag je zeggen dat er geen relevant effect is, en daarvoor heb je meestal een grote studie nodig.'
    },
    '8.1': {
      tab: 'Zeven stappen',
      title: 'Van vraag naar zin in zeven stappen',
      lead: 'Dertig echte planten: tien controles, tien met behandeling 1 en tien met behandeling 2. Daarna werden ze gedroogd en gewogen. Jij beslist bij elke stap. (De gegevens zitten in R, onder de naam PlantGrowth.)',
      params: {  },
      acts: { restart: 'Begin opnieuw' },
      reads: { step: 'Stap', first: 'Meteen juist' },
      lab: {
        y: 'Drooggewicht (g)',
        n: 'Planten per groep',
        pw: 'Kans om het verschil te vinden (power)',
        d5: 'een verschil van 0,5 g',
        d10: 'een verschil van 1 g',
        mean: 'gemiddelde',
        median: 'mediaan',
        res: 'Residu (g)',
        q: 'Verwacht bij een normale verdeling',
        dx: 'Verschil in drooggewicht (g), gecorrigeerd 95%-interval',
        good: 'Goed.',
        bad: 'Denk nog eens na.',
        next: 'Volgende stap: {t}',
        name: { 1: 'Formuleren', 2: 'Ontwerpen', 3: 'Verkennen', 4: 'Controleren', 5: 'Test', 6: 'Interpreteren', 7: 'Communiceren' },
        ask: {
          1: 'Je begint met een idee: “de behandelingen doen iets”. Welke versie kun je testen?',
          2: 'Tien planten per groep, met een standaardafwijking van ongeveer 0,6 g. Wat kan dit ontwerp aantonen?',
          3: 'De gegevens zijn binnen. Wat doe je eerst, en wat zie je?',
          4: 'Voor je een p-waarde leest: laten de residuen een ANOVA toe?',
          5: 'Drie groepen, één gemeten respons, ongeveer normale residuen. Welke test?',
          6: 'De ANOVA geeft p = 0,016. Nu vergelijk je de paren. Wat heb je gevonden?',
          7: 'Welke zin zet je in je artikel?'
        },
        say: {
          1: { 0: 'De behandelingen zijn goed voor de planten', 1: 'Het gemiddelde drooggewicht verschilt tussen de drie groepen', 2: 'Behandeling 2 gaat winnen' },
          2: { 0: 'Alleen grote verschillen, van ongeveer 1 g', 1: 'Elk verschil dat bestaat', 2: 'Niets, 30 planten zijn altijd te weinig' },
          3: {
            0: 'Alle tests doen en dan naar de significante kijken',
            1: 'De planten verwijderen die er vreemd uitzien',
            2: 'Ze tekenen: behandeling 2 lijkt het hoogst, behandeling 1 het laagst, en de spreidingen lijken op elkaar'
          },
          4: {
            0: 'Nee, de punten liggen niet precies op de lijn',
            1: 'Ja: geen sterke verschillen in spreiding, en de punten volgen de lijn goed genoeg',
            2: 'Dat maakt niet uit met tien planten per groep'
          },
          5: { 0: 'ANOVA, gevolgd door Tukey', 1: 'Drie t-toetsen, één per paar', 2: 'Een chi-kwadraattoets' },
          6: {
            0: 'Alle groepen verschillen van elkaar',
            1: 'Beide behandelingen werken',
            2: 'Behandelingen 1 en 2 verschillen, en geen van beide is van de controle te onderscheiden'
          },
          7: {
            0: 'De behandeling had een significant effect op de plantengroei (p < 0,05).',
            1: 'Planten met behandeling 2 waren 0,87 g zwaarder dan met behandeling 1 (95%-interval 0,17 tot 1,56 g). Geen van beide behandelingen was te onderscheiden van de controle.',
            2: 'Behandeling 1 heeft geen effect op de plantengroei (p = 0,39).'
          }
        },
        back: {
          1: {
            0: 'Wat is “goed”? Je kunt het niet meten, dus geen enkel resultaat kan je ooit ongelijk geven.',
            1: 'Dit kun je meten, en het kan onjuist blijken. De nulhypothese is dat de drie gemiddelden gelijk zijn.',
            2: 'Misschien, maar waarom? Tenzij je vóór het experiment een reden had, is dit een gok over de uitkomst.'
          },
          2: {
            0: 'Met tien planten per groep vinden de meeste studies een verschil van 1 g, en minder dan de helft een verschil van 0,5 g. Dat weet je beter voor je begint. En let op: elke plant is hier een apart individu.',
            1: 'Kijk naar de oranje kromme. Bij tien planten per groep blijft een verschil van 0,5 g vaker wel dan niet verborgen.',
            2: 'Dat hangt af van de grootte van het effect. Kijk naar de blauwe kromme.'
          },
          3: {
            0: 'Dat is vissen (experiment 7.4). En je zou niet merken dat de gegevens ongeschikt zijn voor de test.',
            1: 'Alleen als je kunt aantonen dat er iets misging. Er vreemd uitzien is geen reden.',
            2: 'Kijk eerst, en beschrijf elke groep: midden, spreiding en vorm. Wat je nu ziet, is een vermoeden, dat de test moet bevestigen.'
          },
          4: {
            0: 'Dat liggen ze nooit. De vraag is of de afwijking ernstig is.',
            1: 'Behandeling 1 varieert iets meer dan behandeling 2, maar niet dramatisch. Had het er slecht uitgezien, dan stond Kruskal-Wallis klaar.',
            2: 'In kleine steekproeven maakt het juist het meest uit, want daar steunt de test het zwaarst op zijn voorwaarden.'
          },
          5: {
            0: 'ANOVA vraagt of er ergens een verschil is: F = 4,85, p = 0,016. Tukey zegt je waar, met een correctie omdat je drie vergelijkingen maakt.',
            1: 'Drie tests zonder correctie verhogen de kans op een vals alarm (experiment 7.2).',
            2: 'Dat is een test voor aantallen in categorieën. Hier heb je planten gewogen.'
          },
          6: {
            0: 'Twee van de drie intervallen bevatten nul.',
            1: 'Kijk naar de twee vergelijkingen met de controle: beide intervallen bevatten nul.',
            2: 'Alleen het interval van behandeling 2 min behandeling 1 blijft weg van nul. De twee vergelijkingen met de controle blijven onbeslist, en dat is niet hetzelfde als “geen verschil”.'
          },
          7: {
            0: 'Welke behandeling, in welke richting, en hoeveel? Deze zin verbergt alles wat een lezer nodig heeft.',
            1: 'De grootte van het verschil, de eenheid, de onzekerheid, en ook wat je niet gevonden hebt. Of 0,87 g ertoe doet, beslis jij als bioloog.',
            2: 'Dat heb je niet aangetoond. Het interval loopt van −1,06 tot +0,32 g, dus een stevig effect blijft mogelijk (experiment 7.5).'
          }
        }
      },
      q: 'De ANOVA van deze planten geeft p = 0,016. Is het werk klaar?',
      o: ['Ja, de behandelingen werken', 'Nee, je weet nog niet welke groepen verschillen, en hoeveel', 'Nee, p moet onder 0,01 liggen'],
      a: 1,
      why: 'De p-waarde van een ANOVA opent alleen de deur. Wat je wilt melden, is hoe groot de verschillen tussen de paren zijn, met hun intervallen.',
      tries: [
        'Doorloop de zeven stappen. Kies af en toe expres een fout antwoord, en lees de reactie.',
        'Welke stap sla je in je eigen werk meestal over?',
        'Schrijf je eigen versie van de laatste zin, voor een experiment dat je zelf gedaan hebt.'
      ],
      find: 'De weg is altijd dezelfde: stel een vraag waarop het antwoord nee kan zijn, ontwerp een studie die haar kan beantwoorden, bekijk de gegevens, controleer de voorwaarden, test, interpreteer de grootte van het effect met zijn onzekerheid, en meld alles eerlijk. Geen van die stappen is moeilijk. De fouten sluipen binnen als je er een overslaat.'
    },
    '8.2': {
      tab: 'Relevant?',
      title: 'Echt, maar is het zijn geld waard?',
      lead: 'Een nieuwe mest verhoogt de opbrengst van tarwe, maar kost ook meer. Vóór de proef heb je bepaald hoeveel extra opbrengst die kosten dekt. Nu zijn de resultaten er. Wat raad je aan?',
      params: { d: 'Echte extra opbrengst (t/ha)', n: 'Percelen per meststof', need: 'Extra opbrengst nodig om de kosten te dekken (t/ha)' },
      acts: { again: 'Herhaal de proef' },
      reads: { p: 'p-waarde', diff: 'Geschatte extra opbrengst, met 95%-interval', real: 'Is er een verschil?', big: 'Is het groot genoeg?' },
      lab: {
        x: 'Extra opbrengst (t/ha)',
        zero: 'geen verschil',
        need: 'dekt de kosten',
        yes: 'ja',
        nope: 'nee',
        cannot: 'niet te zeggen',
        small: 'Zeker te klein',
        large: 'Mogelijk groot genoeg',
        sig: 'Significant',
        ns: 'Niet significant',
        cap: 'Twee vragen, vijf antwoorden',
        v: { yes: 'Koop de mest', maybe: 'Hij werkt, misschien goed genoeg', small: 'Hij werkt, maar koop hem niet', no: 'Koop hem niet', dark: 'Je weet niet genoeg' },
        w: {
          yes: 'Het hele interval ligt boven de opbrengst die de mest terugbetaalt.',
          maybe: 'Er is een echt verschil, maar het interval bevat zowel lonende als teleurstellende waarden. Een grotere proef zou uitsluitsel geven.',
          small: 'Het verschil is significant, en zelfs de bovengrens van het interval betaalt de mest niet terug.',
          no: 'Je ziet geen duidelijk verschil, en het interval sluit alles uit wat de mest zou terugbetalen.',
          dark: 'Het interval bevat nul, en ook waarden die lonend zouden zijn. Deze proef was te klein om te beslissen.'
        }
      },
      q: 'De proef geeft p < 0,001. Moet de boer de mest kopen?',
      o: ['Ja', 'Alleen als de extra opbrengst groot genoeg is om de kosten te dekken', 'Nee'],
      a: 1,
      why: 'De p-waarde zegt dat er een verschil is. Of dat verschil het geld waard is, is een vraag over opbrengst en prijzen, niet over statistiek.',
      tries: [
        'Hou de echte extra opbrengst op 0,4 en ga van 4 naar 2 000 percelen. Welk advies geef je onderweg?',
        'Probeer elk van de vijf antwoorden te krijgen.',
        'Verlaag de nodige extra opbrengst naar 0,2. Is de biologie veranderd? En het advies?'
      ],
      find: 'Er zijn twee vragen: is het verschil echt, en is het groot genoeg om ertoe te doen? De p-waarde beantwoordt alleen de eerste. Het interval beantwoordt ze allebei, als je het naast een grens legt die je vooraf op biologische of economische gronden gekozen hebt. Die grens komt niet uit R. Ze moet van jou komen.'
    },
    '9.1': {
      tab: 'Dosis-respons',
      title: 'Pas de kromme met de hand aan',
      lead: 'Je stelt cellen bloot aan toenemende doses van een geneesmiddel, van 0 tot 10 eenheden, en telt de overlevenden. Verschuif de twee regelaars tot de kromme door de gegevens loopt. Laat dan de computer proberen.',
      params: { b0: 'Intercept, β₀', b1: 'Helling, β₁', n: 'Cellen per dosis' },
      acts: { fit: 'Toon of verberg de beste kromme', again: 'Herhaal het experiment' },
      reads: {
        ld: 'LD50 van jouw kromme',
        dev: 'Afwijking van jouw kromme (deviantie)',
        best: 'Kleinst mogelijke afwijking',
        coef: 'Beste kromme, β₀ en β₁',
        or: 'Oddsratio per eenheid dosis',
        ldb: 'LD50 van de beste kromme'
      },
      lab: {
        x: 'Dosis (willekeurige eenheden)',
        y: 'Aandeel in leven',
        you: 'jouw kromme',
        fit: 'beste kromme',
        pt: 'Dosis {d}: {a} van de {n} cellen in leven',
        none: 'geen, de kromme is vlak',
        out: '{v}, buiten de geteste doses',
        hidden: 'nog verborgen',
        sep: 'geen stabiele kromme met deze gegevens'
      },
      q: 'Welke grootheid geeft de dosis die de helft van de cellen doodt?',
      o: ['Het intercept β₀', 'De helling β₁', 'De verhouding −β₀/β₁'],
      a: 2,
      why: 'Bij de LD50 is de kans een half, dus zijn de odds 1 en de log-odds 0. Los β₀ + β₁ × dosis = 0 op en je krijgt −β₀/β₁.',
      tries: [
        'Zoek de kromme met de kleinste afwijking die je kunt vinden, en toon pas dan de beste.',
        'Zet β₀ op 3 en β₁ op −0,6, de waarden waarmee deze gegevens gesimuleerd zijn. Verlaag dan β₀ naar 1. In welke richting schuift de LD50?',
        'Verdubbel zowel β₀ als β₁. Wat gebeurt er met de LD50, en wat met de vorm?',
        'Neem 5 cellen per dosis en herhaal het experiment een paar keer. Vergelijk hoeveel de beste kromme beweegt met 200 cellen per dosis.'
      ],
      find: 'Logistische regressie zoekt de S-kromme met de kleinste afwijking, precies zoals jij met de hand deed. De kromme kan nooit buiten 0 en 1 komen, wat een rechte lijn wel zou doen. De helling zegt hoe scherp de overleving daalt: haar exponent is de oddsratio, de factor waarmee de odds op overleving vermenigvuldigd worden per extra eenheid dosis. De LD50 volgt uit beide coëfficiënten samen: −β₀/β₁.'
    },
    '9.2': {
      tab: 'Odds',
      title: 'Drie schalen voor één kans',
      lead: 'Een kans, de odds en de log-odds zeggen hetzelfde op drie schalen. Kies een kans en zet dan een stap op de log-oddsschaal.',
      params: { p: 'Kans waarvan je vertrekt', b: 'Stap in log-odds, β' },
      acts: {  },
      reads: { odds: 'Odds, voor en na', lo: 'Log-odds, voor en na', p: 'Kans, voor en na', or: 'Oddsratio, exp(β)', dp: 'Verandering van de kans' },
      lab: { p: 'kans', odds: 'odds', lo: 'log-odds', before: 'voor', after: 'na', off: 'buiten de schaal' },
      q: 'De log-odds stijgen met 1. Hoeveel stijgt de kans?',
      o: ['Altijd evenveel', 'Dat hangt af van waar je vertrekt', 'Met een factor 2,7'],
      a: 1,
      why: 'Rond een half maakt dezelfde stap een groot verschil, en dicht bij 0 of 1 nauwelijks. Wat gelijk blijft, is de oddsratio, exp(1) of ongeveer 2,7.',
      tries: [
        'Zet de kans op 0,75. Waarom zijn de odds precies 3?',
        'Hou de stap op 1 en vertrek van 0,5, en dan van 0,95. Vergelijk de verandering van de kans, en dan de oddsratio.',
        'Probeer de kans met de regelaar boven 1 te duwen.'
      ],
      find: 'Een kans zit opgesloten tussen 0 en 1. Odds lopen van 0 zonder bovengrens, en log-odds lopen vrij in beide richtingen, net als een rechte lijn. Daarom tekent logistische regressie haar rechte lijn op de log-oddsschaal. De prijs betaal je bij de interpretatie: een coëfficiënt β vermenigvuldigt de odds met exp(β), en hoeveel de kans verandert, hangt af van het vertrekpunt. Een oddsratio van 2 betekent niet “twee keer zo waarschijnlijk”.'
    },
    '9.3': {
      tab: 'Drie delen',
      title: 'Eén model, drie kostuums',
      lead: 'Elk gegeneraliseerd lineair model doet dezelfde drie dingen: het berekent een rechte lijn, buigt die met een linkfunctie, en voegt het soort toeval toe dat bij de gegevens past.',
      params: { fam: 'Wat meet je?', b0: 'Intercept, β₀', b1: 'Helling, β₁', x: 'Waarde van de verklarende variabele, x' },
      acts: {  },
      opts: { fam: { normal: 'Een lengte', binomial: 'Ja of nee', poisson: 'Een aantal' } },
      reads: { model: 'Dit heet', eta: '1. Lineaire voorspeller, β₀ + β₁x', mu: '2. Verwachte waarde, na de link', mean: '3. In woorden' },
      models: { normal: 'lineaire regressie', binomial: 'logistische regressie', poisson: 'poissonregressie' },
      words: { normal: 'metingen spreiden gelijkmatig rond {m}', binomial: '{m}% van de individuen zegt ja', poisson: 'aantallen variëren rond {m}, nooit onder nul' },
      lab: {
        s1: '1. De rechte lijn',
        s2: '2. De link',
        s3: '3. De data die je mag verwachten',
        x: 'x',
        eta: 'lineaire voorspeller',
        mu: 'verwachte waarde',
        out: { normal: 'gemeten waarde', binomial: 'uitkomst', poisson: 'aantal' },
        no: 'nee',
        yes: 'ja',
        identity: 'niet nodig',
        logit: 'logit-link',
        log: 'log-link'
      },
      q: 'Je schakelt over van een lengte naar een aantal. Welk van de drie delen blijft hetzelfde?',
      o: ['De rechte lijn', 'De link', 'De verdeling van de gegevens'],
      a: 0,
      why: 'De lineaire voorspeller β₀ + β₁x is in alle drie de modellen dezelfde. De link en de verdeling veranderen met het soort gegevens.',
      tries: [
        'Kies een aantal en maak de lineaire voorspeller 1,6. Welk aantal verwacht je? Kies dan ja of nee en maak hem 0,4. Welke kans hoort daarbij?',
        'Geef de lineaire voorspeller een negatieve waarde en schakel tussen de drie soorten. Welke laten een negatieve uitkomst toe?',
        'Kies een aantal en verhoog x. Wat gebeurt er met de breedte van de derde grafiek?'
      ],
      find: 'Lineaire, logistische en poissonregressie zijn één model in drie kostuums. Het eerste deel is de rechte lijn die je kent uit module 6. De link houdt de verwachte waarde binnen haar mogelijke bereik: tussen 0 en 1 voor een kans, boven 0 voor een aantal. Het laatste deel zegt hoe de gegevens rond die verwachte waarde spreiden.'
    },
    '9.4': {
      tab: 'Aantallen',
      title: 'Zoveel keer zoveel',
      lead: 'Je telt de mutaties per genoom in controlecellen en in cellen die aan een mutageen zijn blootgesteld. De balken tonen de genomen, de lijn toont wat het model verwacht.',
      params: { l0: 'Echt gemiddelde, controle', l1: 'Echt gemiddelde, mutageen', n: 'Genomen per groep', model: 'Gebruikt model' },
      opts: { model: { poisson: 'Poisson', normal: 'Normale fouten' } },
      acts: { again: 'Herhaal het experiment' },
      reads: {
        truth: 'Echte rate ratio',
        rr: 'Rate ratio, geschat (95%-interval)',
        diff: 'Verschil, geschat (95%-interval)',
        lo: 'Controle, gemiddelde en variantie',
        hi: 'Mutageen, gemiddelde en variantie'
      },
      lab: {
        x: 'Mutaties per genoom',
        c: 'controle',
        m: 'mutageen',
        fpois: 'verwacht door het poissonmodel',
        fnor: 'verwacht door een lineair model met normale fouten',
        pt: '{y} mutaties: {k} genomen'
      },
      q: 'De controlecellen hebben gemiddeld 3 mutaties, en de rate ratio is 2. Hoeveel verwacht je er na blootstelling aan het mutageen?',
      o: ['5', '6', '9'],
      a: 1,
      why: 'Een rate ratio vermenigvuldigt: 2 × 3 = 6. Ze zegt “zoveel keer zoveel”, en niet “zoveel meer”.',
      tries: [
        'Schakel over op normale fouten. Welke onmogelijke aantallen mutaties verwacht dit model in de controlegroep?',
        'Vergelijk het gemiddelde en de variantie in beide groepen. Welke voorwaarde van lineaire regressie is in gevaar?',
        'Herhaal het experiment een paar keer met 30 genomen per groep, en dan met 10. Hoe ver wijkt de geschatte rate ratio af van de echte?',
        'Maak de twee echte gemiddelden gelijk. Hoe vaak bevat het interval van de rate ratio 1?'
      ],
      find: 'In poissonregressie vermenigvuldigen effecten. De exponent van de coëfficiënt is een rate ratio: de factor waarmee het verwachte aantal verandert. De spreiding groeit mee met het gemiddelde, want bij een poissonverdeling is de variantie gelijk aan het gemiddelde. Een lineair model gaat uit van één spreiding voor beide groepen, dus het is te breed voor de kleine aantallen en te smal voor de grote, en het houdt plaats vrij voor negatieve aantallen mutaties.'
    },
    '9.5': {
      tab: 'Overdispersie',
      title: 'Als aantallen te veel variëren',
      lead: 'Je telt kolonies in een controlegroep en een behandelde groep. Echte aantallen variëren vaak meer dan een poissonmodel toelaat. Wat doet dat met je conclusie?',
      params: { th: 'θ (klein: veel extra variatie)', rr: 'Echte rate ratio', n: 'Platen per groep' },
      acts: { again: 'Herhaal de studie', many: 'Doe 500 studies' },
      reads: {
        pP: 'p, poisson',
        pN: 'p, negatief binomiaal',
        disp: 'Deviantie / vg van het poissonmodel',
        se: 'Standaardfouten, poisson en negatief binomiaal',
        th: 'θ, geschat uit de gegevens',
        many: 'Op 500 studies, significant bij 0,05'
      },
      lab: {
        c: 'controle',
        t: 'behandeld',
        y: 'Kolonies per plaat',
        x: 'Geschatte rate ratio, met 95%-interval',
        p: 'Poisson',
        nb: 'negatief binomiaal',
        nodiff: 'geen verschil',
        pt: '{y} kolonies',
        big: 'zeer groot: geen extra variatie te zien',
        notyet: 'druk op de knop om het te weten',
        share: 'Poisson {a}%, negatief binomiaal {b}%'
      },
      q: 'De behandeling doet niets, maar de aantallen variëren veel meer dan poisson toelaat. Wat doet het poissonmodel?',
      o: ['Het vindt niets', 'Het meldt vaak een significant effect', 'Het weigert dienst'],
      a: 1,
      why: 'Het poissonmodel houdt de extra variatie voor signaal. De intervallen zijn te smal, dus het slaat veel vaker alarm dan de beloofde 5%.',
      tries: [
        'Vergelijk de twee standaardfouten bij θ = 2, en nog eens bij θ = 20. Wat gebeurt er met de deviantie gedeeld door haar vrijheidsgraden?',
        'Zet de rate ratio op 1 en doe 500 studies met θ = 1, en nog eens met θ = 100. Wanneer mag je het poissonmodel vertrouwen?',
        'Ga terug naar θ = 2 en een rate ratio van 1,5. Hoeveel platen heeft het negatief binomiale model nodig om het effect in de meeste studies te vinden?'
      ],
      find: 'Het poissonmodel gaat ervan uit dat de variantie gelijk is aan het gemiddelde. Dat controleer je makkelijk: de residuele deviantie gedeeld door haar vrijheidsgraden moet dicht bij 1 liggen, en een veel grotere waarde is een waarschuwing. Het negatief binomiale model voegt één parameter toe, θ, en de variantie wordt λ + λ²/θ (met λ voor het gemiddelde). Is θ klein, dan geeft het poissonmodel veel te kleine standaardfouten en vindt het effecten die niet bestaan. Is θ groot, dan verdwijnt de extra term en komen de twee modellen overeen. Met weinig platen gaat ook het negatief binomiale model een beetje boven 5%, omdat θ zelf uit de gegevens geschat moet worden.'
    },
    '10.1': {
      tab: 'Batches',
      title: 'De signatuur die een kalender was',
      lead: 'Vierentwintig monsters, waarvan twaalf behandeld, gaan in twee runs door de sequencer. De tweede run meet anders dan de eerste, zoals machines dat doen. Beslis welke monsters in welke run gaan, of tik op een buisje om het te verplaatsen.',
      params: { lay: 'Indeling', eff: 'Echt effect van de behandeling', bat: 'Verschil tussen de runs' },
      opts: { lay: { week: 'Zoals ze binnenkwamen', random: 'Door het lot', block: 'Helft van elke groep per run' } },
      acts: { again: 'Neem andere monsters' },
      reads: { true: 'Echt effect', one: 'Schatting, run genegeerd', two: 'Schatting, run in het model', say: 'Deze indeling' },
      lab: {
        run: 'Run {n}',
        at: 'Behandeld monster {n}, verplaats naar de andere run',
        ac: 'Controlemonster {n}, verplaats naar de andere run',
        hint: 'Tik op een buisje om het naar de andere run te verplaatsen.',
        y: 'Expressie',
        c: 'controle',
        t: 'behandeld',
        stuck: 'niet te berekenen',
        v: { stuck: 'is niet te redden', single: 'gebruikt maar één run', even: 'is in evenwicht', uneven: 'is scheef, maar te corrigeren' }
      },
      q: 'Alle behandelde monsters zaten in run 1 en alle controles in run 2. Hoe corrigeer je achteraf voor de run?',
      o: ['De run in het model zetten', 'Dat kan niet', 'Het gemiddelde van elke run aftrekken'],
      a: 1,
      why: 'Behandeld en “run 1” zijn dezelfde monsters. Een verschil kan van allebei komen, en niets in de gegevens kan de twee uit elkaar halen.',
      tries: [
        'Begin met de monsters zoals ze binnenkwamen en vergelijk de schatting met de waarheid. Keer dan het verschil tussen de runs om.',
        'Verplaats één behandeld buisje naar de andere run. Wat wordt er mogelijk?',
        'Kies de helft van elke groep per run. Maakt het nog uit hoe groot het verschil tussen de runs is?',
        'Laat het lot een paar keer beslissen. Is de indeling altijd in evenwicht?'
      ],
      find: 'Vallen run en behandeling samen, dan kan geen enkele analyse ze scheiden en is de studie verloren, hoeveel genen je ook gemeten hebt. Komen beide groepen in beide runs voor, dan wordt het verschil tussen de runs een storing die je in het model kunt zetten. Loten zorgt daar meestal voor, en blokken (de helft van elke groep in elke run) garandeert het. Beide kosten je niets dan wat denkwerk voor je begint.'
    },
    '10.2': {
      tab: 'De echte n',
      title: 'Vierentwintig putjes, hoeveel muizen?',
      lead: 'Je hebt geld voor 24 putjes. Neem je 24 muizen met elk één putje, of 3 muizen met elk 8 putjes? Elke groep punten in de linkergrafiek is één muis.',
      params: { wells: 'Putjes per muis', sa: 'Standaardafwijking tussen muizen', sw: 'Standaardafwijking tussen putjes van één muis' },
      acts: { again: 'Herhaal de meting' },
      reads: { a: 'Aantal muizen', real: 'Echte standaardfout van het gemiddelde', claim: 'Standaardfout als je putjes telt', k: 'In werkelijkheid ben je' },
      lab: {
        x: 'Muis',
        y: 'Gemeten waarde',
        wx: 'Putjes per muis',
        se: 'Standaardfout van het gemiddelde',
        kreal: 'de waarheid',
        kclaim: 'wat je gelooft als elk putje telt',
        times: '{k} keer zo onzeker'
      },
      q: 'Je meet altijd 24 putjes. Welk plan geeft het preciezste gemiddelde?',
      o: ['1 muis, 24 putjes', '3 muizen, elk 8 putjes', '24 muizen, elk 1 putje'],
      a: 2,
      why: 'De muizen verschillen van elkaar, en alleen meer muizen kunnen dat uitmiddelen. Meer putjes per muis middelen alleen de ruis van de meting uit.',
      tries: [
        'Ga van 1 naar 24 putjes per muis en volg beide lijnen in de rechtergrafiek.',
        'Zet de variatie tussen muizen op 0. Verschillen de twee soorten replicaten nog?',
        'Maak de putjes heel ruizig (4) en de muizen bijna gelijk (0,5). Wanneer lonen technische replicaten?'
      ],
      find: 'De putjes zijn technische replicaten: ze vertellen je meer over dezelfde muis. De muizen zijn biologische replicaten, en je conclusie gaat over muizen. Tel je putjes, dan krijg je een kleine standaardfout die je niet verdiend hebt. Technische replicaten zijn nuttig als de meting zelf ruizig is, maar neem er per muis het gemiddelde van voor je iets anders doet. (In de praktijk kost een muis meer dan een putje, dus het beste plan is vaak een compromis.)'
    },
    '10.3': {
      tab: 'Blokken',
      title: 'Vrijdag is geen maandag',
      lead: 'Je kunt acht platen per dag verwerken, dus je 24 platen kosten drie dagen. En geen twee dagen zijn gelijk. Hoe hou je de dagen uit je resultaat?',
      params: { lay: 'Indeling', inc: 'Dag in het model', day: 'Verschil tussen de dagen', eff: 'Echt effect van de behandeling' },
      opts: { lay: { block: 'Vier van elk per dag', random: 'Door het lot over alle dagen' }, inc: { no: 'Nee', yes: 'Ja' } },
      acts: { again: 'Herhaal het experiment' },
      reads: { one: 'Effect, dag genegeerd', two: 'Effect, dag in het model', s: 'Residuele standaardafwijking, zonder / met dag', n: 'Behandelde platen per dag' },
      lab: {
        y: 'Gemeten waarde',
        yadj: 'Meetwaarde, gecorrigeerd voor de dag',
        d: 'dag {n}',
        c: 'controle',
        t: 'behandeld',
        bx: 'Effect van de behandeling, met 95%-interval',
        without: 'dag genegeerd',
        with: 'dag in het model'
      },
      q: 'Elke dag verwerk je vier behandelde platen en vier controles. Je vergeet de dag in het model te zetten. Wat gebeurt er?',
      o: ['De schatting zit er ver naast', 'De schatting is prima, maar het interval is veel te breed', 'Niets'],
      a: 1,
      why: 'Beide groepen delen de goede en de slechte dagen, dus het verschil ertussen blijft eerlijk. Maar de variatie tussen de dagen telt nog altijd mee als ruis.',
      tries: [
        'Zet met vier van elk per dag de dag in het model aan en uit. Wat gebeurt er met de schatting, en wat met het interval?',
        'Verdeel nu alle platen door het lot. Hoe zijn de behandelde platen over de dagen verspreid?',
        'Zet het verschil tussen de dagen op 0. Schaadt het om de dag in het model te hebben?'
      ],
      find: 'Een blok is een groep eenheden die op elkaar lijken: één dag, één plaat, één bak. Komt elke behandeling in elk blok voor, dan vergelijk je gelijk met gelijk, en kan het model het verschil tussen de blokken uit de ruis halen. Zo vind je effecten die anders zouden verdrinken. De vuistregel: maak blokken van wat je kent, en laat de rest aan het lot over.'
    },
    '10.4': {
      tab: 'Interactie',
      title: 'Dat hangt ervan af',
      lead: 'Een geneesmiddel verlaagt de expressie van een gen in normale cellen. Doet het dat ook in cellen met een mutatie? Je test alle vier de combinaties van genotype en geneesmiddel.',
      params: {
        ge: 'Effect van de mutatie',
        dr: 'Effect van het geneesmiddel in normale cellen',
        ix: 'Interactie: extra effect van het geneesmiddel in mutanten',
        sd: 'Standaardafwijking',
        n: 'Culturen per combinatie'
      },
      acts: { again: 'Herhaal het experiment' },
      reads: {
        e0: 'Effect van het geneesmiddel, normale cellen',
        e1: 'Effect van het geneesmiddel, mutante cellen',
        avg: 'Gemiddeld effect van het geneesmiddel',
        ix: 'Interactie'
      },
      lab: { y: 'Expressie', b0: 'zonder geneesmiddel', b1: 'met geneesmiddel', a0: 'normale cellen', a1: 'mutante cellen' },
      q: 'De twee lijnen in de grafiek lopen evenwijdig. Wat betekent dat?',
      o: ['Het geneesmiddel heeft geen effect', 'Het geneesmiddel heeft hetzelfde effect in beide genotypes', 'De genotypes verschillen niet'],
      a: 1,
      why: 'Evenwijdige lijnen stijgen of dalen evenveel. Het effect van het geneesmiddel hangt niet af van het genotype, dus er is geen interactie.',
      tries: [
        'Zet de interactie op 0. Wat doen de lijnen, en wat doet haar p-waarde?',
        'Zet het effect van het geneesmiddel op −3 en de interactie op 5. Wat gebeurt er met het gemiddelde effect, en wie zou je met dat getal helpen?',
        'Verlaag het aantal culturen naar 3. Kun je het beeld nog vertrouwen?'
      ],
      find: 'Lijnen die niet evenwijdig lopen, tonen een interactie: het effect van de ene factor hangt af van de andere. Dan is het gemiddelde effect een slechte samenvatting, zoals in de beginsituatie, waar het geneesmiddel de expressie in normale cellen verlaagt en in de mutant niets doet. Meld dus eerst de interactie. Je ziet haar alleen omdat je alle combinaties getest hebt. Had je het geneesmiddel alleen op normale cellen getest, dan had je het verhaal gemist. Module 13 gaat hier verder op in.'
    },
    '11.1': {
      tab: 'Beste uitzicht',
      title: 'Draaien tot hij het langst is',
      lead: 'Twee metingen per monster geven een wolk. Draai de blauwe as: elk punt werpt er zijn schaduw op. In welke richting spreiden de schaduwen het meest?',
      params: { deg: 'Richting van de as (graden)', r: 'Correlatie tussen de twee metingen' },
      acts: { pc: 'Toon of verberg de hoofdcomponenten', again: 'Neem andere monsters' },
      reads: { now: 'Variantie langs jouw as', share: 'Aandeel in het totaal', rest: 'Wat overblijft, loodrecht erop', best: 'Eerste hoofdcomponent' },
      lab: {
        pic: 'Een puntenwolk met een draaiende as',
        deg: 'Richting (graden)',
        var: 'Variantie langs de as',
        kd: 'monster',
        kp: 'zijn schaduw op de as',
        hid: 'verborgen'
      },
      q: 'De twee metingen zijn sterk gecorreleerd. Hoeveel van de variatie kan één enkele as tonen?',
      o: ['Precies de helft', 'Het grootste deel', 'Niets'],
      a: 1,
      why: 'Gaan de twee samen, dan is de wolk lang en smal. Een as in de lengterichting vangt bijna alles.',
      tries: [
        'Draai de as tot de variantie zo groot mogelijk is, en toon dan de hoofdcomponenten.',
        'Lees de variantie af langs de beste richting en loodrecht erop. Wat is hun som, en verandert die ooit?',
        'Zet de correlatie op 0. Is één richting nog veel beter dan de andere?'
      ],
      find: 'De eerste hoofdcomponent is de richting waarin de gegevens het meest spreiden. De tweede staat er loodrecht op en neemt wat overblijft. Door de assen te draaien verlies je niets, want de totale variantie blijft gelijk. Je verliest pas iets als je de componenten weglaat die weinig bijdragen, en dat is een koopje als de metingen gecorreleerd zijn. Met 4 of 20 000 dimensies werkt het net zo, alleen kunnen we het niet meer tekenen.'
    },
    '11.2': {
      tab: 'Scores',
      title: 'Niemand vertelde het over de soorten',
      lead: 'Vier metingen aan elk van 150 irissen, of 500 genen in 40 monsters. PCA perst ze samen tot één plat beeld, zonder te weten welke bloem of patiënt welke is.',
      params: { data: 'Gegevens', lab: 'Toon de groepen', sh: 'Genen: verschuiving in tumoren', k: 'Genen: hoeveel er verschillen' },
      opts: { data: { iris: 'Irissen', genes: 'Genen (gesimuleerd)' }, lab: { no: 'Nee', yes: 'Ja' } },
      acts: { again: 'Simuleer andere genen' },
      reads: { p1: 'Variatie in PC1', p2: 'Variatie in PC1 en PC2 samen', n95: 'Componenten nodig voor 95%', top: 'Top tien van PC1: genen die echt verschillen' },
      lab: {
        pic: 'Scores van de monsters',
        scree: 'Aandeel in de variatie',
        load: 'Ladingen',
        gene: 'Gen',
        gload: 'Gewicht in PC1 (absolute lading)',
        h: 'gezond',
        t: 'tumor',
        kg: 'gen dat echt verschilt'
      },
      q: 'Bij de genen tonen PC1 en PC2 maar ongeveer 15% van de variatie. Is het beeld waardeloos?',
      o: ['Ja, 85% ontbreekt', 'Nee, de groepen kunnen nog altijd duidelijk opvallen', 'Alleen als PC1 onder 10% ligt'],
      a: 1,
      why: 'Het grootste deel van de variatie is ruis die elk gen voor zichzelf heeft. Wat veel genen delen, komt in de eerste component terecht.',
      tries: [
        'Bekijk de irissen zonder de groepen. Hoeveel groepen zou je zien? Toon ze dan.',
        'Neem de genen en verlaag de verschuiving stap voor stap. Wanneer smelten de groepen samen?',
        'Welke genen wegen het zwaarst in PC1? En als er maar 5 genen verschillen?',
        'Vergelijk de staafdiagrammen van beide datasets. Waar zit de elleboog?'
      ],
      find: 'De scores zijn de plaatsen van je monsters in het nieuwe beeld: monsters die dicht bij elkaar liggen, lijken op elkaar. De ladingen zeggen welke metingen een component vormen. Het staafdiagram (de screeplot) toont hoeveel elke component bijdraagt. PCA vond de groepen zonder dat iemand het iets vertelde, en daarom is het een fijne manier om je gegevens te verkennen. Maar het is geen test, en een kloof die je ziet, is een hypothese voor het volgende experiment.'
    },
    '11.3': {
      tab: 'Schalen',
      title: 'Wie het hardst roept',
      lead: 'Dezelfde irissen, maar jij mag de eenheid van één meting kiezen: de lengte van het kroonblad. Aan de bloemen verandert er niets.',
      params: { unit: 'Eenheid van de kroonbladlengte (de andere blijven in cm)', sc: 'Schaal eerst elke variabele' },
      opts: { unit: { m: 'm', cm: 'cm', mm: 'mm', um: 'µm' }, sc: { no: 'Nee', yes: 'Ja' } },
      acts: {  },
      reads: { sd: 'Standaardafwijkingen van de vier variabelen', p1: 'Variatie in PC1', w: 'Deel van PC1 dat de kroonbladlengte uitmaakt' },
      lab: { pic: 'Scores van de bloemen', load: 'Gewicht in PC1 (absolute lading)' },
      q: 'Je drukt de kroonbladlengte uit in micrometer in plaats van centimeter, zonder te schalen. Wat wordt PC1?',
      o: ['Hetzelfde als tevoren', 'Bijna alleen de kroonbladlengte', 'Bijna alleen de drie andere'],
      a: 1,
      why: 'De getallen worden 10 000 keer groter, en hun standaardafwijking ook. PCA zoekt variantie, en vindt ze daar.',
      tries: [
        'Doorloop de vier eenheden zonder te schalen. In welke eenheid verdwijnt de kroonbladlengte?',
        'In micrometer toont PC1 100% van de variatie. Is dat goed nieuws?',
        'Zet nu het schalen aan en doorloop de eenheden opnieuw.'
      ],
      find: 'PCA volgt de variantie, en de variantie hangt af van de eenheid. Zonder schalen wint de variabele met de grootste getallen, of ze nu interessant is of niet. Schalen deelt elke variabele door haar eigen standaardafwijking, zodat ze allemaal als gelijken beginnen en de eenheid er niet meer toe doet. Laat het alleen weg als alle variabelen dezelfde eenheid hebben en je wilt dat variabelen die meer variëren ook zwaarder tellen.'
    },
    '11.4': {
      tab: 'Batch of biologie',
      title: 'Wie roept daar?',
      lead: 'Veertig monsters, gezond en tumor, gingen door twee sequencing-runs. Het beeld toont twee nette groepen. Maar groepen van wat?',
      params: { bat: 'Verschuiving tussen de runs (61 genen)', bio: 'Verschuiving tussen gezond en tumor (50 genen)', col: 'Kleur volgens', lay: 'Indeling' },
      opts: { col: { group: 'Weefsel', batch: 'Run' }, lay: { cross: 'Beide weefsels in beide runs', same: 'Elk weefsel in zijn eigen run' } },
      acts: { again: 'Neem andere monsters' },
      reads: { g1: 'PC1 / PC2 verklaard door het weefsel (R²)', b1: 'PC1 / PC2 verklaard door de run (R²)', say: 'PC1 volgt' },
      lab: {
        pic: 'Scores van de monsters',
        h: 'gezond',
        t: 'tumor',
        r1: 'run 1',
        r2: 'run 2',
        batch: 'de run',
        bio: 'het weefsel',
        none: 'geen van beide duidelijk',
        same: 'allebei, en je kunt niet zeggen welke'
      },
      q: 'De monsters vormen twee duidelijke groepen langs PC1. Wat doe je eerst?',
      o: ['Het artikel schrijven', 'De punten kleuren volgens run, dag en plaat', 'Alle genen testen'],
      a: 1,
      why: 'PC1 toont de grootste bron van variatie, wat die ook is. Voor je het biologie noemt, moet je de kalender uitsluiten.',
      tries: [
        'Bekijk het beeld gekleurd volgens weefsel. Kleur het dan volgens run.',
        'Waar duikt het weefsel op in het beeld?',
        'Haal de verschuiving tussen de runs weg. Wat volgt PC1 nu?',
        'Geef elk weefsel zijn eigen run. Kan een kleur je nog helpen?'
      ],
      find: 'PCA vindt het luidste signaal en weet niet waar het vandaan komt. Hier is dat de run, en komt de biologie pas op de tweede plaats. Het beeld kleuren volgens alles wat je over de monsters weet, is een goedkope controle, en een van de beste toepassingen van PCA. Gingen beide weefsels door beide runs, dan kun je nog corrigeren voor de run. Had elk weefsel zijn eigen run, dan zijn de twee één en hetzelfde, en kan geen beeld of model ze scheiden (experiment 10.1).'
    },
    '12.1': {
      tab: 'Seeds',
      title: 'Toeval, maar elke keer hetzelfde toeval',
      lead: 'Je simuleert het gewicht van 24 muizen en test het verschil. Dan voert een collega je script uit. Krijgt die dezelfde p-waarde? Druk twee keer op de knop.',
      params: { set: 'set.seed() bovenaan', seed: 'Seed', extra: 'Een extra toevalsstap vóór de simulatie' },
      opts: { set: { no: 'Nee', yes: 'Ja' }, extra: { no: 'Nee', yes: 'Ja' } },
      acts: { go: 'Voer het script uit', clear: 'Maak de tabel leeg' },
      reads: { n: 'Uitvoeringen in de tabel', same: 'Laatste twee identiek' },
      lab: {
        start: 'Er is nog niets uitgevoerd.',
        run: 'Run',
        seed: 'Seed',
        first: 'Eerste drie gewichten',
        diff: 'Verschil',
        now: 'laatste',
        ago: '{n} eerder',
        none: 'geen',
        cap: 'Jouw uitvoeringen, de laatste bovenaan',
        key: 'Vet: uitvoeringen met precies dezelfde uitkomst. Een sterretje duidt een uitvoering met de extra toevalsstap aan.',
        yes: 'ja',
        no: 'nee'
      },
      q: 'Twee mensen voeren hetzelfde script uit met dezelfde seed. Wat krijgen ze?',
      o: ['Vergelijkbare getallen', 'Precies dezelfde getallen', 'Andere getallen, want het is toeval'],
      a: 1,
      why: 'De computer berekent zijn toevalsgetallen uit de seed. Hetzelfde begin geeft dezelfde reeks, tot op de laatste decimaal.',
      tries: [
        'Voer het script drie keer uit zonder seed, en dan drie keer met.',
        'Neem een andere seed. Is je resultaat juist voor de ene seed en fout voor de andere?',
        'Hou de seed en voeg de extra toevalsstap toe. Waarom volstaat een seed alleen niet?'
      ],
      find: 'Een seed legt de reeks toevalsgetallen vast, zodat iedereen die het script uitvoert jouw getallen krijgt. Dat geldt zolang het script en de versies van de software dezelfde blijven: één extra toevalsstap verschuift alles wat erna komt. Hou dus het hele script onder versiebeheer en noteer de versies (sessionInfo() in R, of het pakket renv). En een waarschuwing: probeer geen seeds uit tot de p-waarde je bevalt. Dan ben je weer aan het vissen.'
    },
    '12.2': {
      tab: 'Gennamen',
      title: 'Het gen dat een datum werd',
      lead: 'Je typt gennamen in een spreadsheet, en het programma wil behulpzaam zijn. Kijk wat er in de cellen overblijft.',
      params: { how: 'Opmaak van de kolom', new: 'Gennamen' },
      opts: {
        how: { general: 'Standaard (zoals gewoonlijk)', late: 'Tekst, achteraf ingesteld', text: 'Tekst, vooraf ingesteld' },
        new: { old: 'Oude namen', new: 'Nieuwe namen' }
      },
      acts: { clear: 'Verwijder mijn eigen namen' },
      reads: { bad: 'Beschadigde namen' },
      lab: {
        typed: 'Jij typte',
        cell: 'De cel bevat',
        what: 'Wat er gebeurde',
        ok: 'niets',
        date: 'gelezen als een datum',
        num: 'gelezen als een getal',
        cap: 'Eén kolom van een spreadsheet',
        own: 'Probeer zelf een naam en druk op Enter:'
      },
      q: 'SEPT2 is 2-Sep geworden. Je zet de opmaak van de kolom nu op tekst. Wat zie je?',
      o: ['SEPT2', '2-Sep', 'Een getal zoals 46267'],
      a: 2,
      why: 'De cel bevat de tekst die je typte niet meer. Ze bevat een datum, en een spreadsheet bewaart een datum als een aantal dagen.',
      tries: [
        'Zet de opmaak achteraf op tekst. Kun je nog achterhalen welk gen het was?',
        'Typ een paar codes uit je eigen werk: monsters, stammen, percelen.',
        'Schakel over op de nieuwe gennamen. Wiens gedrag moest veranderen, dat van het programma of dat van de biologen?'
      ],
      find: 'Met de gewone instellingen vervangt een spreadsheet wat je typte door wat hij denkt dat je bedoelde, en hij zegt het je niet. Niemand kan het origineel achteraf herstellen. Zulke fouten zijn gevonden in een flink deel van de genlijsten die bij artikelen verschenen, en in 2020 kregen verschillende genen er zelfs een andere naam door. (In recente versies van sommige programma’s kun je dit uitzetten.) Stel de opmaak in voor je iets invoert, of beter: laat een script het originele bestand lezen, zodat elke wijziging genoteerd is en gecontroleerd kan worden.'
    },
    '12.3': {
      tab: 'Nette gegevens',
      title: 'Ruim eerst je tabel op',
      lead: 'Vier planten op twee soorten grond, gemeten op drie dagen. Wie deze tabel typte, begrijpt ze perfect. R niet. Voer de vier herstellingen uit, in welke volgorde je maar wilt.',
      params: {  },
      acts: { reset: 'Maak er weer een rommeltje van' },
      reads: { rows: 'Rijen × kolommen', obs: 'Metingen per rij', plot: 'Kun je er een grafiek van maken?' },
      lab: {
        cap: 'De tabel zoals ze nu is',
        dead: 'dood?',
        day: 'Dag',
        height: 'Hoogte (cm)',
        chalk: 'krijt',
        sand: 'zand',
        one: 'één',
        three: 'drie',
        can: 'ja, in één regel code',
        cannot: 'nog niet',
        todo: 'Nog te herstellen: {n}. De grafiek verschijnt als de tabel netjes is.',
        fix: {
          fill: 'Vul de lege cellen in: elke rij zegt welke grond',
          miss: 'Schrijf wat ontbreekt als NA, niet als opmerking',
          unit: 'Eén eenheid, en zet die in de naam van de kolom',
          long: 'Eén rij per meting, met de dag als variabele'
        }
      },
      q: 'De hoogtes staan in drie kolommen: dag 7, dag 14 en dag 21. Wat is daar mis mee?',
      o: ['Niets, het spaart plaats', 'De dag is een variabele, maar zit verstopt in de namen van de kolommen', 'Er zouden meer dagen moeten zijn'],
      a: 1,
      why: 'Je wilt de dag op de as van een grafiek of in een model zetten, en daarvoor heeft hij een eigen kolom nodig.',
      tries: [
        'Voer de herstellingen een voor een uit. Welke verandert de vorm van de tabel?',
        'Eén plant werd in millimeter gemeten. Had je dat gemerkt in een tabel van 4 000 rijen?',
        'Welke informatie verlies je als “dood?” NA wordt, en waar zou je die noteren?'
      ],
      find: 'In een nette tabel heeft elke variabele een kolom, elke waarneming een rij en elke cel één waarde. Zo’n tabel kan meteen in een grafiek of een model. Alles wat een mens in één oogopslag begrijpt (een lege cel die “zelfde als hierboven” betekent, een eenheid tussen de getallen, een opmerking) is voor een computer een raadsel. Verzamel je gegevens van bij het begin in deze vorm, en schrijf er een lijstje bij dat elke kolom uitlegt: haar naam, haar betekenis en haar eenheid.'
    },
    '13.1': {
      tab: 'Eerst de interactie',
      title: 'Lees de laatste regel eerst',
      lead: 'Planten groeien met weinig of veel water, op arme of rijke grond. Versleep de vier gemiddelden en kijk naar de tabel. Welke regel lees je eerst?',
      params: { sd: 'Standaardafwijking binnen een groep', n: 'Planten per combinatie' },
      acts: { flip: 'Helpt hier, schaadt daar', one: 'Alleen allebei samen', par: 'Geen interactie' },
      reads: {
        e0: 'Effect van rijke grond, weinig water',
        e1: 'Effect van rijke grond, veel water',
        avg: 'Gemiddeld effect van rijke grond',
        ix: 'Verschil tussen de twee effecten'
      },
      lab: {
        y: 'Biomassa (g)',
        n0: 'arme grond',
        n1: 'rijke grond',
        w0: 'weinig water',
        w1: 'veel water',
        src: 'Bron',
        ix: 'Water × grond',
        w: 'Water',
        n: 'Grond',
        cap: 'Tweewegs-ANOVA van de planten in de grafiek (vet: p onder 0,05)'
      },
      q: 'Rijke grond verhoogt de biomassa met 4 g bij weinig water, en verlaagt ze met 4 g bij veel water. Wat zegt het hoofdeffect van de grond?',
      o: ['Een sterk effect', 'Geen effect', 'Het is niet te berekenen'],
      a: 1,
      why: 'Het hoofdeffect is het gemiddelde van +4 en −4, en dat is 0. De tabel klopt, en toch is de conclusie “grond maakt niet uit” onzin.',
      tries: [
        'Druk op “Helpt hier, schaadt daar”. Welke regels van de tabel zijn significant?',
        'Versleep de punten tot de twee lijnen evenwijdig lopen. Wat gebeurt er met de interactie?',
        'Zoek een situatie waarin maar één van de vier combinaties eruit springt. Welke hoofdeffecten verschijnen er, en zijn ze waar?'
      ],
      find: 'Een tweewegs-ANOVA test drie dingen: twee hoofdeffecten en de interactie. Een hoofdeffect is een gemiddelde over de niveaus van de andere factor, en zo’n gemiddelde is alleen zinvol als de effecten op elkaar lijken. Lees dus eerst de interactie. Is die er, beschrijf dan het effect van de ene factor voor elk niveau van de andere, en noem de hoofdeffecten wat ze zijn: gemiddelden over omstandigheden die zich verschillend gedragen.'
    },
    '13.2': {
      tab: 'Type I, II, III',
      title: 'Drie antwoorden op één vraag',
      lead: 'Enkele planten gingen dood voor de oogst, dus de vier groepen zijn niet meer even groot. En plots hangt de p-waarde af van welke factor je eerst typt.',
      params: { sizes: 'Planten per combinatie', ew: 'Echt effect van water', en: 'Echt effect van rijke grond', ix: 'Echte interactie' },
      opts: { sizes: { equal: '6, 6, 6, 6', book: '4, 4, 6, 8', skew: '2, 9, 9, 2' } },
      acts: { again: 'Herhaal het experiment' },
      reads: { n: 'Planten per combinatie', w: 'p voor water, over alle types', nu: 'p voor grond, over alle types', ix: 'p voor de interactie' },
      lab: {
        y: 'Biomassa (g)',
        n0: 'arm',
        n1: 'rijk',
        w0: 'droog',
        w1: 'nat',
        type: 'Kwadratensommen',
        w: 'p voor water',
        n: 'p voor grond',
        t1: 'Type I, water eerst',
        t1r: 'Type I, grond eerst',
        t2: 'Type II',
        t3: 'Type III (som-nul)',
        cap: 'Dezelfde gegevens, vier tabellen (vet: p onder 0,05)'
      },
      q: 'Wanneer geven alle types kwadratensommen hetzelfde antwoord?',
      o: ['Als de groepen even groot zijn', 'Als er veel planten zijn', 'Nooit'],
      a: 0,
      why: 'Bij gelijke groepen zijn de twee factoren onafhankelijk van elkaar, dus maakt het niet uit met welke je eerst rekening houdt.',
      tries: [
        'Begin overal met 6 planten en vergelijk de vier regels van de tabel.',
        'Neem 2, 9, 9, 2. De meeste natte planten staan nu op arme grond. Hoe ver lopen de p-waarden uit elkaar?',
        'Zet het effect van water op 0, hou een effect van 5 voor de grond, en neem de meest ongelijke groepen. Welk type beschuldigt het water zonder reden?',
        'Voeg een interactie toe. Welke types veranderen het meest?'
      ],
      find: 'In een ongebalanceerd ontwerp overlappen de factoren: staan de meeste natte planten op arme grond, dan hoort een deel van de variatie bij allebei. Type I geeft dat deel aan de factor die je eerst typte. Type II test elk hoofdeffect na het andere, in welke volgorde ook, en is een goede keuze zonder sterke interactie. Type III corrigeert voor alles, ook voor de interactie, en vraagt een speciale codering (experiment 13.4). Geen ervan is fout, maar ze beantwoorden verschillende vragen. De gewone aov() van R gebruikt type I, dus kijk eerst na hoe groot je groepen zijn.'
    },
    '13.3': {
      tab: 'Simpele effecten',
      title: 'En waar precies?',
      lead: 'De interactie is er. Nu wil je weten onder welke omstandigheden de voeding helpt. Drie doses, twee waterniveaus, en veel mogelijke vergelijkingen.',
      params: { within: 'Vergelijk', adj: 'Correctie', e: 'Effect van de volle dosis, droog', ix: 'Extra effect van de volle dosis, nat', n: 'Planten per combinatie' },
      opts: { within: { water: 'Doses, binnen elk waterniveau', nutrient: 'Waterniveaus, binnen elke dosis' }, adj: { none: 'Geen', tukey: 'Tukey' } },
      acts: { again: 'Herhaal het experiment' },
      reads: { ix: 'p voor de interactie', k: 'Vergelijkingen', sig: 'Significant', df: 'Vrijheidsgraden' },
      lab: { y: 'Biomassa (g)', nx: 'Voeding', n0: 'geen', n1: 'half', n2: 'vol', w0: 'droog', w1: 'nat', dx: 'Verschil in biomassa (g), met 95%-interval' },
      q: 'Waarom doe je niet gewoon een aparte t-toets voor elk paar?',
      o: ['Een t-toets heeft meer planten nodig', 'Elke extra test is een extra kans op een vals alarm', 'Een t-toets kan niet overweg met water'],
      a: 1,
      why: 'Drie doses geven drie paren per waterniveau, dus zes tests. Dat is het meervoudig testen van module 7, langs de achterdeur.',
      tries: [
        'Vergelijk de doses binnen elk waterniveau, met en zonder correctie. Wat gebeurt er met de intervallen?',
        'Vergelijk nu de waterniveaus binnen elke dosis. Maakt de correctie nog verschil? Waarom (niet)?',
        'Zet beide effecten op 0 en herhaal het experiment vele keren zonder correctie. Hoe vaak wordt er iets significant?'
      ],
      find: 'Een simpel effect is het effect van de ene factor binnen één niveau van de andere. Geschatte marginale gemiddelden (emmeans in R) halen ze uit het hele model, zodat elke vergelijking de variatie van alle planten gebruikt, en ze kunnen corrigeren voor het aantal vergelijkingen. De correctie werkt per niveau: met maar twee waterniveaus is er één vergelijking per dosis, en dan heeft Tukey niets te corrigeren. Kies de richting die bij je vraag past vóór je naar de resultaten kijkt.'
    },
    '13.4': {
      tab: 'De coderingsval',
      title: 'De test van niets',
      lead: 'Eén dataset, één model, één regel in de tabel: het effect van water, type III. Verander nu de codering van de factoren en kijk naar de p-waarde. Er is geen plant voor gesneuveld.',
      params: { code: 'Codering van de factoren', base: 'Referentieniveau van de grond', ix: 'Echte interactie', n: 'Planten per combinatie' },
      opts: { code: { treat: 'Treatment (standaard in R)', sum: 'Som-nul' }, base: { poor: 'Arm', rich: 'Rijk' } },
      acts: { again: 'Herhaal het experiment' },
      reads: { ask: 'Wat er echt getest wordt', d: 'Verschil', p: 'p voor “het effect van water”', ix: 'p voor de interactie' },
      lab: {
        y: 'Biomassa (g)',
        n0: 'arme grond',
        n1: 'rijke grond',
        w0: 'droog',
        w1: 'nat',
        gap: 'het verschil dat getest wordt',
        cod: 'Codering',
        c1: 'Treatment, referentie arm',
        c2: 'Treatment, referentie rijk',
        c3: 'Som-nul',
        cap: 'Type III-test van water, dezelfde gegevens (vet: p onder 0,05)',
        avg: 'water, gemiddeld over beide gronden',
        at0: 'water, alleen op arme grond',
        at1: 'water, alleen op rijke grond'
      },
      q: 'Je verandert het referentieniveau van de grond van arm naar rijk. Wat gebeurt er met de type III-test van water?',
      o: ['Niets, het zijn dezelfde gegevens', 'Die kan volledig veranderen', 'R geeft een foutmelding'],
      a: 1,
      why: 'Bij treatment-codering betekent “het effect van water”: het effect bij het referentieniveau van de grond. Een andere referentie is een andere vraag.',
      tries: [
        'Vergelijk de drie regels van de tabel. Welke zou je melden als het effect van water?',
        'Zet de interactie op 0. Hoe groot is het verschil tussen de drie coderingen nu?',
        'Kijk naar de dikke zwarte lijn in de grafiek terwijl je de codering verandert.'
      ],
      find: 'Met de standaardcodering van R (treatment-contrasten) en een interactie in het model kijkt een type III-test van water maar naar één soort grond. De uitvoer zegt daar niets over. Met som-nulcodering test je het effect van water gemiddeld over de gronden, en dat is wat de meeste mensen denken te lezen. Het is ook de belangrijkste reden waarom R en andere statistische programma’s het soms oneens zijn over dezelfde gegevens. Stel dus de contrasten in voor je type III vraagt, en vermeld in je artikel wat je gebruikt hebt.'
    },
    '14.1': {
      tab: 'Gedeeltelijk samenvoegen',
      title: 'Lenen bij de buren',
      lead: 'Acht zebravissen, waarvan sommige 20 keer gemeten zijn en andere maar één keer. Wat is je beste schatting voor de hartslag van elke vis?',
      params: { sa: 'Standaardafwijking tussen vissen', sw: 'Standaardafwijking tussen metingen van één vis' },
      acts: { again: 'Neem andere vissen' },
      reads: {
        one: 'Naar het gemiddelde getrokken, vissen met 1 meting',
        many: 'Naar het gemiddelde getrokken, vissen met 20 metingen',
        r1: 'Typische fout van het eigen gemiddelde (200 herhalingen)',
        r2: 'Typische fout van het gemengde model (200 herhalingen)'
      },
      lab: {
        x: 'Aantal metingen van elke vis',
        y: 'Hartslag (slagen per minuut)',
        own: 'eigen gemiddelde',
        mix: 'schatting van het gemengde model',
        true: 'echte hartslag',
        all: 'algemeen gemiddelde'
      },
      q: 'De vis met één enkele meting heeft een heel hoge waarde. Wat maakt het gemengde model daarvan?',
      o: ['Het neemt de waarde zoals ze is', 'Het schat iets dat dichter bij het algemene gemiddelde ligt', 'Het laat de vis weg'],
      a: 1,
      why: 'Eén meting kan makkelijk toevallig hoog zijn. De andere vissen vertellen het model hoe een normale hartslag eruitziet, en het gebruikt die kennis.',
      tries: [
        'Vergelijk de eerste vis met de laatste. Welk oranje punt is het verst van zijn blauwe punt opgeschoven?',
        'Laat de vissen veel verschillen (12) en de metingen heel weinig (1). Hoeveel wordt er nu geleend?',
        'Zet de verschillen tussen de vissen op 0. Waar komen de oranje punten terecht, en is dat verstandig?'
      ],
      find: 'Een gemengd model kiest de middenweg tussen twee uitersten: elke vis apart behandelen, en doen alsof alle vissen gelijk zijn. Een vis met veel metingen spreekt voor zichzelf, en een vis met weinig metingen leunt op de andere. De schattingen krimpen naar het algemene gemiddelde, en gemiddeld komen ze dichter bij de waarheid. Hoe sterk ze krimpen, hangt af van de twee bronnen van variatie, en het model schat die allebei uit de gegevens.'
    },
    '14.2': {
      tab: 'Eerlijke fouten',
      title: 'De zebravissen, zoals het hoort',
      lead: 'Twaalf vissen, waarvan zes een geneesmiddel krijgen, met meerdere metingen per vis. Een gewoon lineair model telt alle metingen als onafhankelijk. Een gemengd model weet welke metingen bij welke vis horen.',
      params: { sa: 'Standaardafwijking tussen vissen', k: 'Metingen per vis', eff: 'Echt effect van het geneesmiddel' },
      acts: { again: 'Herhaal het experiment' },
      reads: {
        lm: 'Gewoon model, effect ± standaardfout',
        mm: 'Gemengd model, effect ± standaardfout',
        sd: 'Geschatte standaardafwijking, tussen / binnen vissen',
        fa: 'Valse alarmen zonder enig effect, gewoon / gemengd'
      },
      lab: {
        x: 'Vis',
        y: 'Hartslag (slagen per minuut)',
        c: 'controle',
        d: 'geneesmiddel',
        dx: 'Effect van het geneesmiddel, met 95%-interval',
        lm: 'gewoon model, lm()',
        mm: 'gemengd model, lmer()'
      },
      q: 'Je gaat van 10 naar 50 metingen per vis, nog altijd met 12 vissen. Wat gebeurt er met de standaardfout van het gemengde model?',
      o: ['Die wordt veel kleiner', 'Hij verandert nauwelijks', 'Het wordt groter'],
      a: 1,
      why: 'Meer metingen zeggen alleen preciezer hoe het met deze 12 vissen gaat. Het verschil tussen vissen blijft, en het zijn er nog altijd maar 12.',
      tries: [
        'Vergelijk de twee intervallen. Hoeveel keer groter is het eerlijke?',
        'Ga van 2 naar 50 metingen en kijk naar de valse alarmen van het gewone model.',
        'Zet de standaardafwijking tussen de vissen op 0. Zijn de twee modellen het nog oneens?'
      ],
      find: 'Beide modellen geven dezelfde schatting, maar het gewone denkt dat het 120 onafhankelijke waarnemingen gezien heeft. Zijn standaardfout is veel te klein, en ook zonder enig effect slaat het in een groot deel van de experimenten alarm. Het gemengde model splitst de variatie in twee delen, tussen vissen en binnen vissen, en beoordeelt het geneesmiddel aan de hand van de variatie tussen vissen. Je mag elke meting houden, en het antwoord is eerlijk. (De valse alarmen zijn geteld in 200 gesimuleerde experimenten zonder effect, dus ze schommelen wat rond 5%.)'
    },
    '14.3': {
      tab: 'Random hellingen',
      title: 'Niet iedereen reageert hetzelfde',
      lead: 'Nu wordt elke vis twee keer gemeten: zonder en met het geneesmiddel. Elke lijn is één vis. De niveaus verschillen, maar verschillen de reacties ook?',
      params: { sa: 'Standaardafwijking van de niveaus', ss: 'Standaardafwijking van de reacties', eff: 'Echt gemiddeld effect', k: 'Metingen per vis en conditie' },
      acts: { again: 'Neem andere vissen' },
      reads: {
        one: 'Alleen niveaus verschillen, effect ± standaardfout',
        two: 'Reacties verschillen ook, effect ± standaardfout',
        sr: 'Geschatte standaardafwijking van de reacties',
        range: 'Kleinste en grootste reactie',
        fa: 'Valse alarmen zonder gemiddeld effect'
      },
      lab: {
        y: 'Hartslag (slagen per minuut)',
        c: 'controle',
        d: 'geneesmiddel',
        dx: 'Gemiddeld effect, met 95%-interval',
        one: 'alleen random intercept',
        two: 'random intercept en helling',
        down: 'hartslag daalt',
        up: 'hartslag stijgt'
      },
      q: 'De lijnen in de grafiek beginnen allemaal op een andere hoogte, maar lopen perfect evenwijdig. Wat heb je nodig?',
      o: ['Een random intercept', 'Een random helling', 'Allebei'],
      a: 0,
      why: 'De vissen verschillen in niveau, niet in reactie. Eén random intercept per vis volstaat.',
      tries: [
        'Zet de standaardafwijking van de reacties op 0, en dan op 12. Wat doen de lijnen?',
        'Welk van de twee modellen wordt minder zeker als de reacties verschillen?',
        'Neem veel metingen en heel verschillende reacties. Hoe vaak slaat het model zonder random helling vals alarm?'
      ],
      find: 'Een random intercept geeft elke vis haar eigen niveau, een random helling haar eigen reactie. Verschillen de reacties en negeer je dat, dan is het model te zeker over het gemiddelde effect: het heeft maar tien reacties gezien, hoeveel metingen je ook deed. De spreiding van de reacties is een resultaat op zich, want een geneesmiddel dat gemiddeld werkt, kan sommige individuen schaden. Eén voorwaarde: je kunt een reactie per vis alleen schatten als elke vis in beide condities gemeten is.'
    },
    '14.4': {
      tab: 'Ja en nee, herhaald',
      title: 'Tien proefpersonen, vijftig antwoorden',
      lead: 'Elk van tien proefpersonen doet dezelfde test vijf keer, en die lukt of lukt niet. Vijf van hen werden behandeld. Zijn dit 50 waarnemingen, of 10?',
      params: { su: 'Variatie tussen proefpersonen (log-odds)', eff: 'Echt effect van de behandeling (log-odds)' },
      acts: { again: 'Neem andere proefpersonen', many: 'Simuleer 100 experimenten' },
      reads: {
        glm: 'glm(), oddsratio',
        glmm: 'glmer(), oddsratio',
        su: 'Geschatte variatie tussen proefpersonen',
        disp: 'Overdispersie van de glm()',
        many: 'Significant, glm() / glmer()'
      },
      lab: {
        pic: 'Vijf uitkomsten voor elk van tien proefpersonen',
        c: 'controle',
        t: 'behandeld',
        yes: 'gelukt',
        no: 'niet gelukt',
        or: 'Oddsratio, met 95%-interval',
        glm: 'glm(), 50 uitkomsten',
        glmm: 'glmer(), 10 proefpersonen',
        fail: 'In één groep lukt (bijna) alles of (bijna) niets. Dan is de oddsratio niet te schatten. Neem andere proefpersonen.'
      },
      q: 'De proefpersonen verschillen sterk, en de behandeling doet niets. Wat zal glm(), die 50 onafhankelijke uitkomsten telt, doen?',
      o: ['Een effect vinden in 5% van de experimenten', 'Veel vaker dan in 5% een effect vinden', 'Nooit een effect vinden'],
      a: 1,
      why: 'Eén proefpersoon bij wie alles lukt, geeft meteen vijf successen. Zulke clusters lijken op een effect als je ze voor vijf aparte getuigen houdt.',
      tries: [
        'Zet het effect op 0 en de variatie tussen proefpersonen op 3, en simuleer een paar honderd experimenten. Hoeveel valse alarmen geeft elk model?',
        'Zet nu de variatie tussen proefpersonen op 0. Verschilt de glmer() nog van de glm()?',
        'Volg de overdispersie terwijl je de variatie tussen proefpersonen verandert. Herken je haar uit module 9?'
      ],
      find: 'Een gegeneraliseerd gemengd model combineert module 9 met een random effect: ja-of-neegegevens, in clusters. Uitkomsten van dezelfde proefpersoon lijken op elkaar, dus de spreiding is groter dan een binomiale verdeling toelaat. Dat is overdispersie, en hier weet je waar ze vandaan komt. Het random effect vangt ze op en geeft je eerlijke intervallen. (Met maar tien proefpersonen is zelfs dit model te optimistisch: ongeveer één vals alarm op tien in plaats van één op twintig. Staar je dus niet blind op een p-waarde van 0,04.) De oddsratio ligt meestal verder van 1, omdat ze over één proefpersoon gaat in plaats van over een gemiddelde van iedereen.'
    },
    '14.5': {
      tab: 'Vissen of metingen',
      title: 'Geen machine om vissen te maken',
      lead: 'Je hebt 100 euro per groep. Een meting kost 1 euro, en een vis heeft ook haar prijs. Volg je één vis lang, of veel vissen kort?',
      params: { n: 'Vissen per groep', c: 'Prijs van een vis (euro)', sa: 'Standaardafwijking tussen vissen' },
      acts: { again: 'Neem andere vissen' },
      reads: { k: 'Metingen per vis', tot: 'Metingen per groep', df: 'Vrijheidsgraden', hw: 'Halve breedte van het 95%-interval', pw: 'Power voor een effect van 8 slagen' },
      lab: {
        x: 'Vis',
        y: 'Hartslag (slagen per minuut)',
        c: 'controle',
        d: 'geneesmiddel',
        nx: 'Vissen per groep',
        hw: 'Halve breedte van het interval',
        eff: 'het echte effect: 8',
        over: 'Zoveel vissen kosten meer dan 100 euro per groep, nog voor je één meting gedaan hebt.',
        none: 'geen, boven budget',
        nocalc: 'niet te berekenen'
      },
      q: 'Eén controlevis en één behandelde vis, met elk 50 metingen. Kan een gemengd model je zeggen of het geneesmiddel werkt?',
      o: ['Ja, daar dient het voor', 'Nee, geen enkel model kan dat'],
      a: 1,
      why: 'De twee vissen verschillen sowieso, met of zonder geneesmiddel. Met één vis per groep kun je de vis niet van de behandeling scheiden.',
      tries: [
        'Begin met één vis per groep en voeg er telkens één toe. Welke stap helpt het meest?',
        'Maak de vissen duur (20 euro). Waar ligt het beste plan nu?',
        'Zet de standaardafwijking tussen de vissen op 0. Wanneer is het zinvol om veel metingen aan weinig vissen te doen?'
      ],
      find: 'Een gemengd model maakt geen replicaten. Met één vis per groep zijn er 0 vrijheidsgraden, dus het kan zelfs niet schatten hoe onzeker het is (R geeft soms toch een getal, met een waarschuwing), en duizend metingen veranderen daar niets aan. Het interval wordt in het begin veel smaller met elke vis die je toevoegt, en nauwelijks smaller met extra metingen (we laten er hoogstens 50 per vis toe). Besteed je budget dus eerst aan vissen, en aan metingen alleen voor zover de meting ruizig is. Module 10 zei hetzelfde, en het blijft de duurste fout in het boek.'
    },
    '15.1': {
      tab: 'Censurering',
      title: 'En de zaden die niets deden?',
      lead: 'Je zaait 60 zaden en kijkt elke dag. Na twee weken eindigt de proef, en sommige zaden zijn niet gekiemd. Wat doe je daarmee?',
      params: { how: 'Wat doe je met de zaden die niet gekiemd zijn?', mean: 'Echte gemiddelde tijd tot kieming (dagen)', end: 'Einde van de proef (dag)' },
      opts: { how: { drop: 'Weglaten', event: 'De laatste dag noteren', keep: 'Als gecensureerd houden' } },
      acts: { again: 'Zaai opnieuw' },
      reads: { d: 'Gekiemd tijdens de proef', c: 'Nog niet gekiemd op het einde' },
      lab: {
        x: 'Dag',
        y: 'Nog niet gekiemd',
        lanes: 'Eén lijn per zaad',
        ger: 'gekiemd',
        cen: 'wacht nog op het einde',
        true: 'echte curve',
        m: 'Methode',
        med: 'Mediaan (dagen)',
        avg: 'Gemiddelde (dagen)',
        left: 'Over na de proef',
        truth: 'Waarheid',
        cap: 'Drie manieren om dezelfde zaden te behandelen',
        h: { drop: 'Weggelaten', event: 'Laatste dag', keep: 'Gecensureerd' }
      },
      q: 'Je laat alle zaden weg die niet gekiemd zijn, en berekent de gemiddelde tijd van de andere. Wat krijg je?',
      o: ['Een goede schatting', 'Een te korte tijd', 'Een te lange tijd'],
      a: 1,
      why: 'Je hebt precies de traagste zaden verwijderd. Wat overblijft, zijn de snelle.',
      tries: [
        'Vergelijk de drie curves met de echte. Welke volgt haar?',
        'Stop de proef na 6 dagen, en dan na 40 dagen. Wanneer maakt het het meest uit wat je doet?',
        'De laatste dag noteren geeft een behoorlijke mediaan. Kijk naar het gemiddelde en naar het einde van de curve. Wat gaat daar mis?'
      ],
      find: 'Een zaad dat op dag 14 niet gekiemd is, is geen ontbrekende waarde. Je weet er iets over: het duurt langer dan 14 dagen. Dat is een gecensureerde waarneming. Laat je het weg, dan gooi je de traagste zaden weg, en noteer je 14 als tijd, dan verzin je een kieming die niemand gezien heeft. Hou het en duid het aan als gecensureerd, en de methode gebruikt precies wat je weet. (Het gemiddelde van de gecensureerde versie gaat ervan uit dat de kans op kieming elke dag gelijk blijft. De mediaan en de curve hebben dat niet nodig.)'
    },
    '15.2': {
      tab: 'Kaplan-Meier',
      title: 'Een trap, tree voor tree',
      lead: 'Tien zaden, veertien dagen. Versleep het einde van een lijn naar een andere dag, of maak een zaad gecensureerd, en kijk hoe de curve ontstaat.',
      params: { band: 'Toon het 95%-interval' },
      opts: { band: { no: 'Nee', yes: 'Ja' } },
      acts: { again: 'Neem andere zaden', all: 'Laat alle zaden kiemen' },
      reads: { ev: 'Gekiemd', cen: 'Gecensureerd', med: 'Mediaan (dagen)', end: 'Nog niet gekiemd bij de laatste waarneming' },
      lab: {
        lanes: 'Seed',
        seed: 'Zaad {n}',
        day: 'dag {d}',
        x: 'Dag',
        y: 'Nog niet gekiemd',
        tog: 'Tik op een nummer om dat zaad te censureren of dat ongedaan te maken:',
        ger: 'gekiemd',
        cen: 'gecensureerd (laatst gezien op die dag)',
        day0: 'Dag',
        risk: 'In risico',
        ev: 'Gekiemd',
        step: 'Stap',
        s: 'Blijft over',
        cap: 'De berekening: alleen dagen met een kieming tellen',
        not: 'niet bereikt'
      },
      q: 'Eén zaad gaat verloren op dag 6 (iemand liet de pot vallen). Wat doet de curve op dag 6?',
      o: ['Ze gaat een trede naar beneden', 'Nog niets, maar de latere treden worden groter', 'Ze begint opnieuw'],
      a: 1,
      why: 'Er is niets gekiemd, dus er is geen trede. Maar vanaf dan zijn er minder zaden in risico, en weegt elke volgende kieming zwaarder.',
      tries: [
        'Volg de tabel van boven naar onder en vermenigvuldig de breuken zelf.',
        'Censureer een vroeg zaad en vergelijk de latere treden voor en na.',
        'Laat het laatste zaad wel of niet kiemen. Waar eindigt de curve telkens?',
        'Toon het interval. Waarom wordt het naar rechts breder?'
      ],
      find: 'Op elke dag waarop iets gebeurt, vraag je: hoeveel waren er nog in risico, en welk deel daarvan kwam erdoor? De curve is het product van al die breuken. Een gecensureerd zaad telt mee bij de zaden in risico tot de dag waarop je het laatst zag, en verlaat dan in stilte de berekening (het streepje op de curve). Zo gebruikt de methode iedereen zolang die gevolgd is. Rechts zijn er maar een paar zaden over, en daar is de curve het minst zeker.'
    },
    '15.3': {
      tab: 'Twee curves',
      title: 'Wie is er het eerst?',
      lead: 'Geweekte (geprimede) zaden kiemen sneller dan onbehandelde, zegt de zaadhandelaar toch. Twee curves, één test, en één getal voor het verschil.',
      params: { a: 'Gemiddelde tijd, onbehandeld (dagen)', b: 'Gemiddelde tijd, geweekt (dagen)', n: 'Zaden per groep', end: 'Einde van de proef (dag)' },
      acts: { again: 'Zaai opnieuw', many: 'Herhaal de proef 100 keer' },
      reads: {
        ma: 'Mediaan, onbehandeld (dagen)',
        mb: 'Mediaan, geweekt (dagen)',
        lr: 'p, logranktoets',
        hr: 'Hazardratio, onbehandeld tegenover geweekt',
        pw: 'Proeven met p onder 0,05'
      },
      lab: { x: 'Dag', y: 'Nog niet gekiemd', a: 'onbehandeld', b: 'geweekt', hr: 'Hazardratio, met 95%-interval', est: 'onbehandeld tegenover geweekt' },
      q: 'De hazardratio van onbehandelde tegenover geweekte zaden is 0,5. Wat betekent dat?',
      o: [
        'Onbehandelde zaden hebben half zoveel tijd nodig',
        'Een onbehandeld zaad dat nog wacht, heeft op elk moment half zoveel kans om te kiemen',
        'De helft van de onbehandelde zaden kiemt'
      ],
      a: 1,
      why: 'De hazard is de kans dat het nu gebeurt, voor wie het nog niet gebeurd is. De ratio vergelijkt die tussen de groepen.',
      tries: [
        'Geef beide groepen dezelfde gemiddelde tijd en herhaal de proef 100 keer. Hoe vaak is het verschil significant, en hoe vaak zou dat moeten?',
        'Neem 7 dagen voor de geweekte zaden. Hoeveel zaden heb je nodig om dat aan te tonen?',
        'Stop de proef op dag 4. Wat verlies je, en is dat zoveel als je verwachtte?'
      ],
      find: 'De logranktoets vergelijkt twee hele curves: elke dag gaat hij na of de kiemingen over de groepen verdeeld zijn zoals je op basis van de aantallen in risico zou verwachten. Hij geeft een p-waarde en geen grootte. Het Cox-model geeft wel een grootte, de hazardratio, en kan ook met andere variabelen rekening houden. Lees haar zoals in module 9: 1 betekent geen verschil, en onder 1 betekent trager (hier een tragere kieming, in een sterftestudie een langer leven). Het model gaat ervan uit dat de ratio de hele proef gelijk blijft, en dat klopt hier, want we hebben het zo gesimuleerd.'
    },
    '15.4': {
      tab: 'Schuldige censurering',
      title: 'Wie vertrekt, en waarom?',
      lead: 'In een toxiciteitsstudie verdwijnen dieren voor het einde. Soms heeft dat niets met hun gezondheid te maken (een ander project had de kooi nodig). Soms worden ze weggehaald omdat ze zo ziek zijn. De computer behandelt beide op dezelfde manier.',
      params: { why: 'Waarom verlaten dieren de studie?', q: 'Aandeel dat vertrekt (%)', n: 'Dieren' },
      opts: { why: { random: 'Om een andere reden', sick: 'Omdat ze stervende zijn' } },
      acts: { again: 'Neem andere dieren' },
      reads: {
        out: 'Weggehaald voor het einde',
        mt: 'Echte mediane overleving (dagen)',
        me: 'Geschatte mediane overleving (dagen)',
        st: 'Echt in leven op dag 14',
        se: 'Volgens de schatting in leven op dag 14'
      },
      lab: { x: 'Dag', y: 'Nog in leven', full: 'wat er zonder weghalen gebeurd zou zijn', est: 'Kaplan-Meier-schatting' },
      q: 'Dieren die op sterven liggen, worden weggehaald en als gecensureerd genoteerd. Hoe ziet de curve eruit?',
      o: ['Te optimistisch', 'Te pessimistisch', 'Juist, want de methode kan met censurering overweg'],
      a: 0,
      why: 'Hun dood komt nooit in de gegevens. De methode neemt aan dat het hun even goed vergaan zou zijn als de andere.',
      tries: [
        'Vergelijk de twee redenen bij hetzelfde aandeel weggehaalde dieren. Wat gebeurt er met de zwarte curve?',
        'Laat 80% om een andere reden vertrekken. Is de curve nu fout, of alleen onzeker?',
        'Neem 500 dieren die vertrekken omdat ze stervende zijn. Helpt een grotere studie?'
      ],
      find: 'Kaplan-Meier gaat ervan uit dat een gecensureerd dier dezelfde vooruitzichten had als de dieren die bleven. Heeft de reden van vertrek met de uitkomst te maken, dan klopt dat niet en zit de curve er systematisch naast, hoe groot de studie ook is. Niets in de uitvoer waarschuwt je, en geen enkel commando herstelt het. Noteer dus waarom elk individu vertrok, tel een humaan eindpunt als gebeurtenis als het voor de dood staat, en meld hoeveel er vertrokken en waarom.'
    },
    '16.1': {
      tab: 'Bootstrap',
      title: 'Jezelf optrekken aan je eigen gegevens',
      lead: 'Je hebt één steekproef en wilt een interval voor de mediaan. Een eenvoudige formule bestaat niet. Trek dan een nieuwe steekproef uit je steekproef, met teruglegging, en nog eens, en nog eens...',
      params: { stat: 'Statistiek', n: 'Grootte van je steekproef' },
      opts: { stat: { median: 'Mediaan', mean: 'Gemiddelde', sd: 'Standaardafwijking', iqr: 'Interkwartielafstand' } },
      acts: { one: 'Trek één keer opnieuw', many: 'Trek 1 000 keer opnieuw', again: 'Neem een andere steekproef' },
      reads: { obs: 'In je steekproef', b: 'Hertrekkingen', se: 'Standaardfout', ci: '95%-interval', true: 'In de populatie (die je nooit kent)' },
      lab: {
        mine: 'Je enige steekproef',
        res: 'De laatste hertrekking (gestapeld: meer dan eens getrokken)',
        start: 'Trek één keer opnieuw en kijk welke waarden meer dan eens getrokken zijn, en welke helemaal niet.',
        count: 'Hertrekkingen',
        s: {
          median: 'Mediaan van de hertrekking',
          mean: 'Gemiddelde van de hertrekking',
          sd: 'Standaardafwijking van de hertrekking',
          iqr: 'Interkwartielafstand van de hertrekking'
        },
        kb: 'hertrekkingen',
        ko: 'jouw steekproef',
        kc: 'middelste 95%'
      },
      q: 'Waarom moet je met teruglegging trekken?',
      o: ['Anders krijg je telkens je eigen steekproef terug', 'Anders duurt het te lang', 'Het maakt geen verschil'],
      a: 0,
      why: 'Trek je 25 waarden uit 25 zonder teruglegging, dan heb je opnieuw dezelfde 25, en dezelfde mediaan.',
      tries: [
        'Trek een paar keer één voor één opnieuw. Hoeveel van je waarden ontbreken er telkens?',
        'Trek 1 000 keer opnieuw en vergelijk het interval met de echte waarde.',
        'Vergelijk de vorm van het histogram voor de mediaan en voor het gemiddelde. Waarom lijkt dat voor de mediaan op een kapotte kam?',
        'Neem een steekproef van 100. Wat gebeurt er met het interval?'
      ],
      find: 'In module 1 kon je zo vaak als je wilde uit de hele populatie trekken. In het echte leven kan dat niet, dus gebruik je je steekproef als vervanger van de populatie. De spreiding van de hertrekkingen toont hoeveel je statistiek van steekproef tot steekproef zou schommelen, en de middelste 95% is een interval. Het werkt net zo voor een mediaan, een verhouding of een index die je zelf bedacht. Het histogram ligt rond de waarde van je steekproef, niet rond de waarheid: een vreemde steekproef geeft een vreemd interval.'
    },
    '16.2': {
      tab: 'Permutatie',
      title: 'Schud de etiketten',
      lead: 'Twee groepen verschillen. Doet de behandeling niets, dan betekenen de etiketten “controle” en “behandeld” ook niets, en mag je ze schudden. Hoe vaak geeft schudden alleen een verschil dat zo groot is als het jouwe?',
      params: { b: 'Echt gemiddelde van de behandelde groep (controle: 5)', shape: 'Vorm van de gegevens', n: 'Waarnemingen per groep' },
      opts: { shape: { skew: 'Scheef', normal: 'Normaal' } },
      acts: { one: 'Schud één keer', many: 'Schud 1 000 keer', again: 'Neem andere gegevens' },
      reads: { d: 'Waargenomen verschil', k: 'Schudbeurten', pp: 'p, permutatietoets', pt: 'p, t-toets', pw: 'p, Mann-Whitney-toets' },
      lab: {
        real: 'Je eigen data',
        shuf: 'Na de laatste schudbeurt',
        a: 'controle',
        b: 'behandeld',
        start: 'Schud één keer: elke waarde blijft staan, alleen de etiketten verhuizen.',
        dx: 'Verschil na schudden',
        count: 'Schudbeurten',
        ko: 'jouw verschil',
        kf: 'minstens zo ver van 0'
      },
      q: 'Van 1 000 schudbeurten geven er 30 een verschil dat minstens zo groot is als het jouwe, in welke richting ook. Wat is de p-waarde?',
      o: ['0.30', '0.03', '0.97'],
      a: 1,
      why: 'De p-waarde is het aandeel schudbeurten dat het minstens zo goed doet als je gegevens: 30 op 1 000.',
      tries: [
        'Schud één voor één en volg de kleuren: ze tonen waar elke waarde vandaan kwam.',
        'Schud 1 000 keer en vergelijk de drie p-waarden.',
        'Zet het echte gemiddelde van de behandelde groep op 5 en neem een paar keer andere gegevens. Komen er nog kleine p-waarden voor?',
        'Neem 4 waarnemingen per groep. Hoe klein kan de p-waarde in het beste geval worden?'
      ],
      find: 'Het histogram is de nulhypothese, zichtbaar gemaakt: alles wat er kan gebeuren als de etiketten er niet toe doen. De p-waarde is het deel ervan dat minstens zo ver van 0 ligt als je eigen verschil. Je hebt er geen normale verdeling en geen formule voor nodig. Wat je wel nodig hebt, is dat de waarnemingen onder de nulhypothese van plaats hadden kunnen wisselen, en dat ze onafhankelijk zijn. Voor twee groepen van 4 zijn er maar 70 manieren om de etiketten te verdelen, dus de p-waarde kan niet kleiner worden dan ongeveer 0,03.'
    },
    '16.3': {
      tab: 'Vijf punten',
      title: 'Precies, en heel vaak fout',
      lead: 'De bootstrap geeft ook een interval voor een steekproef van vijf. Maar houdt hij woord? Laat de computer 100 studies doen en tel hoeveel intervallen de waarheid bevatten.',
      params: { stat: 'Statistiek', n: 'Grootte van elke steekproef' },
      opts: { stat: { mean: 'Gemiddelde', median: 'Mediaan' } },
      acts: { go: 'Doe 100 studies', clear: 'Begin opnieuw' },
      reads: { cov: 'Intervallen die de waarheid bevatten', k: 'Studies tot nu toe', w: 'Gemiddelde breedte van het interval', true: 'Echte waarde' },
      lab: {
        start: 'Doe 100 studies. Elke studie neemt haar eigen steekproef en maakt haar eigen bootstrapinterval.',
        last: 'De eerste 40 van de laatste 100 studies',
        x: 'Interval van elke studie',
        nx: 'Grootte van de steekproef',
        cov: 'Bevat de waarheid',
        mean: 'gemiddelde',
        median: 'mediaan',
        miss: 'mist de waarheid',
        true: 'waarheid, en de beloofde 95%'
      },
      q: 'Je bootstrapt het gemiddelde van een steekproef van 5 uit een scheve populatie. Hoeveel van de “95%-intervallen” bevatten het echte gemiddelde?',
      o: ['Ongeveer 95%', 'Duidelijk minder', 'Meer dan 95%'],
      a: 1,
      why: 'Vijf waarden kunnen niet tonen hoe ver de staart van de populatie reikt. De hertrekkingen herhalen alleen die vijf, dus het interval is te smal.',
      tries: [
        'Doe een paar honderd studies met 5 waarden, en dan met 12, 30 en 50. Zie de grafiek rechts groeien.',
        'Aan welke kant zitten de rode intervallen er meestal naast? Wat heeft dat met de scheve populatie te maken?',
        'Doe hetzelfde voor de mediaan. Gedraagt die zich op dezelfde manier?'
      ],
      find: 'Met heel weinig waarden belooft de bootstrap meer dan hij waarmaakt. Voor het gemiddelde van 5 scheve waarden bevat ongeveer 80% van de intervallen de waarheid in plaats van 95%, en je hebt zo’n 30 waarden of meer nodig om in de buurt te komen. De mediaan doet het hier beter, maar kijk naar haar intervallen: die lopen gewoon van ongeveer de kleinste tot de grootste waarde, want met 5 punten valt er weinig anders te kiezen. De computer maakt geen nieuwe informatie, hij herhaalt alleen wat je hebt.'
    },
    '16.4': {
      tab: 'Vertekende steekproef',
      title: 'Rommel erin, zekerheid eruit',
      lead: 'Je net laat de kleintjes door, dus het laagste deel van de populatie komt nooit in je steekproef. Merkt de bootstrap dat?',
      params: { cut: 'Deel van de populatie dat je nooit ziet (%)', n: 'Grootte van de steekproef' },
      acts: { again: 'Neem een andere steekproef' },
      reads: { true: 'Echte mediaan', est: 'Mediaan van je steekproef', ci: '95%-bootstrapinterval', ok: 'Bevat de waarheid' },
      lab: {
        pic: 'De populatie en de steekproef',
        x: 'Gemeten waarde',
        in: 'kan gevangen worden',
        out: 'nooit gevangen',
        true: 'echte mediaan',
        ix: 'Mediaan, met 95%-interval',
        ci: 'bootstrapinterval, n = {n}',
        yes: 'ja',
        no: 'nee'
      },
      q: 'De helft van de populatie komt nooit in je steekproef. Je gaat van 25 naar 400 waarnemingen. Wat gebeurt er met het interval?',
      o: ['Het schuift naar de waarheid toe', 'Het wordt smaller rond de verkeerde waarde', 'Het wordt breder, als waarschuwing'],
      a: 1,
      why: 'Meer van dezelfde vertekende gegevens maken je zekerder, niet juister.',
      tries: [
        'Zet het onzichtbare deel op 0 en neem een paar steekproeven. Hoe vaak bevat het interval de waarheid?',
        'Verhoog het nu stap voor stap, voor 25 en voor 400 waarnemingen. Welke van de twee gaat het eerst de mist in?',
        'Kijk alleen naar het interval, zoals je lezer zal doen. Kun je zien dat er iets mis is?'
      ],
      find: 'Hertrekken herhaalt wat er in de steekproef zit, de vertekening inbegrepen. Het interval zegt alleen hoeveel je resultaat zou schommelen als je dezelfde studie met hetzelfde net herhaalde. Het zegt niets over wie nooit gevangen is. Dat was de boodschap van de allereerste module, en het is een goede om mee te eindigen: geen enkele methode, hoe slim ook, vervangt een goede steekproef. Denk dus eerst na over het net.'
    },
    '17.1': {
      tab: 'Niveau of vorm',
      title: 'Welke twee horen samen?',
      lead: 'Drie genen, gevolgd op zes tijdstippen na een hitteschok. Voor een computer kan groeperen wat op elkaar lijkt, moet iemand zeggen wat “lijken op” betekent. Die iemand ben jij.',
      params: { kind: 'Wat vergelijk je?', up: 'Niveau van B boven A', c: 'Respons van C, vergeleken met A' },
      opts: { kind: { level: 'Het niveau (euclidisch)', shape: 'De vorm (correlatie)' } },
      reads: { near: 'Dichtst bij elkaar', ab: 'Afstand van A tot B', ac: 'Afstand van A tot C', bc: 'Afstand van B tot C' },
      lab: { x: 'Tijdstip', y: 'Expressie', cap: { level: 'Rechtlijnige afstand', shape: 'Correlatieafstand: 1 − r' } },
      q: 'B reageert net als A, maar op een veel hoger niveau. C heeft ongeveer hetzelfde niveau als A, en reageert net omgekeerd. Welk gen lijkt het meest op A?',
      o: ['B', 'C', 'Dat hangt af van je vraag'],
      a: 2,
      why: 'Vraag je welke genen talrijk zijn in dezelfde stalen, dan telt het niveau. Vraag je welke genen samen reageren, dan telt de vorm.',
      tries: [
        'Wissel tussen niveau en vorm. Welk paar ligt telkens het dichtst bij elkaar?',
        'Blijf bij het niveau, en verlaag B stap voor stap. Vanaf waar verkiest A gen B boven gen C?',
        'Vergelijk de vorm, en zet de respons van C op 0,25: bijna vlak, maar in de maat met A. Hoe ver liggen ze nu uit elkaar?',
        'Zou je het niveau of de vorm gebruiken voor patiënten met gelijkende bloedwaarden? En voor genen die samen aangaan?'
      ],
      find: 'De rechtlijnige afstand vergelijkt niveaus, en zet dus A bij C. De correlatieafstand kijkt alleen naar het stijgen en dalen: ze zet A en B op afstand 0, en C helemaal aan de andere kant, op 2. Geen van beide is goed of fout. De fout is de software te laten kiezen, want die neemt altijd de rechte lijn en zegt dat er nooit bij. Merk op dat de correlatie ook de grootte van de respons negeert: een gen dat nauwelijks beweegt, kan op afstand 0 liggen van een gen dat sterk beweegt.'
    },
    '17.2': {
      tab: 'k-means',
      title: 'Verplaats de centra tot niemand nog van kamp wisselt',
      lead: 'k-means is een eenvoudig spel. Laat een paar centra vallen, laat elk punt zich bij het dichtste aansluiten, verplaats elk centrum naar het midden van zijn punten, en herhaal. Je kunt het stap voor stap spelen.',
      params: { data: 'Gegevens', k: 'Aantal groepen dat je vraagt, k' },
      opts: { data: { round: 'Drie ronde groepen', iris: 'Irissen', sizes: 'Een grote, twee kleine', long: 'Drie lange banden' } },
      acts: { step: 'Eén stap', run: 'Speel tot het einde', start: 'Nieuwe centra' },
      reads: { n: 'Rondes', size: 'Groepsgroottes', w: 'Kwadratensom binnen de groepen', log: 'Beste resultaat tot nu toe (spelletjes)' },
      lab: {
        pic: 'Punten en centra van de groepen',
        begin: 'De centra zijn op willekeurig gekozen punten geland. Zet een stap.',
        assign: 'De centra zijn verplaatst. Nu kiest elk punt opnieuw zijn dichtste centrum.',
        move: 'Elk punt heeft zich bij zijn dichtste centrum aangesloten. Nu gaan de centra naar het midden van hun punten.',
        done: 'Niemand wisselt nog van kamp. Het spel is afgelopen.'
      },
      q: 'De irissen horen bij drie soorten. Je vraagt k-means om drie groepen, zonder de namen te tonen. Zijn de groepen de soorten?',
      o: ['Ja, precies', 'Eén soort perfect, de andere twee door elkaar', 'Helemaal niet'],
      a: 1,
      why: 'Setosa ligt apart. Tussen de andere twee soorten zit geen kloof, dus snijdt k-means de wolk in twee compacte helften.',
      tries: [
        'Speel de irissen stap voor stap. Wanneer houden de centra op met bewegen?',
        'Neem de grote groep met twee kleine, en speel tien keer vanaf nieuwe centra. Kom je altijd op dezelfde plaats uit?',
        'Kijk naar de drie lange banden. Wat maakt k-means ervan, en waarom?',
        'Vraag vijf groepen waar er drie zijn. Protesteert k-means?'
      ],
      find: 'Bij elke stap krimpt de kwadratensom binnen de groepen, tot er niets meer verandert. Maar het spel kan vastlopen in een middelmatige oplossing als de centra ongelukkig landen. Speel het dus altijd vele keren en houd het beste resultaat (nstart in R). En k-means denkt in centra en afstanden, dus houdt het van ronde groepen van ongeveer gelijke grootte. Lange banden worden in stukken gesneden, een grote groep wordt gesplitst, en vraag je vijf groepen, dan krijg je er vijf. Het zegt nooit dat er niets te vinden is.'
    },
    '17.3': {
      tab: 'Dendrogram',
      title: 'Lees de hoogtes, niet de buren',
      lead: 'Vijftien bacteriële isolaten uit een ziekenhuis, elk getest tegen zes antibiotica. Verspreidt zich één stam, of zijn er verschillende? Bouw een boom: verbind de twee die het dichtst bij elkaar liggen, dan de volgende twee, tot alles samenhangt.',
      params: { k: 'Aantal groepen waarin je de boom knipt', sd: 'Ruis binnen een stam (mm)', link: 'Afstand tussen twee groepen' },
      opts: { link: { ward: 'Ward', complete: 'Verste leden', average: 'Gemiddelde', single: 'Dichtste leden' } },
      acts: { flip: 'Draai de takken om', again: 'Neem andere isolaten' },
      reads: { size: 'Groepsgroottes', jump: 'De langste takken suggereren', ok: 'Overeenkomst met de echte stammen (1 = perfect)' },
      lab: { y: 'Ongelijkheid', cut: 'waar je knipt', low: 'Nummer van het isolaat, en zijn echte stam' },
      q: 'Twee isolaten staan naast elkaar onderaan de boom. Lijken ze op elkaar?',
      o: ['Ja, daarom zijn ze buren', 'Alleen als hun takken laag in de boom samenkomen', 'Alleen als ze dezelfde kleur hebben'],
      a: 1,
      why: 'Elke vork kan worden omgedraaid, zoals een mobile boven een wieg. De hoogte waarop twee takken samenkomen, zegt hoe verschillend ze zijn.',
      tries: [
        'Draai de takken een paar keer om. Wat verandert er, en wat blijft hetzelfde?',
        'Knip de boom in 2, 3 en 5 groepen. Welke knip zou je verdedigen voor het team infectiepreventie?',
        'Verhoog de ruis tot 6 of meer. Krijg je nog een nette boom? Toont hij nog de stammen?',
        'Behoud die ruis, en kies de dichtste leden. Wat gebeurt er met de groepsgroottes?'
      ],
      find: 'Met weinig ruis scheiden lange takken drie groepen, en vindt elke methode de drie stammen. Naar die lange verticale stukken moet je kijken. Verhoog je de ruis, dan krijg je nog altijd een boom met takken en groepen, maar die volgen de stammen niet meer: een boom ziet er altijd overtuigend uit. De dichtste leden geven dan één grote groep en een paar achterblijvers, want één brug van punten volstaat om twee groepen te verbinden. Hangt je conclusie af van de methode, zeg dat dan, en vertrouw ze niet te veel.'
    },
    '17.4': {
      tab: 'Hoeveel?',
      title: 'Een methode die “één” kan zeggen',
      lead: 'Hoeveel groepen zijn er? Hier weet je het, want je maakt ze zelf. Het silhouet vraagt hoe goed elk punt in zijn groep zit. De gap-statistiek vergelijkt je gegevens met een wolk waarin niets te vinden is.',
      params: { t: 'Echt aantal groepen', sep: 'Afstand tussen de groepen (in SD)', k: 'Aantal groepen dat je vraagt, k' },
      acts: { again: 'Neem andere gegevens' },
      reads: { true: 'Echt aantal', sil: 'Het silhouet zegt', gap: 'De gap-statistiek zegt', own: 'Silhouet voor jouw k' },
      lab: { pic: 'De gegevens, in jouw k groepen', sil: 'Gemiddeld silhouet', gap: 'Gap', k: 'Aantal groepen, k', best: 'het aantal dat deze methode verkiest' },
      q: 'Je geeft beide methodes één enkele wolk zonder groepen. Wat zegt het silhouet?',
      o: ['Eén groep', 'Twee groepen of meer', 'Het geeft een foutmelding'],
      a: 1,
      why: 'Het silhouet vergelijkt twee groepen met drie, en drie met vier. Voor één groep bestaat het niet, dus kan het je nooit vertellen dat er niets te vinden is.',
      tries: [
        'Zet het echte aantal op 1 en neem een paar keer andere gegevens. Wat zeggen de twee methodes?',
        'Neem drie groepen, en schuif ze dichter bij elkaar. Welke methode raakt ze eerst kwijt?',
        'Vraag meer groepen dan er zijn, en kijk naar het beeld. Zou je ze geloofd hebben?',
        'Vind je een instelling waarbij de twee methodes het oneens zijn? Wat zou je in je verslag schrijven?'
      ],
      find: 'Liggen de groepen ver uit elkaar, dan vinden beide methodes het juiste aantal. In één wolk zonder structuur kiest het silhouet toch een aantal groepen, en zegt alleen de gap-statistiek één. Daarom moet je die vraag eerst stellen. Schuif je de groepen dichter bij elkaar, dan wordt de gap-statistiek voorzichtig: ze zegt sneller één dan jij zou doen. Geen van beide kent de biologie. Voor de irissen zeggen ze allebei twee, terwijl de botanici drie soorten tellen, om redenen die deze vier metingen niet tonen.'
    },
    '17.5': {
      tab: 'Opnieuw?',
      title: 'Zou je ze terugvinden?',
      lead: 'Je groepen komen uit een steekproef, dus een andere steekproef had wat andere groepen gegeven. Neem twee keer 80% van de gegevens, groepeer elk deel apart, en kijk of de gemeenschappelijke punten beide keren samen terechtkomen.',
      params: { data: 'Gegevens', k: 'Aantal groepen, k' },
      opts: { data: { iris: 'Irissen', cloud: 'Eén wolk, geen groepen' } },
      acts: { one: 'Nog een keer', many: '50 keer', again: 'Begin opnieuw' },
      reads: { last: 'Overeenkomst, deze keer', mean: 'Gemiddelde overeenkomst', n: 'Vergelijkingen', real: 'Echte groepen' },
      lab: {
        a: 'Eerste 80%',
        b: 'Tweede 80%',
        x: 'Overeenkomst (1 = dezelfde groepen, 0 = toeval)',
        n: 'Vergelijkingen',
        out: 'deze keer weggelaten',
        mean: 'gemiddelde',
        real: { iris: '3 soorten', cloud: 'geen' }
      },
      q: 'Groepen die je telkens weer vindt: zijn die echt?',
      o: ['Ja, dat bewijst het', 'Niet noodzakelijk'],
      a: 1,
      why: 'Toevallige groepen komen zelden terug, dus is stabiliteit een goed teken. Maar ook een batcheffect komt elke keer terug.',
      tries: [
        'Doe het 50 keer voor de irissen met 2 groepen, en dan met 3.',
        'Vraag 5 groepen irissen. Welk deel van het beeld verandert van de ene keer tot de andere?',
        'Neem nu de wolk zonder groepen. Hoe stabiel zijn groepen die niet bestaan?',
        'Neem een paar keer een andere wolk, met 2 tot 6 groepen. Wat is de beste overeenkomst die je uit niets kunt halen?'
      ],
      find: 'Twee groepen irissen komen elke keer identiek terug, en drie bijna (ongeveer 0,9). Met meer groepen daalt de overeenkomst, omdat de sneden midden door een wolk lopen. In een wolk zonder groepen is de overeenkomst meestal veel lager, maar niet nul, en nu en dan is ze vrij hoog. Stabiliteit is dus nodig, maar niet voldoende. Ze zegt dat je dezelfde groepen zou vinden in gegevens die op dezelfde manier zijn verzameld. Of ze iets betekenen, is een vraag voor nieuwe gegevens.'
    },
    '17.6': {
      tab: 'Dubbel gebruik',
      title: 'Het celtype dat er niet was',
      lead: 'Tweehonderd cellen, vijftig genen, en niets dan ruis. Je clustert de cellen in twee groepen, en test dan voor elk gen of de groepen verschillen, met een degelijke correctie voor meervoudig testen. Hoeveel markergenen vind je?',
      params: { test: 'Welke genen test je?', d: 'Echt verschil tussen twee celtypes, in 10 van de genen (SD)' },
      opts: { test: { same: 'De genen die de groepen maakten', other: 'Andere genen' } },
      acts: { again: 'Neem andere cellen' },
      reads: { hit: 'Gevonden markergenen', min: 'Kleinste p', true: 'Echte markergenen daarbij', n: 'Geteste genen' },
      lab: {
        gene: 'Gen',
        p: '−log10(p)',
        best: 'Expressie van gen {j}',
        g: 'groep {k}',
        made: 'gebruikt voor de groepen',
        hit: 'significant na correctie',
        not: 'niet significant'
      },
      q: 'In deze gegevens zit helemaal geen structuur. Hoeveel van de 50 genen verschillen significant tussen de twee groepen, na de correctie?',
      o: ['Geen, of bijna geen', 'Ongeveer 2 of 3', 'Meer dan 10'],
      a: 2,
      why: 'De groepen zijn gemaakt om juist in deze genen zo veel mogelijk te verschillen. Natuurlijk verschillen ze dan.',
      tries: [
        'Neem een paar keer andere cellen. Hoeveel markers vind je telkens, en hoe klein is de kleinste p?',
        'Test nu de genen die geen rol speelden bij het maken van de groepen. Wat blijft er over?',
        'Maak twee echte celtypes, met een echt verschil van 1 SD. Overleven ze de eerlijke test?',
        'En een echt verschil van 0,5 SD? Wat vertellen beide aanpakken je?'
      ],
      find: 'Uit zuivere ruis haal je zo’n vijftien tot twintig “markergenen”, met heel kleine p-waarden. De t-toets vraagt hoe verrassend het verschil zou zijn als de groepen gevormd waren zonder naar de gegevens te kijken, maar ze zijn gevormd door te kijken. Geen correctie voor meervoudig testen herstelt dat. Test op genen die de groepen niet maakten, en het celtype verdwijnt, zoals het hoort. Een echt verschil overleeft die test, als het groot genoeg is. Nog beter is een ander soort bewijs: een kleuring, een functie of een nieuw experiment.'
    },
    '18.1': {
      tab: 'Ruis in het kwadraat',
      title: 'Half het effect, vier keer de planten',
      lead: 'Elke powerberekening verbindt vier dingen: het effect, de ruis, de steekproefgrootte en de fouten die je aanvaardt. Leg er drie vast, en het vierde volgt.',
      params: { d: 'Verschil dat je wilt aantonen (cm)', sd: 'Standaardafwijking (cm)', n: 'Planten per groep die je je kunt veroorloven' },
      reads: {
        pw: 'Power met jouw aantal planten',
        need: 'Planten per groep voor 80%',
        half: 'Hetzelfde, voor het halve verschil',
        dbl: 'Hetzelfde, voor het dubbele verschil',
        env: 'Op een envelop: 16 × SD² / verschil²',
        eff: 'Kleinste verschil dat je met jouw aantal kunt aantonen'
      },
      lab: { x: 'Planten per groep', y: 'Power', d: 'verschil van {d} cm' },
      q: 'Je hebt 37 planten per groep nodig om 2 cm aan te tonen. Hoeveel heb je er nodig om 1 cm aan te tonen?',
      o: ['Ongeveer 74', 'Ongeveer 145', 'Ongeveer 20'],
      a: 1,
      why: 'De verhouding van ruis tot effect wordt gekwadrateerd. Half het effect vraagt vier keer zo veel planten.',
      tries: [
        'Halveer het verschil, en vergelijk het aantal planten. Halveer dan in de plaats daarvan de standaardafwijking.',
        'Hoe goed is de berekening op de envelop? Wanneer schiet ze tekort?',
        'Je kunt je 10 planten per groep veroorloven. Welk verschil kun je aantonen? Zou dat de moeite waard zijn om te weten?',
        'Volg één curve. Hoeveel planten kost het om van 50% naar 80% te gaan, en van 80% naar 95%?'
      ],
      find: 'Met een verschil van 2 cm en een standaardafwijking van 3 cm heb je 37 planten per groep nodig, voor 1 cm 143, en voor 4 cm maar 10. Halveer je de ruis, dan heb je een kwart van de planten nodig. Vaak weet je beter hoeveel planten je je kunt veroorloven dan hoe groot het effect is. Draai de vraag dan om: tien planten per groep zullen waarschijnlijk alles missen wat kleiner is dan 4 cm. Gaat het je om 2 cm, dan is dat niet het experiment dat je moet doen, en nu weet je dat voor je zaait.'
    },
    '18.2': {
      tab: 'De pilot',
      title: 'Een kleine pilot is een wilde gok',
      lead: 'Je kent de standaardafwijking niet, dus doe je een pilot met een paar planten en plan je je experiment met de uitkomst. De echte waarde is 3 cm, maar de labs in dit experiment weten dat niet.',
      params: { n0: 'Planten in de pilot', d: 'Verschil dat je wilt aantonen (cm)' },
      acts: { one: 'Eén pilot', many: '500 pilots', again: 'Begin opnieuw' },
      reads: {
        sd: 'Standaardafwijking in de laatste pilot',
        range: 'Echte waarden die daarbij passen (95%)',
        nr: 'Planten per groep die dan nodig zouden zijn',
        need: 'Echt nodig',
        few: 'Plannen die te klein zijn',
        k: 'Pilots'
      },
      lab: { x: 'Gepland aantal planten per groep', y: 'Labs', need: 'echt nodig', few: 'te klein', ok: 'groot genoeg' },
      q: 'Een pilot met 5 planten geeft een standaardafwijking van 3 cm. Hoeveel planten per groep kun je nodig hebben, als je rekening houdt met de onzekerheid van die 3?',
      o: ['Tussen 30 en 45', 'Tussen 14 en 293', 'Precies 37'],
      a: 1,
      why: 'Een standaardafwijking uit vijf planten is zelf een wilde schatting: alles van 1,8 tot 8,6 cm past erbij.',
      tries: [
        'Doe een paar pilots, een voor een, en kijk hoe het plan op en neer springt.',
        'Doe 500 pilots met 5 planten. Hoeveel labs plannen een experiment dat te klein is?',
        'Hoe groot moet de pilot zijn voor de plannen in de buurt van de waarheid komen?',
        'Wat zou je doen in plaats van een grotere pilot?'
      ],
      find: 'Na een pilot van vijf planten lopen de geplande aantallen van een handvol tot meer dan honderd planten, en plant meer dan de helft van de labs te weinig. Pas als een pilot ongeveer zo groot is als het echte experiment, kun je zijn standaardafwijking vertrouwen. Gebruik een pilot dus om te zien of je protocol werkt. Combineer voor de standaardafwijking eerdere experimenten en de literatuur, en toon altijd wat er met de steekproefgrootte gebeurt als je er een kwart naast zit.'
    },
    '18.3': {
      tab: 'Proefopzetten',
      title: 'De enige gratis lunch in deze cursus',
      lead: 'Eén vraag, één verschil, één ruisniveau en zeven proefopzetten. Hoeveel planten kost elk ervan voor een power van 80%?',
      params: {
        d: 'Aan te tonen verschil (cm)',
        sd: 'Standaardafwijking tussen planten (cm)',
        r: 'Correlatie binnen een paar',
        sh: 'Aandeel van de variantie tussen de schappen (%)',
        icc: 'Aandeel van de variantie tussen de potten (%)',
        m: 'Zaailingen per pot'
      },
      reads: {
        two: 'Twee groepen: planten per groep',
        paired: 'Paren',
        block: 'Schappen, met elk twee planten',
        nested: 'Potten per groep',
        worth: 'Wat de zaailingen van één pot samen waard zijn'
      },
      lab: {
        x: 'Planten in het hele experiment',
        two: 'Twee onafhankelijke groepen',
        paired: 'Paren: twee stekken van één moederplant',
        block: 'Blokken: beide behandelingen op elk schap',
        main: '2 × 2-factorieel, hoofdeffecten',
        multi: 'Twee behandelingen tegen één controle',
        nested: 'Meerdere zaailingen in één pot',
        inter: '2 × 2-factorieel, interactie',
        ref: 'de referentie',
        own: 'een andere vraag: hangt het ene effect af van het andere?'
      },
      q: 'Twee onafhankelijke groepen vragen 74 planten. Je gebruikt paren van stekken die op elkaar lijken (correlatie 0,7). Hoeveel planten heb je nu nodig?',
      o: ['Ongeveer 26', 'Ongeveer 52', 'Nog altijd 74'],
      a: 0,
      why: 'Wat de twee stekken gemeen hebben, valt weg uit de vergelijking. Alleen de variatie binnen een paar blijft over.',
      tries: [
        'Verlaag de correlatie binnen de paren. Vanaf welke waarde besparen paren niets meer?',
        'Verhoog het aantal zaailingen per pot van 5 naar 100. Hoeveel potten bespaart dat?',
        'Zet het aandeel van de variantie tussen de potten op 0, en dan op 100%. Wanneer is een zaailing evenveel waard als een pot?',
        'Vergelijk de hoofdeffecten met de interactie. Hoeveel keer zo veel planten vraagt de interactie?'
      ],
      find: 'Dezelfde vraag kost 74 planten in twee groepen, 44 in blokken en 26 in paren, omdat paren en blokken variatie wegnemen die je vooraf kunt herkennen. Een factoriële proefopzet beantwoordt twee vragen voor de prijs van één, maar een interactie van dezelfde grootte vraagt ongeveer vier keer zo veel planten. Meer zaailingen in dezelfde pot helpen eerst een beetje, en al snel nauwelijks nog: honderd ervan zijn minder waard dan vier onafhankelijke planten, als een kwart van de variantie tussen de potten zit. Zoek dus een betere proefopzet voor je meer planten koopt.'
    },
    '18.4': {
      tab: 'Vissen of metingen',
      title: 'Meer aflezingen maken niet meer vissen',
      lead: 'Een geneesmiddel verlaagt de hartslag van zebravissen. Vissen zijn duur en aflezingen goedkoop, dus waarom meet je niet een paar vissen heel vaak?',
      params: {
        f: 'Vissen per groep',
        k: 'Metingen per vis',
        d: 'Effect van het geneesmiddel (slagen per minuut)',
        sf: 'SD tussen vissen',
        sr: 'SD tussen aflezingen van één vis'
      },
      acts: { sim: 'Voer 200 experimenten uit' },
      reads: {
        pw: 'Power',
        sim: 'Significant in de simulatie',
        tot: 'Aflezingen in totaal',
        top: 'Power met eindeloos veel aflezingen per vis',
        more: 'Power met één vis meer per groep'
      },
      lab: { x: 'Metingen per vis', y: 'Power', you: '{f} vissen per groep (de jouwe)', others: 'andere aantallen vissen', sim: 'gesimuleerde experimenten' },
      q: 'Drie vissen per groep, elk tien aflezingen. Je gaat naar veertig aflezingen per vis. Wat gebeurt er met de power?',
      o: ['Die wordt ongeveer vier keer zo groot', 'Die verdubbelt', 'Hij verandert nauwelijks'],
      a: 2,
      why: 'Meer aflezingen vertellen je meer over deze zes vissen. Ze vertellen je niets over hoe sterk vissen verschillen.',
      tries: [
        'Verhoog het aantal aflezingen voor drie vissen. Waar stopt de curve?',
        'Voeg nu in de plaats daarvan vissen toe. Hoeveel heb je er nodig voor 80%?',
        'Voer 200 experimenten uit, en vergelijk de uitkomst met de curve. Doe het dan opnieuw. Hoe sterk schommelt het?',
        'Zet de SD tussen vissen op 0. Helpen de aflezingen nu? Wanneer zou dat realistisch zijn?'
      ],
      find: 'Drie vissen per groep hebben een power van ongeveer 24%, of je nu tien of veertig aflezingen neemt. Elke lijn wordt al snel vlak, en alleen meer vissen tillen je naar de volgende lijn: tien per groep brengen je op ongeveer 80%. Je vindt hetzelfde getal met een simulatie: laat de computer het experiment een paar honderd keer doen, en tel hoe vaak hij het effect vindt. Dat werkt voor elke proefopzet, ook als er geen formule is. En als je niet kunt opschrijven hoe je je experiment moet simuleren, ben je nog niet klaar om het te doen.'
    },
    '18.5': {
      tab: 'Winnaarsvloek',
      title: 'Significant, en veel te groot',
      lead: 'Vijfduizend labs bestuderen dezelfde meststof. Het echte effect is voor allemaal hetzelfde, maar de experimenten zijn klein. Zoals een tijdschrift dat positieve resultaten verkiest, kijken we naar de significante.',
      params: { n: 'Planten per groep', d: 'Echt verschil (cm)' },
      acts: { again: 'Laat 5 000 andere labs het doen' },
      reads: {
        pw: 'Significante studies',
        all: 'Gemiddelde schatting, alle studies',
        sig: 'Gemiddelde schatting, significante studies',
        ex: 'Significante schatting tegenover de waarheid',
        plan: 'Planten per groep in een vervolgstudie die daarop steunt',
        pw2: 'Echte power van die vervolgstudie'
      },
      lab: { x: 'Geschat verschil (cm)', y: 'Studies', true: 'de waarheid', yes: 'significant', no: 'niet significant', mean: 'gemiddelde van de significante' },
      q: 'Het echte verschil is 2 cm, en elk lab gebruikt 10 planten per groep. Wat vinden de significante studies gemiddeld?',
      o: ['Ongeveer 2 cm', 'Minder dan 2 cm', 'Ongeveer 3,5 cm'],
      a: 2,
      why: 'Met zo weinig planten volstaat een verschil van 2 cm niet om significant te worden. Alleen labs met geluk aan hun kant geraken door de filter.',
      tries: [
        'Vergelijk het gemiddelde van alle studies met dat van de significante.',
        'Verhoog het aantal planten tot 37, en dan tot 100. Wat gebeurt er met de overdrijving?',
        'Met 4 planten per groep: vinden sommige labs een significant effect in de verkeerde richting?',
        'Je plant een vervolgstudie op een significante schatting uit een kleine studie. Hoe groot is je echte kans op succes?'
      ],
      find: 'Alle studies samen hebben gemiddeld gelijk. Maar met 10 planten per groep melden de significante ongeveer 3,5 cm waar de waarheid 2 cm is, en bijna geen enkele heeft de grootte juist. Dit is de vloek van de winnaar: met een lage power gaan significant zijn en juist zijn nauwelijks samen. Plan je een nieuwe studie op zo’n schatting, dan neem je 13 planten per groep en heb je een echte power van ongeveer 37%. Dan “repliceert het effect niet”, hoewel niemand heeft valsgespeeld. Met genoeg power verdwijnt de vloek.'
    },
    '18.6': {
      tab: 'Achteraf',
      title: 'De p-waarde in een ander kostuum',
      lead: 'Je resultaat is niet significant, en een reviewer vraagt de “waargenomen power”: de power, berekend uit het verschil en de standaardafwijking die je vond. Wat voegt dat getal toe?',
      params: { d: 'Echt verschil (cm)', n: 'Planten per groep' },
      acts: { one: 'Eén studie', many: '50 studies', again: 'Begin opnieuw' },
      reads: { p: 'p-waarde van de laatste studie', o: 'Haar waargenomen power', real: 'Echte power', ci: '95%-interval van het verschil', n: 'Studies' },
      lab: { x: 'p-waarde', y: 'Waargenomen power', real: 'echte power', last: 'de laatste studie' },
      q: 'Een studie geeft precies p = 0,05. Wat is haar waargenomen power?',
      o: ['Ongeveer 5%', 'Ongeveer 50%', 'Ongeveer 80%', 'Onmogelijk te zeggen'],
      a: 1,
      why: 'De waargenomen power wordt berekend uit dezelfde getallen als de p-waarde. Elke p heeft zijn eigen waargenomen power, en voor p = 0,05 is die ongeveer 50%.',
      tries: [
        'Doe 50 studies. Verlaat er één de curve?',
        'Kijk naar de studies met p boven 0,05. Hoe hoog komt hun waargenomen power?',
        'Vergelijk de waargenomen power met de echte. Vertelt de ene je iets over de andere?',
        'Kijk naar het interval van een studie die niet significant is. Wat kan het uitsluiten?'
      ],
      find: 'Alle studies liggen op één curve. Ken je p, dan ken je de waargenomen power, dus die voegt niets toe. Een resultaat dat niet significant is, heeft altijd een waargenomen power onder ongeveer 50%, wat de echte power ook is, en de berekening zal dus elk negatief resultaat “verklaren” als een gebrek aan power. Wil je weten wat een afgeronde studie kon uitsluiten, kijk dan naar het interval. Loopt het van −0,3 tot 0,4 cm, dan is er geen belangrijk effect. Loopt het van −3 tot 4 cm, dan heb je heel weinig geleerd.'
    },
    '19.1': {
      tab: 'De eendentest',
      title: 'Een goede test, een positieve eend, en waarschijnlijk gezond',
      lead: 'Je screent wilde eenden op vogelgriep. De test vindt 90% van de besmette vogels, en is terecht negatief bij 95% van de gezonde. Je vangt een eend, en ze test positief. Hoe zeker ben je dat ze besmet is? Reken niet, maar tel.',
      params: { prev: 'Besmette eenden in de streek (%)', sens: 'Besmette eenden die positief testen (%)', spec: 'Gezonde eenden die negatief testen (%)' },
      acts: { next: 'Test de positieve opnieuw', first: 'Terug naar de eerste test' },
      reads: {
        prior: 'Besmet, voor deze test',
        pos: 'Positieve tests bij 1 000 eenden',
        post: 'Besmet, als de test positief is',
        npv: 'Gezond, als de test negatief is',
        fa: 'Vals alarm bij de positieve tests'
      },
      lab: {
        pic: '1 000 eenden',
        flock: '1 000 eenden, waarvan {q} besmet zijn.',
        again: 'Test {t}: 1 000 eenden die tot nu toe elke keer positief waren. Daarvan zijn er {q} besmet.',
        tp: 'besmet, positief: {n}',
        fn: 'besmet, maar gemist: {n}',
        fp: 'gezond, maar positief: {n}',
        tn: 'gezond, negatief: {n}'
      },
      q: 'Van alle eenden is 2% besmet. De jouwe test positief. Hoe waarschijnlijk is het dat ze besmet is?',
      o: ['Ongeveer 90%', 'Ongeveer 95%', 'Ongeveer 27%'],
      a: 2,
      why: 'Van 1 000 eenden zijn er 18 besmet en positief, en 49 gezond en positief. Dus 18 op 67.',
      tries: [
        'Tel de gekleurde eenden: hoeveel zijn er oranje, en hoeveel blauw?',
        'Test de positieve opnieuw. Hoe zeker ben je na de tweede test?',
        'Wat als 20% van de eenden besmet is, zoals bij een uitbraak? En 0,1%?',
        'Je mag één ding verbeteren: meer besmette eenden vinden, of minder vals alarm geven. Wat helpt het meest als de besmetting zeldzaam is?'
      ],
      find: 'De test is goed, maar de besmetting is zeldzaam. Er zijn dus veel meer gezonde eenden die vals alarm kunnen geven dan besmette die een echt alarm kunnen geven. “Hoe waarschijnlijk is een positieve test, als de eend besmet is?” (90%) en “Hoe waarschijnlijk is een besmetting, als de test positief is?” (27%) zijn verschillende vragen. Om van de ene naar de andere te gaan heb je de prior nodig: wat je voor de test wist. Na een tweede positieve test is de uitkomst 87%, op voorwaarde dat de twee tests hun fouten onafhankelijk van elkaar maken: de posterior van vandaag is de prior van morgen.'
    },
    '19.2': {
      tab: 'Prior en gegevens',
      title: 'Twee mensen, dezelfde zaden',
      lead: 'Een nieuwe partij zaad: je zaait tien zaden, en zes ontkiemen. De leverancier zegt dat het meestal ongeveer 80% is. Een scepticus gelooft vooraf niets. Wat moeten ze nu elk denken?',
      params: { c: 'Kieming die je vooraf verwacht', w: 'Hoe zeker ben je? Zo veel eerdere zaden waard', th: 'Grens: de kiemkracht moet hoger zijn dan' },
      acts: { ten: 'Zaai er 10 bij', hundred: 'Zaai er 100 bij', again: 'Neem een andere partij zaad' },
      reads: {
        data: 'Ontkiemd tot nu toe',
        ea: 'Beste schatting van de scepticus',
        eb: 'Jouw beste schatting',
        ci: 'Jouw 95%-geloofwaardigheidsinterval',
        pa: 'Boven de grens, zegt de scepticus',
        pb: 'Boven de grens, zeg jij'
      },
      lab: { x: 'Kiemkracht', y: 'Aannemelijkheid', flat: 'de scepticus', own: 'jij', prior: 'streepjes: voor de gegevens', data: 'alleen de gegevens' },
      q: 'De twee zijn het oneens na 10 zaden. Wat gebeurt er na een paar honderd?',
      o: ['Ze zijn het nog altijd oneens, want hun priors verschillen', 'Ze komen dicht bij elkaar uit', 'De scepticus wint altijd'],
      a: 1,
      why: 'De posterior is een compromis tussen de prior en de gegevens. Met veel gegevens telt de prior nauwelijks nog mee.',
      tries: [
        'Zaai er een paar keer 10 bij, en dan 100. Wanneer ontmoeten de twee curves elkaar?',
        'Maak de prior 200 zaden waard. Hoeveel gegevens kost het nu om je van mening te doen veranderen?',
        'Wees heel zeker van iets verkeerds: verwacht 0,1. Wat zegt je curve na 10 zaden, en na 300?',
        'Verplaats de grens. “De kans dat de kiemkracht boven 50% ligt”: mocht een eerdere methode dat zeggen?'
      ],
      find: 'De prior en de gegevens tellen elk mee volgens de informatie die ze dragen. Na tien zaden heeft de prior die twintig zaden waard is, nog de leiding. Na honderd hebben de gegevens de bovenhand, en vallen de twee curves bijna samen. De uitkomst is niet één getal maar een hele verdeling, en je mag haar vragen wat je wilt: de scepticus geeft een kans van ongeveer 73% dat meer dan de helft van de zaden zal ontkiemen. Alleen wie vooraf volkomen zeker is, kan door geen enkel gegeven worden bereikt.'
    },
    '19.3': {
      tab: 'Meer dan 2 cm?',
      title: 'De vraag die een teler stelt',
      lead: 'Nog eens de meststof van module 4, op dezelfde planten. De teler vraagt geen p-waarde, maar de kans dat de winst meer dan 2 cm is, want zoveel is er nodig om de kosten terug te verdienen.',
      params: { s0: 'Breedte van de prior (SD, cm)', m0: 'Midden van de prior (cm)', n: 'Planten per groep', th: 'Winst die je nodig hebt (cm)' },
      acts: { again: 'Herhaal het experiment' },
      reads: {
        est: 'Schatting uit de gegevens alleen',
        ci: '95%-betrouwbaarheidsinterval',
        med: 'Bayesiaanse schatting',
        cr: '95%-geloofwaardigheidsinterval',
        any: 'Kans op enige winst',
        th: 'Kans op de winst die je nodig hebt'
      },
      lab: { x: 'Effect van de meststof (cm)', y: 'Aannemelijkheid', prior: 'prior: voor de gegevens', data: 'de gegevens', post: 'posterior: na de gegevens' },
      q: 'Hoe verhoudt het bayesiaanse interval zich met een milde prior tot het betrouwbaarheidsinterval?',
      o: ['Het is veel smaller', 'Het is bijna hetzelfde', 'Het is veel breder'],
      a: 1,
      why: 'Met redelijke gegevens en een milde prior verschillen de getallen nauwelijks. Wat verschilt, is wat je erover mag zeggen.',
      tries: [
        'Zet de breedte van de prior op 1 cm: een scepticus die niet in grote effecten gelooft. Wat gebeurt er met de schatting?',
        'Zet ze op 50 cm. Verandert er iets vergeleken met 5 cm?',
        'Verplaats de winst die je nodig hebt van 0 naar 4 cm, en volg de kans.',
        'Neem 4 planten per groep, en dan 100. Wanneer doet de prior ertoe?'
      ],
      find: 'De milde prior en de heel brede geven bijna hetzelfde antwoord als module 4: ongeveer 1,1 tot 4,3 cm. Maar nu mag je zeggen dat het echte effect daarin ligt met een kans van 95%, gegeven dit model en deze prior, en dat een winst van meer dan 2 cm een kans van ongeveer 81% heeft. De scepticus met een prior van 1 cm eindigt op 1,6 cm. “Het werkt” is dus een robuuste conclusie, en “het geeft meer dan 2 cm” niet. Herhaal de analyse altijd met een andere redelijke prior. Verandert de conclusie, dan zijn de gegevens niet sterk genoeg om de zaak te beslechten.'
    },
    '19.4': {
      tab: 'Een koppige prior',
      title: 'De prior die het experiment deed',
      lead: 'Een groep gelooft vast in haar groeimiddel, dus vertrekt ze van een smalle prior rond 3 cm. Het geld is krap: vier planten per groep. In werkelijkheid doet het product niets. Laat duizend zulke groepen het experiment doen.',
      params: { m0: 'Wat ze vooraf geloven (cm)', s0: 'Hoe vast: breedte van de prior (SD, cm)', n: 'Planten per groep', d: 'Echt effect (cm)' },
      acts: { again: 'Nog 1 000 groepen' },
      reads: {
        w: 'Aandeel van de gegevens in het antwoord',
        pw: 'Aandeel van de prior in het antwoord',
        yes: 'Groepen die minstens 95% zeker zijn dat het werkt',
        weak: 'Hetzelfde, met een milde prior',
        d: 'Echt effect'
      },
      lab: {
        x: 'Effect (cm)',
        x2: 'Schatting (cm)',
        one: 'De eerste groep',
        all: 'Alle 1 000 groepen',
        prior: 'prior',
        data: 'gegevens',
        post: 'posterior',
        true: 'de waarheid'
      },
      q: 'Het product doet niets. Hoeveel van de duizend enthousiaste groepen zijn op het einde minstens 95% zeker dat het werkt?',
      o: ['Ongeveer 5%', 'Ongeveer de helft', 'Allemaal'],
      a: 2,
      why: 'Met vier planten per groep dragen de gegevens maar 10% van het antwoord bij. De rest is de prior die met zichzelf praat.',
      tries: [
        'Vergelijk de prior met de posterior van de eerste groep. Wat hebben ze uit het experiment geleerd?',
        'Geef ze meer planten. Hoeveel zijn er nodig voor de waarheid een kans krijgt?',
        'Maak de prior 2 of 3 cm breed, met vier planten. Hoeveel groepen laten zich nu misleiden?',
        'Draai het om: een echt effect van 3 cm, en een groep die vast in 0 gelooft. Wat besluiten ze?'
      ],
      find: 'Elke enthousiaste groep is zeker van een product dat niets doet, en geen enkele uitkomst had haar van mening kunnen doen veranderen. Dat is geen experiment, maar een geloof met versiering. Met een milde prior laat maar een paar procent zich misleiden. Zelfs met 128 planten per groep richt de smalle prior nog schade aan. Het verweer is niet priors te vermijden, maar ze te tonen: teken de prior en de posterior in één figuur. Zien ze er hetzelfde uit, dan heb je niets uit de gegevens geleerd.'
    },
    '19.5': {
      tab: 'Een toevalswandeling',
      title: 'Hoe je naar de posterior wandelt',
      lead: 'Voor de meeste modellen kan niemand de posterior opschrijven. Een computer vindt hem door te wandelen. Hij stelt een willekeurige stap voor. Is de nieuwe plaats aannemelijker? Dan gaat hij erheen. Minder aannemelijk? Dan gaat hij er soms heen. Hier zoekt de wandeling de kiemkracht, na 6 van de 10 zaden.',
      params: { st: 'Grootte van de stappen (SD)' },
      acts: { one: 'Eén stap', some: '100 stappen', many: '5 000 stappen', again: 'Begin opnieuw' },
      reads: { n: 'Stappen', acc: 'Aanvaarde voorstellen', walk: 'Kiemkracht boven 50%, volgens de wandeling', exact: 'Kiemkracht boven 50%, exact' },
      lab: {
        step: 'Stap (de laatste 300)',
        x: 'Kiemkracht',
        hist: 'Waar de wandeling is geweest',
        walk: 'de wandeling',
        exact: 'de exacte posterior',
        start: 'De wandeling begint op een rare plaats: 5%. Zet een stap.',
        up: 'De nieuwe plaats is aannemelijker, dus gaat de wandeling erheen.',
        lucky: 'De nieuwe plaats is minder aannemelijk (verhouding {r}), maar de wandeling gaat er toch heen.',
        stay: 'De nieuwe plaats is minder aannemelijk (verhouding {r}), en deze keer blijft de wandeling waar ze is.'
      },
      q: 'Waarom aanvaardt de wandeling soms een plaats die minder aannemelijk is?',
      o: ['Anders klimt ze naar de top en blijft ze daar', 'Om tijd te sparen', 'Bij vergissing'],
      a: 0,
      why: 'We willen niet alleen de aannemelijkste waarde. We willen alle aannemelijke waarden, elk zo vaak als ze verdient.',
      tries: [
        'Zet losse stappen vanaf het begin. Hoe snel verlaat de wandeling de rare plaats?',
        'Zet 5 000 stappen, en vergelijk de staven met de curve.',
        'Kies piepkleine stappen van 0,01, en begin opnieuw met 100 stappen. Wat loopt er mis?',
        'Kies reuzenstappen van 2. Hoeveel voorstellen worden aanvaard, en hoe ziet de wandeling eruit?'
      ],
      find: 'Na genoeg stappen is de wandeling overal in de juiste verhouding geweest, en hoef je alleen nog te tellen: het aandeel stappen boven 50% is de kans die je zocht. Met piepkleine stappen wordt bijna alles aanvaard, maar de wandeling kruipt, en het duurt heel lang voor ze het hele landschap heeft gezien. Met reuzenstappen blijft ze meestal waar ze is. Daarom ga je na of de computer klaar is met zijn werk: verschillende onafhankelijke wandelingen moeten hetzelfde verhaal vertellen (Rhat dicht bij 1), en er moeten genoeg effectieve stappen zijn (n_eff).'
    },
    own: {
      describe: {
        tab: 'Beschrijf één variabele',
        title: 'Hoe ziet ze eruit?',
        lead: 'Kijk voor je rekent. Is er één piek, is er een staart, is er een waarde die er niet thuishoort?',
        need: 'Heeft een kolom met getallen nodig',
        roles: { y: 'Variabele' },
        params: { bins: 'Aantal balken', scale: 'Schaal' },
        opts: { scale: { raw: 'Oorspronkelijk', log: 'Logaritme' } },
        reads: { n: 'Waarden', mean: 'Gemiddelde', median: 'Mediaan', sd: 'Standaardafwijking', iqr: 'Interkwartielafstand', range: 'Laagste tot hoogste' },
        mind: 'Een gemiddelde ver van de mediaan wijst op scheefheid of uitschieters. Meld dan de mediaan en de interkwartielafstand, of werk met logaritmen. Zijn er twee pieken, dan beschrijft geen enkel getal je gegevens.'
      },
      compare: {
        tab: 'Vergelijk groepen',
        title: 'Verschillen de groepen?',
        lead: 'Elk punt is een rij van je tabel. Het interval zegt hoe groot het verschil tussen de gemiddelden kan zijn.',
        need: 'Heeft een kolom met getallen en een kolom met groepen nodig',
        roles: { y: 'Variabele', g: 'Groepen' },
        params: { scale: 'Schaal' },
        opts: { scale: { raw: 'Oorspronkelijk', log: 'Logaritme' } },
        reads: { diff: 'Verschil tussen de gemiddelden', t: 't-toets (Welch), p', w: 'Mann-Whitney, p', f: 'ANOVA', k: 'Kruskal-Wallis, p' },
        mind: 'Deze tests behandelen elke rij als een ander individu. Zijn er meerdere rijen per dier, plant of persoon? Kies dan “Herhaalde metingen”. En is het verschil groot genoeg om ertoe te doen? Dat beantwoordt geen enkele test voor jou.'
      },
      shuffle: {
        tab: 'Schud de etiketten',
        title: 'Wat als de etiketten niets betekenden?',
        lead: 'Je schudt de etiketten van de groepen over je eigen waarden en ziet hoe groot een verschil het toeval maakt.',
        need: 'Heeft een kolom met getallen en een kolom met twee groepen nodig',
        roles: { y: 'Variabele', g: 'Twee groepen' },
        acts: { one: 'Schud één keer', many: 'Schud 1000 keer' },
        reads: { d: 'Jouw verschil tussen de gemiddelden', k: 'Schudbeurten', pp: 'Aandeel minstens zo ver van nul (p)' },
        mind: 'Geen formule en geen normale verdeling, maar toch één voorwaarde: dat de rijen onafhankelijk van elkaar zijn.'
      },
      boot: {
        tab: 'Bootstrap',
        title: 'Hoe onzeker is je getal?',
        lead: 'Je trekt nieuwe steekproeven uit je eigen gegevens en ziet hoeveel het resultaat varieert.',
        need: 'Heeft een kolom met getallen nodig',
        roles: { y: 'Variabele' },
        params: { stat: 'Wat wil je weten?' },
        opts: { stat: { median: 'Mediaan', mean: 'Gemiddelde', sd: 'Standaardafwijking', iqr: 'Interkwartielafstand' } },
        acts: { one: 'Trek één steekproef', many: 'Trek 1000 steekproeven' },
        reads: { obs: 'In je gegevens', b: 'Getrokken steekproeven', se: 'Standaardfout', ci: '95%-interval' },
        mind: 'De bootstrap kent alleen wat er in je steekproef zit. Met minder dan ongeveer 20 waarden is het interval te smal, en een vertekende steekproef blijft vertekend.'
      },
      relate: {
        tab: 'Breng twee getallen in verband',
        title: 'Gaan ze samen?',
        lead: 'Een lijn door je eigen punten, met haar helling, en de residuen die je zeggen of de lijn zinvol is.',
        need: 'Heeft twee kolommen met getallen nodig',
        roles: { x: 'Horizontaal (x)', y: 'Verticaal (y)' },
        params: { scale: 'Schaal', show: 'Toon' },
        opts: { scale: { raw: 'Oorspronkelijk', log: 'Logaritme van beide' }, show: { line: 'De lijn', resid: 'De residuen' } },
        reads: {
          r: 'Pearsoncorrelatie',
          rho: 'Spearmancorrelatie',
          slope: 'Helling (95%-interval)',
          int: 'Intercept',
          p: 'p-waarde van de helling',
          r2: 'R²',
          sw: 'Normale residuen? Shapiro-Wilk, p',
          bp: 'Gelijke spreiding? Breusch-Pagan, p'
        },
        mind: 'Een correlatie is geen oorzaak, een kromme vraagt meer dan een lijn, en buiten het bereik van je punten is de lijn een gok.'
      },
      counts: {
        tab: 'Koppel twee categorieën',
        title: 'Hangen de twee categorieën samen?',
        lead: 'Je telt hoe vaak elke combinatie voorkomt, en vergelijkt dat met wat je zou verwachten als de twee niets met elkaar te maken hadden.',
        need: 'Heeft twee kolommen met categorieën nodig',
        roles: { g: 'Rijen', h: 'Kolommen' },
        reads: { x: 'Chi-kwadraat', p: 'p-waarde', fi: 'Exacte toets van Fisher, p', low: 'Kleinste verwachte aantal' },
        mind: 'Elk individu mag maar één keer geteld worden. Ligt een verwacht aantal onder ongeveer 5, vertrouw dan op de exacte toets van Fisher en niet op de chi-kwadraattoets.'
      },
      yesno: {
        tab: 'Ja of nee',
        title: 'Bij welke waarde slaat het om?',
        lead: 'De kans op een ja volgt een S-kromme. Dit is logistische regressie op je eigen gegevens.',
        need: 'Heeft een kolom met getallen en een kolom met twee antwoorden nodig',
        roles: { x: 'Verklarende variabele (x)', y: 'Ja of nee' },
        acts: { turn: 'Wissel ja en nee om' },
        reads: { or: 'Oddsratio per eenheid x (95%-interval)', p: 'p-waarde', half: 'De helft zegt ja bij' },
        mind: 'Een oddsratio vermenigvuldigt de odds, niet de kans. En let op de grootte van één eenheid x: een oddsratio per millimeter ligt dichter bij 1 dan een per centimeter.'
      },
      survival: {
        tab: 'Tijd tot het gebeurt',
        title: 'Hoelang duurt het?',
        lead: 'Een Kaplan-Meier-curve van je eigen gegevens, met de individuen bij wie nog niets gebeurd is.',
        need: 'Heeft een kolom met tijden nodig, en een kolom die zegt of het gebeurd is',
        roles: { t: 'Tijd', e: 'Is het gebeurd?', g: 'Groepen' },
        params: { band: '95%-band' },
        opts: { band: { no: 'Nee', yes: 'Ja' } },
        acts: { turn: 'Wissel ja en nee om' },
        reads: { ev: 'Gebeurtenissen', lr: 'Logranktoets, p', hr: 'Hazardratio, tweede groep tegenover de eerste' },
        mind: 'Hou de individuen bij wie niets gebeurde in de tabel, met de laatste dag waarop je ze zag. Vertrokken ze omdat het slecht met hen ging, dan is de curve te optimistisch.'
      },
      repeat: {
        tab: 'Herhaalde metingen',
        title: 'Individuen of metingen?',
        lead: 'Meerdere metingen per individu: wat gebeurt er als je ze allemaal telt, en wat als je het goed doet?',
        need: 'Heeft een kolom met getallen, een kolom met twee groepen, en een kolom die zegt welk individu het was, nodig',
        roles: { y: 'Variabele', g: 'Twee groepen', id: 'Individu' },
        reads: { n: 'Metingen / individuen', naive: 'Elke meting telt', honest: 'Elk individu telt', est: 'Verschil (95%-interval)', sd: 'SD tussen / binnen individuen' },
        mind: 'Meer metingen maken elk individu preciezer, maar geven je niet meer individuen.'
      },
      twoway: {
        tab: 'Twee factoren',
        title: 'Hangt het ene effect af van het andere?',
        lead: 'Twee factoren met elk twee niveaus. Evenwijdige lijnen betekenen dat elke factor zijn werk doet, wat de andere ook doet.',
        need: 'Heeft een kolom met getallen en twee kolommen met elk twee groepen nodig',
        roles: { y: 'Variabele', g: 'Eerste factor (lijnen)', h: 'Tweede factor (horizontaal)' },
        reads: { int: 'Interactie', a: 'Eerste factor', b: 'Tweede factor' },
        mind: 'Lees eerst de interactie. Doet die ertoe, dan bestaat “het” effect van een factor niet: zeg wat hij doet bij elk niveau van de andere.'
      },
      many: {
        tab: 'Veel variabelen',
        title: 'Het beste uitzicht op al je variabelen',
        lead: 'Principale-componentenanalyse (PCA) van je eigen tabel. Elk punt is een rij.',
        need: 'Heeft minstens drie kolommen met getallen nodig',
        roles: { v: 'Variabelen', g: 'Kleur' },
        params: { sc: 'Schaal de variabelen' },
        opts: { sc: { yes: 'Ja', no: 'Nee' } },
        reads: { p1: 'PC1 toont', p2: 'PC1 en PC2 samen', n: 'Rijen × variabelen' },
        mind: 'Laat kolommen weg die alleen een etiket zijn, zoals een rijnummer. Groepen die je hier ziet, zijn een idee, geen bewijs. Kleur ook volgens batch of dag, voor je in biologie gelooft.'
      }
    }
  }
};
