'use strict';
merge(LANG.nl, {
  ui: {
    title: 'Intuïtieve statistiek voor zeevarenden',
    simulated: 'De gegevens in deze app zijn gesimuleerd en de getallen zijn verzonnen, behalve de datasets die met R meekomen en die zo genoemd worden. Niets in deze app is een operationele limiet.'
  },
  modules: { 1: 'Statistisch denken op zee' },
  intro: {
    1: 'Je ziet nooit alle reizen, alleen een steekproef ervan. Wat vertelt die steekproef je, en hoe ver kan ze ernaast zitten?',
    8: 'Van ruwe gegevens naar een zin in je rapport: de hele route, stap voor stap, met bij elke stap een beslissing.',
    9: 'De loods stapt over of niet, een motor start of niet, een aantal alarmen tijdens een wacht: zulke gegevens volgen geen rechte lijn met normale fouten. Hoe modelleren we ze?',
    11: 'Vier metingen per schip, of 500 sensorkanalen per motor: niemand kan naar zoveel dimensies kijken. Hoe vind je het beeld dat het meeste laat zien?',
    13: 'Twee factoren tegelijk: snelheid en trim, coating en route. Hangt het effect van de eerste af van de tweede?',
    14: 'Tien noon reports van één schip zijn geen tien schepen. Hoe gebruik je ze allemaal zonder jezelf iets wijs te maken?',
    15: 'Hoelang duurt het tot iets het begeeft? En wat doe je met de onderdelen die nog werken?',
    16: 'Wat als er geen formule is, of als je de aannames ervan niet vertrouwt? Laat de computer de studie dan herhalen, met de gegevens die je hebt.'
  },
  guide: {
    names: 'Vervang my_data en de kolomnamen (y, x, group, unit) door die van jou.',
    ask: {
      cwhat: 'Wat heb je aan elke eenheid gemeten?',
      nrep: 'Hoeveel metingen heb je per eenheid?',
      trep: 'Hoeveel metingen heb je per eenheid?',
      crep: 'Hoeveel antwoorden heb je per eenheid?',
      corep: 'Hoeveel aantallen heb je per eenheid?',
      rrep: 'Hoeveel metingen heb je per eenheid?',
      lrep: 'Hoeveel antwoorden heb je per eenheid?'
    },
    hint: {
      factors: 'Een factor is iets wat je varieert of waarop je sorteert, zoals coating, route of scheepstype.',
      nrep: 'Een eenheid is wat de behandeling onafhankelijk heeft gekregen: een schip, een motor, een bemanning. Tien noon reports van één schip zijn tien metingen aan één eenheid.',
      trep: 'Een eenheid is wat de behandeling onafhankelijk heeft gekregen: een schip, een motor, een bemanning.',
      crep: 'Komen meerdere antwoorden van hetzelfde schip, dezelfde motor of dezelfde persoon?',
      corep: 'Komen meerdere aantallen van hetzelfde schip, dezelfde haven of dezelfde persoon?',
      rrep: 'Komen meerdere punten van hetzelfde schip, dezelfde motor of dezelfde persoon?',
      lrep: 'Komen meerdere antwoorden van hetzelfde schip, dezelfde motor of dezelfde persoon?'
    },
    say: {
      aim: { plan: 'Plannen hoeveel eenheden ik nodig heb' },
      cwhat: { number: 'Een meting (brandstof, tijd, temperatuur)', count: 'Een aantal (alarmen, tekortkomingen)', time: 'De tijd tot iets het begeeft of gebeurt' },
      rwhat: { number: 'Een meting (brandstof, tijd, temperatuur)', yesno: 'Ja of nee (begeven of niet)', count: 'Een aantal (alarmen, tekortkomingen)', time: 'De tijd tot iets het begeeft of gebeurt' }
    },
    leaf: {
      T: { check: 'Elke waarde komt van een andere eenheid, en geen enkele waarde domineert haar groep.', other: 'Vergelijk bij duidelijke uitschieters de rangen (Mann–Whitney). Komen dezelfde eenheden in beide groepen voor, gebruik dan de gepaarde t-toets.' },
      PT: { what: 'Elke eenheid is haar eigen controle, dus de variatie tussen eenheden valt weg. De toets werkt op de verschillen.', other: 'Gebruik bij scheve verschillen de rangtekentoets van Wilcoxon. Gebruik bij meer dan twee metingen per eenheid een gemengd model.' },
      MW: { check: 'Elke waarde komt van een andere eenheid. Verschillen de twee groepen ook in vorm, noem het dan geen verschil tussen medianen.' },
      PERM: { check: 'De eenheden moeten onafhankelijk zijn, want schudden neemt aan dat elk label op elk ervan terecht had kunnen komen.' },
      KW: { check: 'Elke waarde komt van een andere eenheid. Met heel weinig waarden per groep kunnen rangen nauwelijks iets aantonen.' },
      TWOWAY: { check: 'De residuen, zoals bij een gewone ANOVA. Heb je evenveel eenheden in elke combinatie? Zo niet, dan begint de volgorde van de factoren ertoe te doen (type I, II en III).' },
      LMM: { what: 'Het model weet welke metingen bij dezelfde eenheid horen. Je gebruikt ze allemaal, zonder te doen alsof ze onafhankelijk zijn.', check: 'Tel de eenheden, niet de metingen. Met minder dan ongeveer vijf eenheden per groep kan geen model je redden.', other: 'Met evenveel metingen per eenheid geeft een toets op één gemiddelde per eenheid je bijna hetzelfde antwoord, op een eenvoudigere manier.' },
      CHI: { check: 'Elke eenheid staat in maar één cel. Alle verwachte aantallen zijn ongeveer 5 of meer.' },
      FISHER: { check: 'Elke eenheid staat in maar één cel.' },
      GLMM: { what: 'Een model voor ja of nee dat weet welke antwoorden van dezelfde eenheid komen. De effecten zijn oddsratio’s.', other: 'Met één antwoord per eenheid volstaat gewone logistische regressie.' },
      NB: { what: 'Een model voor aantallen die meer variëren dan toeval alleen, zoals aantallen alarmen, defecten en incidenten meestal doen. De effecten zijn rate ratio’s.' },
      CMM: { what: 'Een Poissonmodel (of negatief-binomiaal model) dat weet welke aantallen van hetzelfde schip of dezelfde haven komen.', check: 'Tel de schepen of havens, niet de aantallen. Variëren de aantallen meer dan Poisson toelaat? Gebruik dan de negatief-binomiale versie.', other: 'Je kunt de aantallen ook per schip optellen en een gewoon model voor aantallen gebruiken.' },
      SURV: { what: 'De curven tonen welk deel nog wacht, en de toets vergelijkt ze. Eenheden waarmee nog niets is gebeurd, tellen ook mee, zolang je ze hebt gevolgd.', check: 'Waarom verlieten sommige eenheden de studie vroeg? Heeft dat met de uitkomst te maken (een onderdeel dat werd vervangen omdat het al lekte), dan zijn de curven misleidend.' },
      POWERLAW: { what: 'Op logaritmische schalen wordt een machtswet een rechte, en de helling is de exponent. Zo hangen de grootte van een schip en zijn motorvermogen samen.' },
      LOGIT: { what: 'De kans op een ja volgt een S-vormige curve. Het effect is een oddsratio, en je kunt berekenen bij welke x de helft van de antwoorden ja is.', other: 'Komen meerdere antwoorden van dezelfde eenheid, gebruik dan de versie met een willekeurig effect.' },
      PCA: { check: 'Schaal de variabelen als ze verschillende eenheden hebben. En kleur de grafiek ook volgens labo of reis, niet alleen volgens groep.' },
      POWER: { what: 'Je beslist welk verschil ertoe zou doen, schat de spreiding, en berekent hoeveel eenheden je nodig hebt om het te vinden, voor je begint.' },
      CLUSTER: { what: 'Het sorteert eenheden in groepen waarvan de leden op elkaar lijken. k-means past bij veel eenheden en compacte groepen; een boom toont hoe de groepen zich tot elkaar verhouden.', other: 'Ken je de groepen al, en wil je er nieuwe eenheden aan toewijzen? Dat is classificatie, met eigen methoden. En toets de groepen nooit op de variabelen die ze hebben gemaakt.' }
    }
  },
  data: {
    how: ['Eén rij per waarneming, één kolom per variabele, en de namen van de kolommen in de eerste rij.', 'Bewaar ze als CSV: kies in Excel Bestand, Opslaan als, CSV. Komma’s, puntkomma’s en tabs werken allemaal, en decimale komma’s ook.', 'Laat een cel leeg, of schrijf NA, als er een waarde ontbreekt.', 'Heb je hetzelfde schip, dezelfde motor of dezelfde persoon meer dan één keer gemeten? Voeg een kolom toe die zegt welke het was.'],
    example: { calls: 'Bezoeken van 72 schepen aan drie havens', engines: 'Uitlaattemperaturen van twaalf motoren', seals: 'Tachtig asafdichtingen' },
    each: 'één eenheid (boven: ja, onder: nee)',
    tick: 'Een streepje op een curve is een eenheid die je niet meer volgde voor er iets gebeurde.',
    norepeat: 'Er is één waarde per eenheid, dus niets is herhaald. Kies “Groepen vergelijken”.',
    manyid: '{n} eenheden: te veel om een voor een te tekenen. De getallen naast de grafiek kloppen.',
    honest: 'elke eenheid telt',
    k: {
      between: 'Elke eenheid hoort bij één groep. Het gemengde model vergelijkt de eenheden, niet de metingen.',
      within: 'Elke eenheid is in beide groepen gemeten. De lijn verbindt haar twee gemiddelden, en de toets gebruikt de verschillen.',
      mix: 'Sommige eenheden komen in beide groepen voor en andere in één. Een gemengd model in R kan dat aan (zie de code), deze pagina niet.'
    },
    fewid: 'Er zijn te weinig eenheden voor een vergelijking.'
  },
  ex: {
    '1.a': {
      t: 'Van vertragingen naar gemiddelden',
      q: 'De vertragingen van containerschepen aan een terminal hebben een standaardafwijking van {sd} min. Je noteert er {n}. Wat is de standaardfout van het gemiddelde?',
      ok: '{sd} / √{n} = {sd} / {root} = {se} min. Zoveel zou het gemiddelde van je lijst van steekproef tot steekproef variëren.',
      w: { sd: 'Dat is de spreiding van de vertragingen zelf. Een gemiddelde van {n} vertragingen varieert minder dan afzonderlijke vertragingen.' }
    },
    '1.b': {
      q: 'De standaardafwijking is {sd} min, en je wilt een standaardfout van {se} min. Hoeveel havenbezoeken heb je nodig?',
      hint: 'Met welke factor moet het gemiddelde vaster liggen dan één bezoek? De steekproefgrootte is het kwadraat van die factor.',
      ok: '{sd} / {se} = {k}, en {k}² = {n} havenbezoeken. Twee keer zo precies zou er vier keer zoveel vragen.',
      w: { root: '{k} is de factor die je aan precisie wint. Je hebt het kwadraat ervan aan havenbezoeken nodig.' }
    },
    '1.c': {
      s: { scale: 'De klok op de brug loopt 20 minuten voor, en je gebruikt ze voor elke aankomst.', small: 'Je hebt maar tijd om vier havenbezoeken per week te noteren.', net: 'Je lijst bevat alleen de schepen die op tijd de loods opriepen.', clumsy: 'Je leest de diepgangsmerken slordig af, soms te hoog, soms te laag.', reply: 'Je stuurt een vragenlijst naar een willekeurige steekproef van kapiteins, en vooral de tevreden kapiteins antwoorden.', blank: 'Je vergat het gewicht van het lege flesje van al je oliestalen af te trekken.' },
      ok: { scale: 'Elk gemiddelde ligt 20 minuten te laat: het centrum verschuift en de spreiding blijft gelijk. Meer aankomsten veranderen daar niets aan.', small: 'Een gemiddelde van vier bezoeken varieert sterk, maar gemiddeld klopt het. Meer bezoeken zouden hier helpen.', net: 'De goed georganiseerde schepen zijn oververtegenwoordigd, dus elke gemiddelde vertraging is te laag.' }
    },
    '2.a': {
      t: 'Eén panne tussen de sluizen',
      q: 'Je hebt {n} sluispassages geklokt. Tijdens één ervan viel de deur stil. Wat is de mediaan?',
      ok: 'Op volgorde staat {med} min in het midden. De panne van {out} min trekt het gemiddelde op tot {mean} min, en de mediaan merkt er niets van.',
      w: { mean: 'Dat is het gemiddelde. De panne van {out} min heeft het omhooggetrokken.' }
    },
    '2.b': {
      q: 'Wat is de standaardafwijking van deze vier loodsreizen?',
      ok: 'Het gemiddelde is {m} min en de gekwadrateerde afwijkingen tellen op tot {ss}. Gedeeld door n − 1 = 3 geeft dat een variantie van {v} min², en de wortel daarvan is {sd} min.',
      w: { n: 'Je hebt door 4 gedeeld. Het gemiddelde komt van dezelfde vier loodsreizen, dus deel door n − 1 = 3.', var: 'Dat is de variantie, in min². Neem de vierkantswortel om terug op minuten uit te komen.' }
    },
    '2.c': {
      s: { trees: 'Je hebt de lengte gemeten van schepen die allemaal volgens dezelfde plannen zijn gebouwd.', seeds: 'Je hebt de tekortkomingen per inspectie geteld. De meeste schepen hebben er een paar, sommige heel veel.', wound: 'Je hebt genoteerd hoeveel dagen het duurde tot een herstelling klaar was. Voor enkele schepen duurde het maanden.', leaves: 'Je hebt 200 middagposities vergeleken met het plan, en het histogram van de verschillen is een nette klok.', genes: 'Je hebt de alarmen van 500 kanalen geteld. Een handvol ervan is duizend keer drukker dan de rest.', scale: 'Je hebt dezelfde tank 40 keer gemeten om te weten hoe precies je niveaumeter is.' },
      ok: { trees: 'Schepen van dezelfde plannen variëren symmetrisch rond een gemiddelde.', seeds: 'Aantallen met een lange staart: de mediaan zegt wat een typische inspectie vindt.', genes: 'Die paar kanalen zouden het gemiddelde in hun eentje bepalen. Een logaritme zou ook een goed idee zijn.' }
    },
    '3.b': {
      o: { ill: 'Hoe moeilijk het manoeuvre was' },
      w: { ill: 'Over welk manoeuvre zou het gaan?' },
      s: { shoes: 'Bemanningsleden met meer grijs haar kennen meer havens.', drug: 'Schepen die een extra sleepboot vroegen, raakten vaker beschadigd dan de andere.' },
      ok: { shoes: 'Oudere bemanningsleden hebben meer grijs haar, en ze varen al langer.', drug: 'Kapiteins vragen een extra sleepboot als het hard waait en de ligplaats krap is. Om de sleepboten te beoordelen, zou je even moeilijke manoeuvres moeten vergelijken.' }
    },
    '3.c': {
      s: { coral: 'Schepen die meer oefeningen houden, hebben minder ongevallen.', coralx: 'meer oefenen', coraly: 'het lagere aantal ongevallen', nitrogen: 'Motoren waarvan de olie vaker wordt ververst, vallen minder vaak uit.', nitrogenx: 'de olie vaker verversen', nitrogeny: 'het lagere aantal pannes', sleep: 'Officieren die langer slapen, reageren sneller.', sleepx: 'langer slapen', sleepy: 'de snellere reactie' }
    },
    '4.a': {
      q: 'Je hebt {n} loodsreizen geklokt: een gemiddelde van {m} min en een standaardafwijking van {sd} min. Wat is de bovengrens van het 95%-betrouwbaarheidsinterval? (Gebruik 2 als factor.)',
      ok: 'De standaardfout is {sd} / √{n} = {se} min. Het interval loopt van {low} tot {up} min.',
      w: { sd: 'Je hebt de standaardafwijking gebruikt. Die beschrijft afzonderlijke loodsreizen; voor het gemiddelde heb je de standaardfout nodig.' }
    },
    '4.b': {
      q: 'Met een nieuwe coating verbruiken schepen minder brandstof: het 95%-betrouwbaarheidsinterval voor de besparing loopt van {lo} tot {hi} t per dag. Welke zin klopt?',
      o: { method: 'Deze methode vangt de echte besparing in 95% van alle studies', prob: 'Er is 95% kans dat de echte besparing tussen {lo} en {hi} t per dag ligt', plants: '95% van de schepen bespaart tussen {lo} en {hi} t per dag', repeat: 'In 95% van de nieuwe studies zal de besparing tussen {lo} en {hi} t per dag liggen' },
      ok: 'De echte besparing ligt vast en springt niet heen en weer. Wat van studie tot studie verandert, is het interval, en 95% van die intervallen bevat de waarheid.',
      w: { prob: 'Verleidelijk, en bijna iedereen zegt het. Maar de echte besparing is een vast getal: ze ligt in dit interval of niet.', plants: 'Het interval gaat over de gemiddelde besparing, niet over afzonderlijke schepen. Die variëren veel meer.' }
    },
    '4.c': {
      q: 'Een besparing van {m} t per dag of meer zou de nieuwe coating terugverdienen. Het 95%-interval loopt van {a} tot {b} t per dag. Wat concludeer je?',
      hint: 'Vergelijk het interval met twee waarden: met nul, en met {m} t per dag.',
      x: 'Besparing (t per dag)',
      rel: 'loont',
      o: { big: 'Er is een besparing, en ze is groot genoeg om ertoe te doen', small: 'Er is een besparing, maar ze is te klein om ertoe te doen', none: 'Als er een besparing is, is ze te klein om ertoe te doen' },
      ok: { big: 'Het hele interval ligt boven {m} t per dag. Zelfs de laagste waarde zou ertoe doen.', small: 'Het interval sluit nul uit, dus de besparing is significant. Maar het blijft onder {m} t per dag: echt en onbelangrijk.', open: 'Nul is nog mogelijk, en een relevante besparing ook. “Niet significant” is niet hetzelfde als “geen effect”.', none: 'Nul is mogelijk, en alles boven {m} t per dag is uitgesloten. Zo toon je aan dat iets er niet toe doet.' },
      w: { big: 'Ligt het hele interval boven {m} t per dag?', small: 'Voor deze conclusie moet nul buiten het interval liggen en {m} t per dag erboven.', open: 'Het interval sluit wel degelijk een van de twee uit: nul, of een relevante besparing.', none: 'Voor deze conclusie moet nul in het interval liggen en {m} t per dag erbuiten.' }
    },
    '4.d': {
      q: 'Om een besparing van {d} t per dag te vinden (SD {sd} t, power 80%), heb je {n} schepen per groep nodig. Hoeveel ongeveer heb je er nodig voor een besparing van {h} t per dag?',
      ok: 'Ongeveer vier keer zoveel: {n4} per groep. Half zoveel effect vraagt vier keer zoveel schepen, en daarom zijn kleine effecten zo duur.',
      w: { half: 'Een kleiner effect is moeilijker te vinden, dus je hebt meer schepen nodig.' }
    },
    '5.a': {
      hint: 'Een vergelijking, een verband, of aantallen in categorieën? Hoeveel groepen? En komen de waarden van dezelfde eenheden?',
      s: { wings: 'Je vergelijkt de afmeertijd van 20 schepen met boegschroef en 20 zonder. De waarden zien er normaal verdeeld uit.', patients: 'Je meet de uitlaattemperatuur van tien motoren, voor en na een revisie. De veranderingen zien er normaal verdeeld uit.', temps: 'Je test 60 melders van elk van drie merken, en telt hoeveel er op tijd reageren.', soil: 'Je wilt weten hoeveel het dagverbruik stijgt per extra decimeter diepgang.', mites: 'Je telt de tekortkomingen van 14 schepen van de ene vloot en 14 van een andere. Enkele schepen hebben een heel lange lijst.', diets: 'Je laat vier groepen van 15 motoren draaien op vier verschillende smeeroliën en vergelijkt hun slijtage. De waarden zien er normaal verdeeld uit.', larvae: 'Je vergelijkt de hersteltijd op drie werven, tien schepen per werf. Op elke werf bleven er enkele schepen eindeloos liggen.', sides: 'Je geeft 16 schepen een nieuwe coating aan bakboord en de oude aan stuurboord. De verschillen in aangroei zien er normaal verdeeld uit.', moss: 'Je noteert voor 120 havenbezoeken of het schip vertraging had, en of het overdag of ’s nachts aankwam.', width: 'Je vergelijkt de lagertemperatuur van 25 pompen van de ene fabrikant met 25 van een andere. De waarden zien er normaal verdeeld uit.' },
      ok: { patients: 'Twee keer dezelfde tien motoren: de gepaarde t-toets, op de veranderingen.', temps: 'Je telt melders in categorieën (op tijd of niet, drie merken): de chi-kwadraattoets.', diets: 'Vier groepen met een normaal verdeelde meting: ANOVA, en Tukey om te weten welke oliën verschillen.', sides: 'Beide kanten horen bij hetzelfde schip, dus ze vormen een paar: de gepaarde t-toets.', moss: 'Twee categorieën, geteld per havenbezoek: de chi-kwadraattoets.' },
      w: { PT: 'Die toets heeft paren nodig: hetzelfde schip of dezelfde motor, twee keer gemeten.' }
    },
    '5.b': {
      q: '{s}: {c} in totaal, met elk {f} metingen. Het rapport geeft n = {t}. Hoeveel onafhankelijke eenheden zijn er?',
      s: { coral: 'Een studie van een nieuwe coating volgde schepen', leaves: 'Een studie van slijtage bekeek hoofdmotoren', cells: 'Een studie van vermoeidheid volgde wachtofficieren' },
      ok: 'n = {c}. Metingen aan dezelfde eenheid lijken op elkaar. Ze maken haar waarde preciezer, maar voegen geen eenheden toe.',
      w: { all: 'Dat zegt het rapport. Maar metingen aan dezelfde eenheid zijn niet onafhankelijk.', per: 'Dat is het aantal metingen aan elke eenheid.' }
    },
    '5.c': { q: 'Iemand telt {f} bijna identieke metingen per motor als {f} motoren. Met welke factor is de standaardfout dan te klein?' },
    '5.d': {
      q: 'Je vond {a} vertraagde schepen onder de schepen die ’s nachts aankwamen. Hoeveel zou je er daar verwachten als vertraging en aankomsttijd niets met elkaar te maken hadden?',
      c0: 'vertraagd',
      c1: 'op tijd',
      r0: 'nacht',
      r1: 'dag'
    },
    '6.a': {
      q: 'Voor een klein containerschip: behandelde containers = {a} + {b} × uren in de haven. Hoeveel containers verwacht je bij een bezoek van {x} uur?',
      hint: 'Vul de uren in, en vergeet het intercept niet.',
      ok: '{a} + {b} × {x} = {y} containers, gemiddeld voor bezoeken van die duur. (De eerste uren gaan naar afmeren, luiken en papieren.)'
    },
    '6.b': {
      q: 'Voor een klein containerschip: behandelde containers = {a} + {b} × uren in de haven. Hoeveel containers meer verwacht je bij een bezoek van {z} uur dan bij een van {x} uur?',
      hint: 'De helling is het verschil per uur. Het intercept valt weg.',
      ok: '{d} uur × {b} containers per uur = {y} containers meer.',
      w: { one: 'Dat is het verschil voor één uur.', whole: 'Dat is het aantal voor het langere bezoek zelf, niet het verschil.' }
    },
    '6.d': {
      t: 'Terug van de spanning',
      q: 'De ijklijn van een niveausensor in een draintank is: spanning = {b0} + {b1} × niveau. De sensor geeft nu {A} V. Wat is het niveau?',
      ok: '({A} − {b0}) / {b1} = {c} m. Dat geldt alleen binnen het bereik waarin je hebt geijkt.',
      w: { blank: 'Je vergat de spanning van de lege tank af te trekken, het intercept van {b0}.', forward: 'Je hebt de spanning als niveau ingevuld. Draai de vergelijking om.' }
    },
    '7.a': {
      q: 'Je toetst {m} sensorkanalen op het niveau van 5%. In werkelijkheid is er met geen enkel iets mis. Hoeveel significante resultaten verwacht je?',
      ok: '5% van {m} is {e}. Ze zijn allemaal vals, en ze zien er allemaal uit als een defect.'
    },
    '7.e': {
      s: { three: 'Een rapport toont drie significante variabelen. De bijlage vermeldt dat er vijftien zijn gemeten.', story: 'Bij het doorbladeren van de gegevens merk je dat alleen de nachtwachten verbeteren. In het rapport schrijf je: “We verwachtten dat de nachtwachten zouden verbeteren.”', none: '“De nieuwe olie heeft geen effect op de slijtage (p = 0,40, zes motoren per groep).”', stop: 'Je toetst na 10, 15 en 20 schepen, en je stopt zodra p onder 0,05 zakt.', group: 'De hele studie leverde niets op, maar voor tankers ouder dan vijftien jaar wel. De inleiding gaat nu over tankers ouder dan vijftien jaar.', six: '“Beide pomptypes zijn identiek, want het verschil was niet significant (n = 8).”' },
      ok: { story: 'De gegevens gaven je het idee, dus ze kunnen het niet ook toetsen. Noem het verkennend, en toets het op nieuwe wachten.', none: 'Zes motoren per groep kunnen een groot effect missen. Geef het interval: het toont wat nog mogelijk is.', stop: 'Elke blik is een nieuwe kans op vals alarm. Leg het aantal schepen vooraf vast.' }
    },
    '8.a': {
      o: { design: 'Beslissen over de opzet en het aantal eenheden' },
      s: { idea: 'Je hebt het gevoel dat deze nieuwe coating “iets doet”.', hyp: 'Je verwacht dat het gemiddelde verbruik verschilt tussen schepen met de nieuwe coating en schepen met de oude.', data: 'Het laatste schip heeft gerapporteerd, en de tabel is volledig.', result: 'Je weet hoe groot het verschil is, hoe onzeker het is, en of het ertoe doet voor de reder.' },
      ok: { idea: 'Welke variabele, op welke schepen, vergeleken met wat? Zonder dat kun je niets opzetten.', hyp: 'Hoeveel schepen, hoe wijs je de coatings toe, wat is de onafhankelijke eenheid? Dit is het laatste moment waarop je dat nog kunt veranderen.' }
    },
    '8.b': {
      q: 'Schepen met de oude schroef varen gemiddeld {c} zeemijl per ton brandstof, schepen met de nieuwe {t}. Hoeveel procent verder varen de schepen met de nieuwe schroef?',
      hint: 'Deel het verschil door het gemiddelde van de oude schroef.',
      ok: 'Het verschil is {d} zeemijl, en {d} / {c} = {q}%. Daar kan een reder meer mee dan met een p-waarde.',
      w: { diff: 'Dat is het verschil in zeemijl. Vergelijk het met de oude schroef.', other: 'Je hebt door de nieuwe schroef gedeeld. De oude is de referentie.', ratio: 'Dat is de nieuwe afstand als percentage van de oude. Hoeveel komt erbij?' }
    },
    '8.c': {
      q: 'Met {n} schepen per groep vind je een besparing van {m} t per dag (95%-interval {lo} tot {hi}, p = {p}). Wat schrijf je?',
      o: { open: 'We konden geen besparing aantonen; alles tussen {lo} en {hi} t per dag is nog mogelijk', none: 'De coating heeft geen effect' }
    },
    '9.a': {
      t: 'De helft ervan',
      q: 'Voor de brandstoffilters van een motor: log-odds dat een filter nog schoon genoeg is = {b0} − {b1} × weken in gebruik. Na hoeveel weken is de helft ervan nog schoon genoeg? (Verzonnen getallen.)',
      unit: 'weken',
      hint: 'Bij een kans van een half zijn de odds 1 en de log-odds 0. Voor hoeveel weken geeft de vergelijking nul?',
      ok: '{b0} − {b1} × weken = 0, dus de tijd is {b0} / {b1} = {x} weken.',
      w: { sign: 'Juiste grootte, verkeerd teken: een tijd kan niet negatief zijn.', int: 'Dat is het intercept: de log-odds van een gloednieuwe filter.' }
    },
    '9.b': {
      q: 'Voor de brandstoffilters van een motor: log-odds dat een filter nog schoon genoeg is = {b0} − {b1} × weken in gebruik. Hoe groot is die kans na {d} weken? (Tussen 0 en 1. Verzonnen getallen.)'
    },
    '9.c': {
      q: 'In een Poissonregressie is de coëfficiënt voor mist {b}. Met hoeveel procent stijgt het aantal bijna-ongevallen?',
      ok: 'exp({b}) = {r}: {r} keer zoveel bijna-ongevallen, dus {q}% meer.'
    },
    '9.d': {
      s: { eggs: 'Je noteert hoeveel motoren van reddingsboten in elke vloot bij de eerste poging starten.', plate: 'Je telt de valse alarmen per wacht op één schip. De variantie is gelijk aan het gemiddelde.', site: 'Je noteert of er op elk van 80 ligplaatsen een invasieve mossel voorkomt.', reads: 'Je telt de alarmen per dag op verschillende schepen. De variantie is tien keer het gemiddelde.', mass: 'Je meet het brandstofverbruik bij verschillende snelheden, en de residuen zien er normaal verdeeld uit.', lice: 'Je telt de tekortkomingen per inspectie. De meeste schepen hebben er geen, enkele hebben er vijftig.', decay: 'Je telt de schepen die per uur een boei passeren, onafhankelijk van elkaar, in verschillende maanden.', enzyme: 'Je meet de cilinderdruk bij verschillende belastingen, met overal gelijke spreiding.' },
      ok: { eggs: 'Zoveel op zoveel: binomiaal, met gestart en niet gestart.', lice: 'Tekortkomingen komen samen op enkele verwaarloosde schepen. Zulke aantallen vragen de negatief-binomiale verdeling.', decay: 'De schepen komen onafhankelijk van elkaar: Poisson.' }
    },
    '10.a': {
      q: 'Je vergelijkt twee smeeroliën, met elk {b} motoren. In elk oliestaal meet je {k} grootheden, en je meet elk staal {t} keer. Dat geeft {tot} waarden. Voor één grootheid: hoe groot is n per olie?',
      ok: 'n = {b} motoren. Neem eerst het gemiddelde van de {t} herhaalde metingen. De andere grootheden zijn andere vragen, geen extra motoren.',
      w: { tech: 'Je hebt de herhaalde metingen geteld. Die tonen hoe precies het labo is, niet hoeveel motoren verschillen.', both: 'Dat is het totale aantal motoren. Hoeveel zijn het er per olie?', half: 'Dat zijn alle waarden van één olie, voor alle grootheden en met alle herhaalde metingen.' }
    },
    '10.b': {
      t: 'Drie reeksen voor het labo',
      q: 'Je hebt {t} oliestalen van schepen met het nieuwe additief en {t} zonder, en het labo analyseert er {n} per reeks. Welke indeling is de beste?',
      hint: 'Als één reeks hogere waarden geeft dan een andere, kun je de oliën dan nog vergelijken?',
      run: 'Reeks {i}: {a} met, {b} zonder.',
      ok: 'Elke reeks bevat er van beide evenveel. Wijkt een reeks af, dan wijken beide soorten stalen samen af, en blijft de vergelijking eerlijk.',
      w: { split: 'Geeft de eerste reeks hogere waarden, dan zie je dat aan voor een effect van het additief.', slope: 'Beter dan aparte reeksen, maar ze verschillen nog in hun aandeel stalen met het additief. Dat kan zonder.', first: 'De eerste reeks bevat alleen stalen met het additief. Daarvoor kun je de reeks niet van het additief onderscheiden.' }
    },
    '10.c': {
      q: 'Hoeveel groter is het effect van het nieuwe scherm op officieren die nieuw aan boord zijn dan op ervaren officieren?',
      hint: 'Bereken eerst het effect van het scherm in elke rij, en dan het verschil tussen de twee effecten.',
      c0: 'oud scherm',
      c1: 'nieuw scherm',
      r0: 'ervaren',
      r1: 'nieuw aan boord',
      cap: 'Gemiddeld aantal gevonden fouten in een oefening',
      ok: 'Bij ervaren officieren levert het scherm {d1} op, bij nieuwe {d2}. De interactie is {d2} − {d1} = {i}: de lijnen in een grafiek zouden niet evenwijdig lopen.',
      w: { main: 'Dat is het gemiddelde effect van het scherm. Het verbergt dat de twee groepen officieren anders reageren.', second: 'Dat is het effect op de nieuwe officieren zelf. Vergelijk het met het effect op de ervaren officieren.', first: 'Dat is het effect op de ervaren officieren.', sign: 'Juiste grootte, maar draai de aftrekking om: nieuw aan boord min ervaren.' }
    },
    '10.d': {
      hint: 'Gekende verschillen, onbekende verschillen, te weinig eenheden, of een waarnemer die te veel weet?',
      o: { repl: 'Meer onafhankelijke eenheden' },
      s: { days: 'Het labo kan maar acht stalen per dag analyseren, en je weet dat dagen verschillen.', litter: 'Je schepen behoren tot vijf reeksen, en zusterschepen lijken op elkaar.', order: 'De eerste tien schepen die in dok komen, zouden de oude coating krijgen. Dat zouden best de oudste kunnen zijn.', bench: 'Je testplaten hangen langs een kade, en je vermoedt dat niet elke plek dezelfde stroming krijgt, maar je weet niet waar.', mouse: 'Je vergeleek één schip met de nieuwe coating en één met de oude, met elk honderd noon reports.', plate: 'Je nam 24 stalen uit dezelfde olietank.', judge: 'Je scoort op het oog hoe erg de testplaten zijn aangegroeid, en je hoopt dat de nieuwe verf werkt.', score: 'De instructeur die de brandoefening scoort, gaf ook de nieuwe training.' },
      ok: { litter: 'Geef elke coating aan schepen van elke reeks. De reeks is dan een blok.', order: 'Laat sample() beslissen, niet de volgorde waarin ze in dok komen.', bench: 'Je kunt niet blokken op iets wat je niet kent. Het lot verdeelt het over de verven.', mouse: 'Honderd rapporten van één schip blijven één schip.', plate: 'De tank is de eenheid. Bemonster meer tanks.', judge: 'Zonder het te willen zie je wat je hoopt. Codeer de platen, en laat de code pas achteraf verbreken.', score: 'Laat iemand anders scoren, of zeg niet welke bemanningen de training kregen.' },
      w: { repl: 'Meer eenheden zouden deze fout niet wegnemen.' }
    },
    '11.b': {
      q: 'Elk punt is een oliestaal. Wat scheidt ze langs de horizontale as?',
      key: 'Blauw: oud additief. Oranje: nieuw additief. Cirkels: labo 1. Vierkanten: labo 2.',
      o: { group: 'Het additief', batch: 'Het labo' },
      ok: { batch: 'Cirkels en vierkanten liggen apart, en de kleuren zijn gemengd. Het grootste verschil in je gegevens komt van het labo, niet van het additief.' }
    },
    '12.a': {
      q: 'Deze tabel bevat {r} cilindervoeringen, met één kolom per inspectie ({t} inspecties). Hoeveel rijen heeft ze als ze tidy is, met één rij per waarneming?',
      plant: 'voering',
      week: 'inspectie {i}',
      hint: 'Eén waarneming is één voering bij één inspectie.',
      ok: '{r} voeringen × {t} inspecties = {n} rijen, met de kolommen voering, inspectie en slijtage. In R: pivot_longer().',
      w: { rows: 'Dat is het aantal voeringen, zoals nu. Elke voering is meer dan één keer gemeten.', cols: 'Dat is het aantal inspecties.', cells: 'Je hebt de kolom met de namen van de voeringen meegeteld.' }
    },
    '12.c': {
      hint: 'Metingen van de zee, dieren die zijn gezien, weerberichten, of al de rest?',
      o: { geo: 'EMODnet (metingen van de zee en de zeebodem)', gbif: 'OBIS (dieren en planten die op zee zijn gezien)', pdb: 'De nationale weerdienst (weerberichten van schepen)' },
      s: { rna: 'Je hebt peilingen van de zeebodem in de aanloop naar een haven.', birds: 'Je hebt tien jaar aan walvissen die vanaf de brug zijn gezien, met plaats en datum.', code: 'Je hebt de R-scripts en de figuren van je rapport.', herb: 'Je digitaliseerde 4000 waarnemingen van zeevogels uit oude logboeken.', chip: 'Je mat het zoutgehalte en de temperatuur van het water langs een vaste route.', table: 'Je hebt een tabel met motorslijtage waarvoor geen gespecialiseerd archief bestaat.', fold: 'Je noteerde om de zes uur wind, luchtdruk en golven, als vrijwillig waarnemend schip.', crystal: 'Je hebt de luchtdruk en de wind uit jaren aan deklogboeken.' },
      ok: { rna: 'EMODnet brengt peilingen uit veel landen samen, zodat anderen ze kunnen gebruiken voor een kaart van de zeebodem.', birds: 'In OBIS kunnen anderen je waarnemingen vinden op soort en op plaats.', herb: 'Waarnemingen van soorten op zee horen thuis in OBIS.', chip: 'Metingen van zeewater zijn wat EMODnet verzamelt.', fold: 'Weerdiensten verzamelen deze berichten van schepen over de hele wereld, en weersverwachtingen en klimaatstudies hangen ervan af.', crystal: 'Oude logboeken zijn kostbaar voor klimaatonderzoek. Bied ze aan de weerdienst aan.' },
      w: { geo: 'Dat is voor metingen van de zee en de zeebodem.', gbif: 'Dat is voor waar en wanneer een soort is gezien.', pdb: 'Dat is voor weerberichten.' }
    },
    '13.a': {
      q: 'Hoe groot is het effect van de trim {at}?',
      hint: 'Blijf in één rij: stuurlastig min gelijklastig.',
      poor: 'gelijklastig',
      rich: 'stuurlastig',
      low: 'traag',
      high: 'snel',
      cap: 'Gemiddeld brandstofverbruik (t per dag)',
      s: { low: 'bij lage snelheid', high: 'bij hoge snelheid' },
      ok: '{x} − {y} = {e} t per dag. Dat is een enkelvoudig effect: het effect van de ene factor op één niveau van de andere.',
      w: { main: 'Dat is het gemiddelde over beide snelheden, het hoofdeffect.', other: 'Dat is het effect bij de andere snelheid.' }
    },
    '13.b': {
      y: 'Brandstof (t per dag)',
      n0: 'gelijklastig',
      n1: 'stuurlastig',
      low: 'traag',
      high: 'snel',
      o: { a: 'Alleen de snelheid doet ertoe', b: 'Alleen de trim doet ertoe', inter: 'Het effect van de trim hangt af van de snelheid' },
      ok: { a: 'De lijnen zijn vlak (de trim doet niets) en liggen uit elkaar (de snelheid doet iets).', b: 'De lijnen hellen (de trim doet iets) en liggen bijna op elkaar (de snelheid doet niets).', inter: 'De lijnen lopen niet evenwijdig. Het effect van de trim is anders bij hoge snelheid, dus rapporteer niet één enkel effect.' }
    },
    '13.c': {
      s: { balanced: 'Je hebt tien reizen in elk van de vier combinaties.', lost: 'Enkele reizen zijn geschrapt, dus de aantallen zijn ongelijk. Er is geen teken van een interactie.', inter: 'Je aantallen zijn ongelijk, de interactie is sterk, en de klant vraagt toch om een toets van de hoofdeffecten.' }
    },
    '14.a': {
      q: 'Alle schepen samen hebben een gemiddeld verbruik van {M} kg per zeemijl. Dit schip heeft een gemiddelde van {m}, uit maar enkele noon reports. Volgens het model verdienen zijn eigen rapporten een gewicht van {w}. Wat schat het gemengde model voor dit schip?',
      hint: 'Vertrek van het algemene gemiddelde, en ga {wp} van de weg naar het eigen gemiddelde van het schip.',
      ok: '{M} + {w} × ({d}) = {e}. Hoe minder rapporten een schip heeft, hoe meer het van de andere leent.',
      w: { all: 'Dat is het algemene gemiddelde. De eigen rapporten tellen wel degelijk mee.', turned: 'Je hebt de gewichten verwisseld: {w} hoort bij het schip zelf.' }
    },
    '14.b': {
      q: 'Drie schepen liggen even ver van het algemene gemiddelde. Welk trekt het gemengde model het sterkst naar het midden?',
      fish: 'Schip {f}',
      id: 'Schip',
      n: 'Noon reports',
      ok: { why: 'Schip {few}, met maar 2 rapporten. Het gemiddelde kan er toevallig ver naast zitten, dus het model steunt meer op de andere schepen.' },
      w: { k0: 'Dit schip heeft meer rapporten, dus zijn gemiddelde is betrouwbaarder.', k1: 'Dit schip heeft meer rapporten, dus zijn gemiddelde is betrouwbaarder.', k2: 'Dit schip heeft meer rapporten, dus zijn gemiddelde is betrouwbaarder.', eq: 'Ze liggen even ver weg, maar ze hebben niet evenveel rapporten.' }
    },
    '14.c': {
      hint: 'Zijn er meerdere metingen per eenheid? Kreeg elke eenheid beide behandelingen? Is de respons ja of nee?',
      s: { half: 'Je hebt tien noon reports van elk van 12 schepen. Zes schepen hebben de nieuwe coating, zes niet.', both: 'Je mat 15 schepen op veel reizen, zowel met als zonder weerroutering. Je verwacht dat ze er niet allemaal evenveel aan hebben.', alive: 'Je test 20 cadetten elk vijf keer: vinden ze de uitgang van de oefenruimte vol rook of niet? De helft kreeg extra training.', once: 'Je mat de slijtage van 40 motoren, elk één keer. De helft draait op een andere olie.', leaves: 'Je scoorde tien plekken op elk van 16 rompen. Acht rompen waren gereinigd.', diet: 'Twaalf motoren draaiden om beurten op beide brandstoffen, met meerdere metingen per brandstof. Sommige lijken er veel meer aan te hebben dan andere.', trap: 'Je testte 30 rookmelders op zeven dagen: reageren ze of niet? De helft van de melders heeft een nieuwe behuizing.' },
      ok: { half: 'Meerdere rapporten per schip, en elk schip heeft maar één coating: een eigen basisniveau per schip (random intercept).', both: 'Elk schip kreeg beide, dus je kunt een eigen reactie per schip schatten (random helling).', alive: 'Ja of nee, herhaald per cadet: logistisch, met een random intercept.', once: 'Eén waarde per motor: niets is herhaald, dus gewone regressie volstaat.', leaves: 'De romp werd gereinigd, niet de plek: een basisniveau per romp.', diet: 'Elke motor kreeg beide brandstoffen, en de reacties verschillen: een random helling.', trap: 'Ja of nee, herhaald per melder: logistisch, met een random intercept.' },
      w: { int: 'Dit model geeft elke eenheid haar eigen basisniveau, voor een gemeten respons, en dezelfde reactie voor allemaal.', slope: 'Dit model heeft eenheden nodig die beide behandelingen kregen, meerdere keren.' }
    },
    '15.a': {
      q: 'Dit zijn de maanden waarna {n} asafdichtingen het begaven. Een plus betekent dat je die dichting in die maand niet meer volgde, voor ze het had begeven. Welk deel werkt volgens Kaplan en Meier nog vlak na maand {day}?',
      hint: 'Voor elke maand met een defect: (dichtingen die nog werken − 1) / dichtingen die nog werken. Vermenigvuldig die fracties. Een dichting met een plus telt daarna niet meer mee.',
      ok: '{f} = {s}%. De dichtingen met een plus maken geen trede, maar ze verlagen wel het aantal dat nog werkt.',
      w: { event: 'Je hebt de dichtingen met een plus behandeld alsof ze het hadden begeven.', drop: 'Je hebt de dichtingen met een plus helemaal weggelaten. Tot die maand vertelden ze je wel iets: nog niet.', turned: 'Dat is het deel dat het heeft begeven.' }
    },
    '15.b': {
      q: 'Wat is de mediane levensduur van de dichtingen in deze proef?',
      unit: 'maanden',
      x: 'Maand',
      y: 'Werkt nog',
      ok: 'De curve zakt onder 50% in maand {m}: tegen dan had de helft van de dichtingen het begeven.',
      w: { half: 'Dat is de helft van de tijd dat je hebt gevolgd. Kijk naar de helft van de dichtingen: 50% op de verticale as.' }
    },
    '15.c': {
      q: 'Voor nieuwe dichtingen tegenover het oude type geeft een Coxregressie op defecten een hazardratio van {h} (95%-interval {a} tot {b}). Wat betekent dat?',
      o: { faster: 'Op elk moment heeft een nieuwe dichting die nog werkt, meer kans om het te begeven', slower: 'Op elk moment heeft een nieuwe dichting die nog werkt, minder kans om het te begeven', days: 'Nieuwe dichtingen gaan {h} keer zoveel maanden mee' },
      ok: { faster: 'Boven 1, en het hele interval ook: de nieuwe dichtingen begeven het {h} keer zo vaak.', slower: 'Onder 1, en het hele interval ook: de nieuwe dichtingen begeven het {h} keer zo vaak, dus ze gaan langer mee.', open: 'Het interval bevat 1, dus de nieuwe dichtingen kunnen beter of slechter zijn.' },
      w: { days: 'De ratio vergelijkt snelheden, geen tijden. Een hogere snelheid betekent een korter leven.' }
    },
    '15.d': {
      hint: 'Heeft de reden waarom ze vertrekken iets te maken met hun kans om het te begeven?',
      w: { fine: 'Hadden de vertrekkers dezelfde vooruitzichten als de blijvers?', guilty: 'De reden heeft niets te maken met hoe het met ze ging. De blijvers kunnen voor ze spreken.' },
      s: { end: 'De studie eindigde na 60 weken, en 14 pompen draaiden nog.', sick: 'Je nam de pompen die al erg lekten, uit de studie.', power: 'Eén schip van de vloot, door loting aangewezen, kreeg halverwege een ander merk.', moved: 'De schepen waarvan de pompen goed draaiden, stuurden hun rapporten niet meer in.', drawn: 'Elke maand trok je door loting twee pompen voor een andere studie.', side: 'Pompen die zwaar trilden, werden uit voorzorg vervangen, en je verloor ze uit het oog.' },
      ok: { end: 'Ze draaiden allemaal nog op het einde, in welke toestand ook. Daar is de methode voor gemaakt.', sick: 'Je hebt verwijderd wat het bijna begaf. De curve wordt veel te optimistisch.', power: 'Het lot kijkt niet naar de toestand van de pompen.', drawn: 'Het lot kijkt niet naar de toestand van de pompen.', side: 'De vertrekkers waren waarschijnlijk slechter af, en je weet niet wanneer ze het zouden hebben begeven.' }
    },
    '16.c': {
      s: { index: 'Je berekende een veiligheidsindex uit 60 havenbezoeken, en je wilt weten hoe precies hij is.', half: 'Je systeem registreerde geen enkele vertraging onder een uur, en je wilt de echte mediaan kennen.' },
      ok: { index: 'Er is geen formule, maar er zijn genoeg havenbezoeken: trek nieuwe reeksen van 60 bezoeken, en bereken de index telkens opnieuw.', half: 'Hersteekproeven herhaalt wat in je steekproef zit, de vertekening inbegrepen. Je hebt een andere registratie nodig.' }
    },
    '17.a': {
      s: { blood: 'Je zoekt motoren met vergelijkbare temperaturen, drukken en trillingen.', genes: 'Je zoekt alarmen die tijdens een reis samen stijgen en dalen.', lakes: 'Je zoekt havens met hetzelfde seizoenspatroon in het verkeer, al zijn sommige veel groter dan andere.', soil: 'Je zoekt oliestalen met ongeveer evenveel ijzer, koper en water.', leaf: 'Je zoekt schepen met ongeveer dezelfde lengte, breedte en diepgang.', day: 'Je zoekt schepen die hun boegschroeven op dezelfde uren gebruiken, veel of weinig.' },
      ok: { blood: 'Een hoge temperatuur is niet hetzelfde als een lage. Het niveau telt (na schalen, want de eenheden verschillen).', genes: 'Ze mogen vaak of zelden voorkomen: wat telt, is dat ze samen stijgen en dalen.', lakes: 'De grote en de kleine haven hebben hetzelfde ritme, en daar vraag je naar.', leaf: 'Grootte is een niveau. Twee schepen met dezelfde verhoudingen kunnen sterk in grootte verschillen.', day: 'De uren maken het patroon. Hoeveel ze ze gebruiken, doet hier niet ter zake.' }
    },
    '17.b': {
      q: 'In een spelletje k-means behoren vier oliestalen tot dezelfde groep, met deze hoeveelheden ijzer: {a} mg/kg. Een vijfde, {out} mg/kg, hoort bij een andere groep. Naar welke waarde schuift het centrum van de eerste groep?',
      ok: 'Het gemiddelde van zijn eigen vier leden: {sum} / 4 = {m} mg/kg.'
    },
    '17.c': { q: 'Welk oliestaal lijkt het meest op staal {x}?', iso: 'Staal {n}' },
    '17.d': {
      s: { select: 'Je kiest de 100 kanalen die het meest verschillen tussen motoren die het begaven en motoren die dat niet deden, clustert de motoren op die kanalen, en de twee groepen vallen uiteen.', same: 'Je clustert schepen op 50 variabelen, en vergelijkt de groepen dan voor diezelfde 50 variabelen met gecorrigeerde t-toetsen.', stain: 'Je clustert olielozingen op hun chemische vingerafdruk, en daarna blijken de logboeken één schip in de buurt van alle lozingen van één groep te plaatsen.', fresh: 'Je herhaalt de hele studie met andere schepen, en dezelfde groepen duiken weer op.', half: 'Je maakt de groepen met de helft van de variabelen, en vergelijkt ze voor de andere helft.', diet: 'Je clustert schepen op lengte en breedte, en toont dan met een t-toets aan dat de groepen in lengte verschillen.' },
      ok: { select: 'De selectie gebruikte het antwoord al. Deze motoren moeten wel uiteenvallen, zelfs als de kanalen zuivere ruis zijn.', same: 'De groepen zijn gevormd om in deze variabelen te verschillen. Geen correctie voor meervoudig toetsen herstelt dat.', stain: 'De logboeken zijn een ander soort bewijs, en ze hadden de groepen kunnen tegenspreken.' }
    },
    '18.a': {
      q: 'Je wilt een verschil van {d} aantonen, en de standaardafwijking is {sd}, in dezelfde eenheden. Hoeveel schepen per groep ongeveer heb je nodig, voor een power van 80%?',
      w: { turned: 'Je hebt de verhouding omgekeerd. Meer ruis moet meer eenheden vragen.' }
    },
    '18.b': {
      q: 'Om een verschil van {d} g/kWh in specifiek brandstofverbruik aan te tonen, heb je {n} motoren per groep nodig. Hoeveel heb je er nodig voor een verschil van {e} g/kWh?',
      ok: 'Een {k} keer zo klein effect vraagt {k}² = {k2} keer zoveel motoren: ongeveer {a} per groep.',
      w: { turned: 'Een kleiner effect is moeilijker te zien, dus je hebt meer motoren nodig, niet minder.' }
    },
    '18.c': {
      t: 'Wat is een noon report waard?',
      q: 'Een schip stuurt {m} noon reports, en het deel van de variantie dat tussen de schepen zit (de intraclasscorrelatie), is {i}. Hoeveel onafhankelijke waarnemingen zijn deze {m} rapporten waard?',
      ok: '{m} / {f} = {w}. Rapporten van één schip vertellen je deels hetzelfde verhaal.',
      w: { all: 'Alleen als de schepen helemaal niet verschilden. Rapporten van één schip lijken op elkaar.', one: 'Dat zou zo zijn als alle rapporten van een schip identiek waren. Ze voegen wel iets toe.', part: 'Het verlies groeit met het aantal rapporten. Gebruik de formule uit de hint.' }
    },
    '18.d': {
      s: { eyes: 'Je test een coating tegen aangroei op 20 schepen: 10 krijgen de nieuwe coating aan beide zijden, en 10 krijgen aan beide de oude.', donors: 'Je vergelijkt twee oliën in generatoren. Elk schip heeft twee identieke generatoren, maar je was van plan voor elke olie een ander schip te gebruiken.', shelves: 'Je vergelijkt vier verven op testplaten in zes havens, en elke haven heeft haar eigen water en temperatuur.', days: 'Je vergelijkt drie procedures in een simulator, je kunt maar 12 bemanningen per dag aan, en geen dag is als de andere.', pots: 'De training gaat naar een hele bemanning. Je hebt 3 bemanningen per training, met elk 30 mensen.', dishes: 'Je laat 3 motoren op elke olie draaien, en je doet 500 metingen aan elke motor.' },
      ok: { eyes: 'De nieuwe coating aan de ene zijde, de oude aan de andere. Dan vallen de verschillen tussen schepen en routes weg.', donors: 'Geef elk van de twee generatoren een andere olie. De verschillen tussen schepen vallen weg.', shelves: 'Hang elke verf in elke haven. Dan vallen de verschillen tussen de havens weg uit de vergelijking.', days: 'Doe elke dag alle drie de procedures, met elk vier bemanningen. Dan kan de dag de vergelijking niet meer verstoren.', pots: 'De bemanning is de eenheid. Dertig mensen op één schip leren van elkaar. Tien bemanningen met elk enkele tests zouden je veel meer vertellen.', dishes: 'De motor is de eenheid, dus n = 3. Minder metingen en meer motoren, liefst op verschillende schepen.' }
    },
    '18.e': {
      t: 'Sommige gaan verloren',
      q: 'Je hebt op het einde {n} testplaten per groep nodig, en je verwacht er {l}% van op zee te verliezen. Met hoeveel begin je per groep?',
      ok: '{n} / {q} = {e}, dus {a} platen. Rond altijd naar boven af.'
    },
    '19.a': {
      t: 'Tel de containers',
      q: 'Op een vaarroute bevat {pr}% van de containers gevaarlijke stoffen die niet zijn aangegeven. Een scan vindt {se}% van die containers, en is terecht negatief voor {sp}% van de andere. Jouw container geeft een positieve scan. Wat is de kans dat er gevaarlijke stoffen in zitten, in procent? (Verzonnen getallen.)',
      hint: 'Stel je 1000 containers voor. Hoeveel met gevaarlijke stoffen geven een positieve scan, en hoeveel zonder?',
      ok: 'Van 1000 containers bevatten er {I} gevaarlijke stoffen, en {tp} daarvan geven een positieve scan. Van de {H} andere doen {fp} dat ook. Dus {tp} op {all}: {a}%.',
      w: { sens: 'Dat is de kans op een positieve scan, als de container gevaarlijke stoffen bevat. Je wilt het omgekeerde.', spec: 'Dat is de kans op een negatieve scan, als er niets mis is.', prev: 'Dat wist je al voor de scan. De positieve scan heeft je iets verteld.', count: 'Dat is een aantal containers. Deel het door alle containers met een positieve scan.', turned: 'Dat is de kans dat er niets mis is.' }
    },
    '19.b': {
      t: 'Oude inspecties en nieuwe',
      q: 'Je prior voor het deel inspecties zonder opmerkingen is {w} eerdere inspecties waard, waarvan {u} zonder opmerkingen. Nu heb je {n} nieuwe inspecties, en {k} zijn zonder opmerkingen. Welk deel is nu het aannemelijkst, in procent?',
      hint: 'Tel ze gewoon op: alle inspecties zonder opmerkingen, en alle inspecties.',
      ok: '{u} + {k} = {su} van {w} + {n} = {sn} inspecties, dus {a}%. De posterior ligt tussen de prior en de gegevens.',
      w: { prior: 'Dat is nog altijd je prior. De nieuwe inspecties tellen ook mee.', mean: 'Je hebt het midden van de twee genomen. Maar elk telt mee volgens zijn aantal inspecties.' }
    },
    '19.c': {
      s: { h0: 'Als de coating niets deed, zou een zo grote besparing in 1 op 700 proeven voorkomen.', many: 'Als we de studie vaak herhaalden, zou 95% van de intervallen die zo zijn gemaakt, de echte besparing bevatten.', inside: 'Gegeven deze gegevens en onze prior ligt de echte besparing met een kans van 95% tussen 1,1 en 4,3 t per dag.', limit: 'Er is een kans van 81% dat de coating meer dan 2 t per dag bespaart.', least: 'Was er geen besparing, dan zouden gegevens die minstens zo extreem zijn, zeldzaam zijn.' },
      ok: { inside: 'Een kans voor de echte besparing zelf, met de prior erbij vermeld: dat is een geloofwaardigheidsinterval.' }
    },
    '19.d': {
      q: 'Je deed dezelfde analyse met drie redelijke priors. De tabel toont de kans dat de besparing groter is dan 1 t per dag. Wat rapporteer je?',
      prob: 'Kans op meer dan 1 t per dag'
    }
  },
  plan: {
    lead: 'Kies de opzet van je proef en vul je eigen getallen in. Je krijgt de steekproefgrootte, wat een kleinere nog kan aantonen, en een zin voor je rapport.',
    p: {
      sp: 'Standaardafwijking tussen eenheden (schepen)',
      ss: 'Standaardafwijking binnen een eenheid (reizen)',
      ev: 'Eenheden met de gebeurtenis voor het einde (%)'
    },
    report: 'Voor je rapport',
    reporthow: 'Vervang de delen tussen vierkante haken. Wie de proef betaalt, zal precies daarnaar vragen.',
    d: {
      two: { what: 'Twee aparte groepen, één meting per eenheid, vergeleken met een t-toets.', n: 'Eenheden per groep', ans: 'Je hebt {n} eenheden per groep nodig, {tall} in totaal.', mind: 'Is de variatie tussen eenheden groot, dan zijn paren of blokken veel goedkoper dan meer eenheden.', say: 'Om een verschil van {d} [eenheid; het kleinste verschil dat ertoe doet, want ...] aan te tonen met een power van {pw}% bij een tweezijdig significantieniveau van {a}, en een veronderstelde standaardafwijking van {sd} [bron], hebben we {n} eenheden per groep nodig.' },
      paired: { what: 'Elke eenheid krijgt beide condities, of je werkt met paren die op elkaar lijken, zoals zusterschepen. De standaardafwijking is die tussen eenheden. De calculator zet ze om in die van de verschillen.', say: 'Om een gemiddeld verschil van {d} [eenheid; het kleinste verschil dat ertoe doet, want ...] binnen paren aan te tonen met een power van {pw}% bij een tweezijdig significantieniveau van {a}, en een veronderstelde standaardafwijking van {sd} tussen eenheden en een correlatie van {r} binnen paren [bron], hebben we {n} paren nodig.' },
      block: { what: 'Elk blok (een route, een reis, een dokperiode) bevat elke behandeling één keer. De verschillen tussen de blokken vallen dan weg uit de vergelijking van twee behandelingen.', ans: 'Je hebt {n} blokken nodig, met in elk één eenheid per behandeling: {tall} eenheden voor twee behandelingen.', mind: 'Met meer dan twee behandelingen krijgt elk blok één eenheid per extra behandeling, en blijft het aantal blokken ongeveer gelijk. Vergelijk je meermaals, gebruik dan een strenger significantieniveau.' },
      multi: { n: 'Eenheden per groep', ans: 'Je hebt {n} eenheden per groep nodig. Met {g} groepen maakt dat {tall}.', say: 'Om een verschil van {d} [eenheid; het kleinste verschil dat ertoe doet, want ...] aan te tonen in elk van {k} geplande vergelijkingen, met een power van {pw}% bij een globaal tweezijdig significantieniveau van {a} (Bonferroni) en een veronderstelde standaardafwijking van {sd} [bron], hebben we {n} eenheden per groep nodig.' },
      main: { what: 'Twee factoren met elk twee niveaus, volledig gekruist. Elke eenheid vertelt je iets over beide factoren.', n: 'Eenheden per combinatie', ans: 'Je hebt {n} eenheden per combinatie nodig, {tall} in totaal, voor beide hoofdeffecten.', say: 'Om een hoofdeffect van {d} [eenheid; het kleinste verschil dat ertoe doet, want ...] van een van beide factoren aan te tonen in een 2 × 2-opzet, met een power van {pw}% bij een tweezijdig significantieniveau van {a} en een veronderstelde standaardafwijking van {sd} [bron], hebben we {n} eenheden per combinatie nodig.' },
      inter: { n: 'Eenheden per combinatie', ans: 'Je hebt {n} eenheden per combinatie nodig, {tall} in totaal.', mind: 'Een interactie vraagt ongeveer vier keer zoveel eenheden als een hoofdeffect van dezelfde grootte. Een niet-significante interactie in een kleiner experiment zegt bijna niets.', say: 'Om een interactie van {d} [eenheid; het kleinste verschil tussen de twee effecten dat ertoe doet, want ...] aan te tonen in een 2 × 2-opzet, met een power van {pw}% bij een tweezijdig significantieniveau van {a} en een veronderstelde standaardafwijking van {sd} [bron], hebben we {n} eenheden per combinatie nodig.' },
      nested: { name: 'Schepen, motoren of bemanningen', what: 'De behandeling gaat naar een schip, een motor of een bemanning, en je meet er meerdere reizen, waarden of personen in. Het schip is de experimentele eenheid.', n: 'Eenheden (schepen) per groep', say: 'Om een verschil van {d} [eenheid; het kleinste verschil dat ertoe doet, want ...] aan te tonen met een power van {pw}% bij een tweezijdig significantieniveau van {a}, en een veronderstelde standaardafwijking van {sp} tussen en {ss} binnen [schepen] [bron], met {m} metingen per [schip], hebben we {n} [schepen] per groep nodig.' },
      prop: { what: 'Een ja of een nee per eenheid: geslaagd of gezakt, vertraagd of op tijd. De proporties leggen zelf de variatie vast, dus er is geen standaardafwijking in te vullen.', n: 'Eenheden per groep', ans: 'Je hebt {n} eenheden per groep nodig, {tall} in totaal.', say: 'Om een verandering in de proportie [schepen die voor de inspectie slagen] van {p1} naar {p2} [de kleinste verandering die ertoe doet, want ...] aan te tonen met een power van {pw}% bij een tweezijdig significantieniveau van {a}, hebben we {n} eenheden per groep nodig.' },
      count: { what: 'Een aantal per eenheid: alarmen per wacht, tekortkomingen per inspectie. De aantallen mogen meer variëren dan zuiver toeval toelaat, zoals in de negatief-binomiale verdeling.', n: 'Eenheden per groep', ans: 'Je hebt {n} eenheden per groep nodig, {tall} in totaal.', mind: 'De dispersie θ is beslissend. In R schat MASS::glm.nb() ze uit eerdere gegevens. Een heel grote θ geeft zuivere Poissonaantallen, en die zijn zeldzaam aan boord.', say: 'Om een verandering in het gemiddelde aantal [alarmen] van {m1} naar {m2} [de kleinste verandering die ertoe doet, want ...] aan te tonen met een power van {pw}% bij een tweezijdig significantieniveau van {a}, en veronderstelde negatief-binomiale aantallen met een dispersie θ van {th} [bron], hebben we {n} eenheden per groep nodig.' },
      surv: { what: 'Je volgt twee even grote groepen tot er iets gebeurt: een defect, een lek, een herstelling. Het aantal gebeurtenissen telt, niet het aantal eenheden.', n: 'Eenheden, beide groepen samen', ans: 'Je hebt {tevents} gebeurtenissen nodig, dus {n} eenheden in de twee groepen samen.', mind: 'Langer volgen levert meer gebeurtenissen op, en is vaak goedkoper dan meer eenheden.', say: 'Om een hazardratio van {hr} [het kleinste effect dat ertoe doet, want ...] aan te tonen met een power van {pw}% bij een tweezijdig significantieniveau van {a}, hebben we {tevents} gebeurtenissen nodig. We verwachten een gebeurtenis bij {ev}% van de eenheden voor het einde van de studie [bron], en hebben dus {n} eenheden in totaal nodig.' },
      cor: { what: 'Twee metingen aan elke eenheid: gaan ze samen?', n: 'Eenheden', ans: 'Je hebt {n} eenheden nodig.', say: 'Om een correlatie van {r} [de zwakste die ertoe doet, want ...] aan te tonen met een power van {pw}% bij een tweezijdig significantieniveau van {a}, hebben we {n} eenheden nodig.' }
    }
  },
  exp: {
    own: {
      compare: { mind: 'Deze toetsen behandelen elke rij als een andere eenheid. Zijn er meerdere rijen per schip, motor of persoon? Kies dan “Herhaalde metingen”. En is het verschil groot genoeg om ertoe te doen? Dat beantwoordt geen enkele toets voor jou.' },
      counts: { mind: 'Elke eenheid mag maar één keer worden geteld. Ligt een verwacht aantal onder ongeveer 5, vertrouw dan de exacte toets van Fisher en niet de chi-kwadraattoets.' },
      yesno: { mind: 'Een oddsratio vermenigvuldigt de odds, niet de kans. En let op de grootte van één eenheid van x: een oddsratio per minuut ligt dichter bij 1 dan een per uur.' },
      survival: { lead: 'Een Kaplan–Meiercurve van je eigen data, met de eenheden waarmee nog niets is gebeurd.', mind: 'Hou de eenheden waarmee niets gebeurde in de tabel, met de laatste dag waarop je ze zag. Vertrokken ze omdat het al misging, dan is de curve te optimistisch.' },
      repeat: { title: 'Eenheden of metingen?', lead: 'Meerdere metingen per eenheid: wat gebeurt er als je ze allemaal telt, en wat als je het goed doet?', need: 'Heeft een kolom met getallen nodig, een kolom met twee groepen, en een kolom die zegt welke eenheid het was', roles: { id: 'Eenheid' }, reads: { n: 'Metingen / eenheden', honest: 'Elke eenheid telt', sd: 'SD tussen / binnen eenheden' }, mind: 'Meer metingen maken elke eenheid preciezer, maar ze geven je niet meer eenheden.' },
      many: { mind: 'Laat kolommen weg die alleen een label zijn, zoals een rijnummer. Groepen die je hier ziet, zijn een idee en geen bewijs. Kleur ook volgens reis of volgens labo, voor je in een verklaring gelooft.' }
    }
  }
});
