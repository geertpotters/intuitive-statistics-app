/* Dutch texts of the parts around the experiments: teaching mode, test guide, your data, exercises. */
Object.assign(LANG.nl.ui, {
  menu: 'Menu',
  nav: { home: 'Modules', guide: 'Welke test?', data: 'Je eigen data', exercises: 'Oefeningen' },
  withown: 'Probeer dit met je eigen data',
  work: 'Oefeningen bij module {n}',
  teach: { open: 'Lesmodus', ask: 'Vraag', qr: 'QR-code', full: 'Volledig scherm', close: 'Sluiten', scan: 'Scan om dit experiment met deze instellingen te openen.' },
  share: {
    title: 'Link en QR-code',
    what: 'Wie deze link opent, ziet hetzelfde experiment, met jouw instellingen en dezelfde toevalsgetallen. Punten die je met de hand verplaatste, gaan niet mee.',
    big: 'Openen in lesmodus',
    lang: 'Taal:',
    own: 'die van de lezer',
    copy: 'Kopieer de link',
    svg: 'Bewaar als SVG (voor druk)',
    png: 'Bewaar als PNG',
    close: 'Sluiten'
  }
});
LANG.nl.guide = {
  title: 'Welke test gebruik ik?',
  lead: 'Vertrek van je opzet en je gegevens. Een paar antwoorden brengen je bij een methode, bij de experimenten die ze uitleggen, en bij de R-code.',
  check: 'Controleer eerst',
  other: 'Als dat niet past',
  see: 'Bekijk hoe het werkt',
  own: 'Probeer het op je eigen gegevens',
  calc: 'Open de powercalculator',
  code: 'In R',
  names: 'Vervang my_data en de kolomnamen (y, x, group, individual) door de jouwe.',
  clear: 'Begin opnieuw',
  ask: {
    aim: 'Wat wil je doen?',
    cwhat: 'Wat heb je aan elk individu gemeten?',
    rwhat: 'Wat wil je verklaren of voorspellen?',
    factors: 'Hoeveel factoren vergelijk je tegelijk?',
    nrep: 'Hoeveel metingen heb je per individu?',
    trep: 'Hoeveel metingen heb je per individu?',
    groups: 'Hoeveel groepen vergelijk je?',
    shape2: 'Hoe zien de metingen binnen de groepen eruit?',
    shape3: 'Hoe zien de metingen binnen de groepen eruit?',
    pshape: 'Hoe zien de verschillen binnen de paren eruit?',
    crep: 'Hoeveel antwoorden heb je per individu?',
    cells: 'Wat zijn de kleinste aantallen die je in je tabel zou verwachten?',
    corep: 'Hoeveel tellingen heb je per individu?',
    spread: 'Hoeveel variëren de aantallen?',
    raim: 'Wat wil je over de twee variabelen zeggen?',
    line: 'Hoe ziet het verband eruit?',
    rrep: 'Hoeveel metingen heb je per individu?',
    npred: 'Met hoeveel variabelen voorspel je?',
    curve: 'Hoe ziet het verband eruit?',
    lrep: 'Hoeveel antwoorden heb je per individu?',
    mwhat: 'Welk soort patroon zoek je?'
  },
  hint: {
    factors: 'Een factor is iets dat je varieert of waarop je sorteert, zoals behandeling, geslacht of temperatuur.',
    nrep: 'Een individu is wat de behandeling onafhankelijk kreeg: een plant, een tank, een patiënt. Tien metingen aan één vis zijn tien metingen aan één individu.',
    trep: 'Een individu is wat de behandeling onafhankelijk kreeg: een plant, een tank, een patiënt.',
    shape2: 'Teken ze. Met 30 of meer per groep verdraagt de t-toets heel wat scheefheid.',
    shape3: 'Teken de residuen. Een formele test op normaliteit vervangt het kijken niet.',
    crep: 'Komen er meerdere antwoorden van hetzelfde dier, dezelfde plant of dezelfde persoon?',
    corep: 'Komen er meerdere tellingen van hetzelfde dier, perceel of dezelfde persoon?',
    cells: 'Verwacht aantal: rijtotaal × kolomtotaal / algemeen totaal.',
    spread: 'Vergelijk binnen een groep de variantie van de aantallen met hun gemiddelde.',
    rrep: 'Komen er meerdere punten van hetzelfde dier, dezelfde plant of dezelfde persoon?',
    lrep: 'Komen er meerdere antwoorden van hetzelfde dier, dezelfde plant of dezelfde persoon?'
  },
  say: {
    aim: {
      compare: 'Vergelijk groepen',
      relate: 'Een getal met iets anders in verband brengen',
      many: 'Een patroon vinden in veel variabelen',
      plan: 'Plannen hoeveel individuen ik nodig heb',
      belief: 'Zeggen hoe waarschijnlijk het is dat een effect groot genoeg is'
    },
    mwhat: { view: 'Een beeld dat het grootste deel van de variatie toont', groups: 'Groepen die nog niemand een naam heeft gegeven' },
    cwhat: {
      number: 'Een meting (lengte, gewicht, activiteit)',
      yesno: 'Ja of nee, of een categorie',
      count: 'Een aantal (kolonies, parasieten)',
      time: 'De tijd tot er iets gebeurt'
    },
    rwhat: {
      number: 'Een meting (lengte, gewicht, activiteit)',
      yesno: 'Ja of nee (dood of levend)',
      count: 'Een aantal (kolonies, parasieten)',
      time: 'De tijd tot er iets gebeurt'
    },
    factors: { one: 'Eén', two: 'Twee, en hun interactie' },
    nrep: { once: 'Eén', pair: 'Twee: één onder elke conditie', more: 'Meer dan dat' },
    trep: { once: 'Eén', more: 'Meerdere' },
    groups: { two: 'Twee', more: 'Drie of meer' },
    shape2: { normal: 'Ongeveer normaal', skew: 'Scheef, of met uitschieters', odd: 'Ik vertrouw hier geen enkele formule' },
    shape3: { normal: 'Ongeveer normaal', skew: 'Scheef, of met uitschieters' },
    pshape: { normal: 'Ongeveer normaal', skew: 'Scheef, of met uitschieters' },
    crep: { once: 'Eén', more: 'Meerdere' },
    cells: { big: 'Allemaal ongeveer 5 of meer', small: 'Minstens één onder ongeveer 5' },
    corep: { once: 'Eén', more: 'Meerdere' },
    spread: { same: 'De variantie is ongeveer gelijk aan het gemiddelde', wide: 'De variantie is duidelijk groter dan het gemiddelde' },
    raim: { strength: 'Hoe sterk ze samengaan', predict: 'Hoeveel y verandert met x' },
    line: { straight: 'Ongeveer een rechte lijn', bent: 'Het blijft stijgen of dalen, maar niet in een rechte lijn' },
    rrep: { once: 'Eén', more: 'Meerdere' },
    npred: { one: 'Eén', more: 'Twee of meer' },
    curve: { straight: 'Ongeveer een rechte lijn', power: 'Het buigt, en beide variabelen beslaan meerdere grootteordes' },
    lrep: { once: 'Eén', more: 'Meerdere' }
  },
  leaf: {
    T: {
      name: 't-toets voor twee steekproeven (Welch)',
      what: 'Hij vergelijkt de gemiddelden van twee aparte groepen en geeft je het verschil met een interval. Meld allebei, en niet alleen de p-waarde.',
      check: 'Elke waarde komt van een ander individu, en geen enkele waarde overheerst haar groep.',
      other: 'Zijn er duidelijke uitschieters, vergelijk dan de rangen (Mann-Whitney). Komen dezelfde individuen in beide groepen voor, gebruik dan de gepaarde t-toets.'
    },
    PT: {
      name: 'Gepaarde t-toets',
      what: 'Elk individu is zijn eigen controle, dus de variatie tussen individuen valt weg. De test werkt met de verschillen.',
      check: 'Teken de verschillen, niet de twee reeksen metingen: de verschillen moeten er ongeveer normaal uitzien.',
      other: 'Zijn de verschillen scheef, gebruik dan de rangtekentoets van Wilcoxon. Bij meer dan twee metingen per individu gebruik je een gemengd model.'
    },
    PW: {
      name: 'Rangtekentoets van Wilcoxon',
      what: 'De tegenhanger van de gepaarde t-toets, op de rangen van de verschillen. Eén extreem verschil kan niet alles overheersen.',
      check: 'De verschillen moeten min of meer gelijk rond hun midden verdeeld zijn.',
      other: 'Maakt een logaritme de verschillen normaal, dan geeft de gepaarde t-toets op de logaritmen je een effect dat makkelijker te melden is.'
    },
    MW: {
      name: 'Mann-Whitney-U-toets',
      what: 'Hij vergelijkt de rangen van twee aparte groepen. Hij beantwoordt de vraag of waarden in de ene groep meestal hoger zijn dan in de andere.',
      check: 'Elke waarde komt van een ander individu. Verschillen de twee groepen ook in vorm, noem het dan geen verschil tussen medianen.',
      other: 'Heb je iets geteld? Een model voor aantallen zegt je meer: hoeveel keer zoveel.'
    },
    PERM: {
      name: 'Permutatietoets',
      what: 'Je schudt de etiketten duizenden keren en ziet hoe vaak het toeval een verschil geeft dat zo groot is als het jouwe. Je mag de statistiek zelf kiezen, bijvoorbeeld de mediaan.',
      check: 'De individuen moeten onafhankelijk zijn, want schudden gaat ervan uit dat elk etiket bij elk van hen had kunnen belanden.',
      other: 'Wil je weten hoe onzeker je schatting is, en niet of er een verschil is, gebruik dan een bootstrapinterval.'
    },
    ANOVA: {
      name: 'ANOVA, gevolgd door Tukey',
      what: 'ANOVA zegt of er ergens een verschil is. Tukey zegt welke groepen verschillen, met intervallen die gecorrigeerd zijn voor het aantal vergelijkingen.',
      check: 'De residuen: geen sterke scheefheid, en ongeveer dezelfde spreiding in alle groepen.',
      other: 'Bij ongelijke spreiding doet oneway.test() wat Welch voor twee groepen doet. Bij uitschieters gebruik je de Kruskal-Wallis-toets.'
    },
    KW: {
      name: 'Kruskal-Wallis-toets, gevolgd door gecorrigeerde paarsgewijze tests',
      what: 'Een ANOVA op rangen. De eerste test zegt dat niet alle groepen gelijk zijn, de tweede welke paren verschillen.',
      check: 'Elke waarde komt van een ander individu. Met heel weinig waarden per groep kunnen rangen nauwelijks iets aantonen.',
      other: 'Verhelpt een logaritme de scheefheid, dan heeft een ANOVA op de logaritmen meer power, en zijn haar effecten makkelijker uit te leggen.'
    },
    TWOWAY: {
      name: 'Tweewegs-ANOVA met interactie',
      what: 'Ze stelt drie vragen tegelijk: doet de eerste factor ertoe, doet de tweede ertoe, en hangt het effect van de ene af van de andere? Lees die laatste regel eerst.',
      check: 'De residuen, zoals bij een gewone ANOVA. Heb je in elke combinatie evenveel individuen? Zo niet, dan gaat de volgorde van de factoren tellen (type I, II en III).',
      other: 'Doet de interactie ertoe, vergelijk dan de niveaus van de ene factor binnen elk niveau van de andere (simpele effecten).'
    },
    LMM: {
      name: 'Gemengd model',
      what: 'Het model weet welke metingen bij hetzelfde individu horen. Je gebruikt ze allemaal, zonder te doen alsof ze onafhankelijk zijn.',
      check: 'Tel de individuen, niet de metingen. Met minder dan ongeveer vijf individuen per groep kan geen enkel model je redden.',
      other: 'Heb je evenveel metingen per individu, dan geeft een test op één gemiddelde per individu bijna hetzelfde antwoord, op een eenvoudigere manier.'
    },
    CHI: {
      name: 'Chi-kwadraattoets',
      what: 'Hij vergelijkt je aantallen met de aantallen die je zou verwachten als de twee categorieën niets met elkaar te maken hadden.',
      check: 'Elk individu staat in maar één cel. Alle verwachte aantallen zijn ongeveer 5 of meer.',
      other: 'Bij kleine verwachte aantallen gebruik je de exacte toets van Fisher. Heb je meer verklarende variabelen, gebruik dan logistische regressie.'
    },
    FISHER: {
      name: 'Exacte toets van Fisher',
      what: 'Hij stelt dezelfde vraag als de chi-kwadraattoets, en werkt ook voor kleine aantallen.',
      check: 'Elk individu staat in maar één cel.',
      other: 'Bij grote aantallen geeft de chi-kwadraattoets hetzelfde antwoord, maar sneller.'
    },
    GLMM: {
      name: 'Gemengde logistische regressie',
      what: 'Een model voor ja of nee dat weet welke antwoorden van hetzelfde individu komen. De effecten zijn oddsratio’s.',
      check: 'Convergeert het model? Als alle antwoorden van een groep gelijk zijn, valt er niets te schatten.',
      other: 'Met één antwoord per individu volstaat gewone logistische regressie.'
    },
    POIS: {
      name: 'poissonregressie',
      what: 'Een model voor aantallen. De effecten vermenigvuldigen: een rate ratio van 1,5 betekent anderhalf keer zoveel.',
      check: 'Deel de residuele deviantie door haar vrijheidsgraden. Ver boven 1 betekent dat de aantallen meer variëren dan dit model toelaat.',
      other: 'Doen ze dat, gebruik dan de negatief binomiale. Heb je niet overal even lang of over een even grote oppervlakte gekeken, voeg dan een offset toe.'
    },
    NB: {
      name: 'Negatief binomiale regressie',
      what: 'Een model voor aantallen die meer variëren dan door toeval alleen, zoals aantallen in de biologie meestal doen. De effecten zijn rate ratio’s.',
      check: 'Vergelijk de standaardfouten met die van het poissonmodel. Een groot verschil toont dat je dit model nodig had.',
      other: 'Ligt de variantie dicht bij het gemiddelde, dan zegt poissonregressie hetzelfde met één parameter minder.'
    },
    CMM: {
      name: 'Gemengd model voor aantallen',
      what: 'Een poissonmodel (of negatief binomiaal model) dat weet welke tellingen van hetzelfde individu of perceel komen.',
      check: 'Tel de individuen of percelen, niet de tellingen. Variëren de aantallen meer dan poisson toelaat? Gebruik dan de negatief binomiale versie.',
      other: 'Je kunt de tellingen per individu ook optellen en een gewoon model voor aantallen gebruiken.'
    },
    SURV: {
      name: 'Kaplan-Meier-curves en de logranktoets',
      what: 'De curves tonen welk aandeel nog wacht, en de test vergelijkt ze. Individuen bij wie nog niets gebeurd is, tellen ook mee, zolang je ze gevolgd hebt.',
      check: 'Waarom verlieten sommige individuen de studie vroeger? Heeft dat met de uitkomst te maken, dan misleiden de curves.',
      other: 'Voor de grootte van het effect, of voor meer verklarende variabelen, voeg je een Cox-regressie toe.'
    },
    COX: {
      name: 'Cox-regressie',
      what: 'Ze brengt het tempo waarin iets gebeurt in verband met een of meer verklarende variabelen. De effecten zijn hazardratio’s.',
      check: 'Blijft de ratio de hele tijd gelijk? Curves die elkaar kruisen, zijn een waarschuwing.',
      other: 'Voor een eenvoudige vergelijking van groepen begin je met Kaplan-Meier-curves en de logranktoets.'
    },
    PEARSON: {
      name: 'Pearsoncorrelatie',
      what: 'Eén getal tussen −1 en 1 voor de sterkte en de richting van een lineair verband. Het zegt niets over de oorzaak.',
      check: 'Maak de grafiek. Een kromme, een uitschieter of twee aparte wolken maken het getal betekenisloos.',
      other: 'Blijft het verband stijgen maar buigt het, gebruik dan de rangcorrelatie van Spearman.'
    },
    SPEARMAN: {
      name: 'Rangcorrelatie van Spearman',
      what: 'De correlatie van de rangen. Ze vraagt of y blijft stijgen (of dalen) met x, in welke vorm ook.',
      check: 'Maak de grafiek. Gaat de kromme eerst omhoog en dan weer omlaag, dan faalt ook dit getal.',
      other: 'Maakt een logaritme van de kromme een lijn, dan zegt regressie op de logaritmen je meer.'
    },
    REG: {
      name: 'Lineaire regressie',
      what: 'Een vergelijking met een effect in echte eenheden: zoveel meer y voor elke eenheid x, met een interval.',
      check: 'De residuen (LINE): lineair, onafhankelijk, normaal, gelijke spreiding. En voorspel niet buiten het bereik dat je gemeten hebt.',
      other: 'Zie je een bocht of een spreiding die toeneemt, probeer dan logaritmen. Is de respons ja of nee, gebruik dan logistische regressie.'
    },
    MREG: {
      name: 'Regressie met meerdere verklarende variabelen',
      what: 'Elke coëfficiënt zegt wat één variabele doet terwijl de andere gelijk blijven. Zo kun je rekening houden met een verstorende variabele die je gemeten hebt.',
      check: 'De residuen, en of je variabelen zo sterk samengaan dat hun effecten niet te scheiden zijn.',
      other: 'Een verstorende variabele die je niet gemeten hebt, blijft gewoon zitten. Alleen loten lost dat op.'
    },
    POWERLAW: {
      name: 'Regressie op logaritmen (een machtswet)',
      what: 'Op logaritmische schalen wordt een machtswet een rechte lijn, en de helling is de exponent. Zo hangen lichaamsmassa en metabolisme samen.',
      check: 'Bekijk de residuen na de logaritme: is de bocht weg, en is de spreiding gelijk?',
      other: 'Groeit alleen y met een vast percentage per stap van x, neem dan enkel de logaritme van y.'
    },
    LOGIT: {
      name: 'Logistische regressie',
      what: 'De kans op een ja volgt een S-kromme. Het effect is een oddsratio, en je kunt berekenen bij welke x de helft reageert (LD50).',
      check: 'Heb je gemeten over een bereik waarin beide antwoorden voorkomen? Anders hangt de kromme in de lucht.',
      other: 'Komen er meerdere antwoorden van hetzelfde individu, gebruik dan de versie met een random effect.'
    },
    PCA: {
      name: 'Principaalcomponentenanalyse (PCA)',
      what: 'Ze maakt van veel variabelen een paar nieuwe assen die zoveel mogelijk van de variatie tonen. Het is een manier om te kijken, geen test.',
      check: 'Schaal de variabelen als ze verschillende eenheden hebben. En kleur de grafiek zowel volgens batch als volgens groep.',
      other: 'Zag je groepen in de grafiek? Test dat op nieuwe gegevens, of met een methode die daarvoor gemaakt is.'
    },
    POWER: {
      name: 'Powerberekening',
      what: 'Je beslist welk verschil ertoe zou doen, schat de spreiding, en berekent hoeveel individuen je nodig hebt om het te vinden, voor je begint.',
      check: 'Waar komt je standaardafwijking vandaan? Haal ze uit eerder werk, en neem ze liever te groot dan te klein.',
      other: 'Ligt het aantal vast? Draai de vraag dan om: welk verschil zou je nog kunnen aantonen?'
    },
    CLUSTER: {
      name: 'Clusteranalyse',
      what: 'Ze sorteert individuen in groepen waarvan de leden op elkaar lijken. k-means past bij veel individuen en compacte groepen; een boom toont hoe de groepen zich tot elkaar verhouden.',
      check: 'Kies eerst wat “gelijkend” betekent: hetzelfde niveau, of dezelfde vorm? Schaal de variabelen, tenzij ze dezelfde eenheid hebben. En vraag je af of het antwoord ook één groep kan zijn.',
      other: 'Ken je de groepen al, en wil je er nieuwe individuen aan toewijzen? Dat is classificatie, en die heeft haar eigen methodes. En test de groepen nooit op de variabelen die ze gemaakt hebben.'
    },
    BAYES: {
      name: 'Bayesiaanse schatting',
      what: 'Je vertrekt van wat vooraf aannemelijk is (de prior), voegt de gegevens toe, en krijgt een verdeling van aannemelijke effecten. Daaruit lees je de kans af dat het effect groter is dan wat je nodig hebt.',
      check: 'Kies de prior voor je de gegevens ziet, en doe de analyse opnieuw met een andere redelijke prior. Kijk naar Rhat (onder 1,01) en n_eff (minstens enkele honderden).',
      other: 'Met een standaardproefopzet, genoeg gegevens en lezers die p-waarden verwachten, geven een t-toets en zijn interval bijna dezelfde getallen.'
    }
  }
};
LANG.nl.data = {
  title: 'Je eigen data',
  lead: 'Open een eigen tabel en zie je metingen in de experimenten van de cursus. Het bestand blijft op dit toestel: er wordt niets verstuurd, en er wordt niets bewaard als je de pagina sluit.',
  file: 'Open een CSV-bestand',
  paste: 'Of plak een tabel',
  pastehow: 'Selecteer de cellen in Excel (met de kolomnamen), kopieer ze en plak ze hier.',
  use: 'Gebruik deze tabel',
  noown: 'Geen gegevens bij de hand?',
  howto: 'Hoe je tabel eruit moet zien',
  how: [
    'Eén rij per waarneming, één kolom per variabele, en de namen van de kolommen in de eerste rij.',
    'Bewaar ze als CSV: kies in Excel Bestand, Opslaan als, CSV. Komma’s, puntkomma’s en tabs werken allemaal, en decimale komma’s ook.',
    'Laat een cel leeg, of schrijf NA, als er een waarde ontbreekt.',
    'Heb je hetzelfde individu meer dan eens gemeten? Voeg een kolom toe die zegt welk individu het was.'
  ],
  example: { perch: 'Baarzen uit drie meren', heart: 'Hartslag van twaalf zebravissen', seeds: 'Tachtig kiemende zaden' },
  savecsv: 'Bewaar deze tabel',
  otherdata: 'Andere gegevens',
  size: '{n} rijen, {k} kolommen',
  peek: 'Bekijk de tabel',
  isnum: 'getallen',
  iscat: 'categorieën',
  peekwhy: 'Wordt een kolom met getallen als categorieën gezien? Dan staat er ergens een cel met tekst in.',
  err: {
    short: 'Hier zit geen tabel in. Er is een rij met namen nodig en minstens twee rijen gegevens.',
    head: 'De eerste rij moet de namen van de kolommen bevatten. Verwijder titels boven de tabel.',
    big: 'Deze tabel is te groot voor deze pagina (hoogstens 20 000 rijen en 200 kolommen).',
    excel: 'Dit is een spreadsheet, geen CSV-bestand. Bewaar hem eerst als CSV (Bestand, Opslaan als, CSV), of kopieer de cellen en plak ze hieronder.',
    read: 'Dit bestand kon niet gelezen worden. Je kunt de tabel ook hieronder plakken.'
  },
  noview: 'Geen enkele kolom is bruikbaar: een grafiek heeft minstens één kolom met getallen nodig, of twee kolommen met categorieën.',
  ask: 'Wat wil je zien?',
  none: '(geen)',
  lost: '{n} rijen zijn weggelaten, omdat er een waarde ontbreekt.',
  mind: 'Hou in gedachten',
  learn: 'Hoe het werkt',
  toguide: 'Niet zeker welke test past? Beantwoord een paar vragen.',
  count: 'Aantal',
  mean: 'gemiddelde',
  median: 'mediaan',
  sd: 'SD',
  nolog: 'Een logaritme heeft waarden boven nul nodig, dus je ziet de oorspronkelijke waarden.',
  fewgroups: 'Elke groep heeft minstens twee waarden nodig.',
  fewpoints: 'Er zijn te weinig verschillende waarden om hier iets van te tekenen.',
  bar: 'De lijn toont het gemiddelde van elke groep.',
  diff: 'Verschil in {y}, met 95%-interval',
  dropped: '{n} groepen zijn niet getoond: ze bevatten maar één waarde, of er zijn er meer dan acht.',
  yours: 'Je eigen data',
  yoursx: 'Jouw gegevens: {x}',
  shuffled: 'Dezelfde waarden, etiketten geschud',
  startshuffle: 'Schud de etiketten. Doen de groepen er niet toe, dan had elk etiket bij elke waarde kunnen staan.',
  observed: 'wat jij vond',
  farther: 'minstens zo ver van nul',
  resample: 'Een nieuwe steekproef, getrokken uit je eigen gegevens',
  startboot: 'Trek een nieuwe steekproef uit je gegevens: evenveel waarden, en elke waarde mag opnieuw getrokken worden.',
  statof: '{s} van {x}',
  mid95: 'middelste 95%',
  residkey: 'Links wil je een wolk zonder vorm, rechts punten langs de lijn.',
  emptyrow: 'Een rij of een kolom van de tabel is leeg.',
  share: 'Aandeel van {x}',
  expected: 'Jouw aantallen (en wat je zonder samenhang zou verwachten)',
  chance: 'Kans dat {y}',
  each: 'één individu (boven: ja, onder: nee)',
  slice: 'aandeel ja in een schijf van de gegevens',
  curve: 'aangepaste kromme',
  noconv: 'Er past geen kromme: de twee antwoorden overlappen niet, of een ervan komt nauwelijks voor.',
  outside: 'buiten je bereik',
  negtime: 'Er staan negatieve tijden in deze kolom.',
  without: 'Nog niet: {e}',
  events: 'gebeurtenissen',
  medtime: 'mediane tijd',
  all: 'alle',
  notyet: 'niet bereikt',
  tick: 'Een streepje op een curve is een individu dat je niet verder gevolgd hebt voor er iets gebeurde.',
  norepeat: 'Er is één waarde per individu, dus er is niets herhaald. Kies “Vergelijk groepen”.',
  manyid: '{n} individuen: te veel om een voor een te tekenen. De getallen naast de grafiek kloppen wel.',
  naive: 'elke meting telt',
  honest: 'elk individu telt',
  k: {
    between: 'Elk individu hoort bij één groep. Het gemengde model vergelijkt de individuen, niet de metingen.',
    within: 'Elk individu is in beide groepen gemeten. De lijn verbindt zijn twee gemiddelden, en de test gebruikt de verschillen.',
    mix: 'Sommige individuen komen in beide groepen voor en andere in één. Een gemengd model in R kan dat aan (zie de code), deze pagina niet.'
  },
  fewid: 'Er zijn te weinig individuen voor een vergelijking.',
  emptycell: 'Elke combinatie van de twee factoren heeft minstens twee waarden nodig.',
  means: 'Gemiddelden',
  unbalanced: 'De combinaties bevatten niet evenveel waarden, dus deze tabel gebruikt kwadratensommen van type II.',
  scree: 'Aandeel in de variantie',
  rest: 'andere',
  loadings: 'Ladingen'
};
LANG.nl.work = {
  title: 'Oefeningen',
  lead: 'De getallen en de verhalen veranderen telkens, dus je kunt blijven oefenen. Een fout antwoord vertelt je wat er misgegaan kan zijn.',
  module: 'Module',
  answers: 'Antwoorden',
  answer: 'Jouw antwoord',
  check: 'Controleren',
  show: 'Toon me het antwoord',
  new: 'Nog een',
  exp: 'Zie experiment {n}',
  score: 'Meteen juist: {n}×',
  right: 'Juist.',
  wrong: 'Nog niet.',
  number: 'Typ een getal, met een punt of een komma.'
};
LANG.nl.ex = {
  '1.a': {
    t: 'Van vissen naar gemiddelden',
    q: 'De gewichten van de baarzen in een meer hebben een standaardafwijking van {sd} g. Je vangt er {n}. Wat is de standaardfout van het gemiddelde?',
    hint: 'De standaardfout is de standaardafwijking gedeeld door de vierkantswortel van de steekproefgrootte.',
    ok: '{sd} / √{n} = {sd} / {root} = {se} g. Zoveel zou het gemiddelde van je vangst van de ene keer tot de andere variëren.',
    w: {
      sd: 'Dat is de spreiding van de vissen zelf. Een gemiddelde van {n} vissen varieert minder dan losse vissen.',
      n: 'Je hebt door {n} gedeeld. De steekproefgrootte hoort onder een vierkantswortel.'
    }
  },
  '1.b': {
    t: 'De prijs van precisie',
    q: 'De standaardafwijking is {sd} g, en je wilt een standaardfout van {se} g. Hoeveel vissen heb je nodig?',
    hint: 'Met welke factor moet het gemiddelde stabieler zijn dan één vis? De steekproefgrootte is het kwadraat van die factor.',
    ok: '{sd} / {se} = {k}, en {k}² = {n} vissen. Twee keer zo precies zou er vier keer zoveel kosten.',
    w: {
      root: '{k} is de factor die je aan precisie wint. In vissen heb je het kwadraat daarvan nodig.',
      twice: 'Precisie groeit met de vierkantswortel van de steekproefgrootte: kwadrateer de factor, verdubbel hem niet.'
    }
  },
  '1.c': {
    t: 'Ernaast, of wankel?',
    q: '{s} Wat doet dat met de gemiddelden van herhaalde steekproeven?',
    hint: 'Stel je honderd steekproeven voor. Schuiven hun gemiddelden samen naar een verkeerde waarde, of liggen ze verder uit elkaar?',
    o: { centre: 'Ze liggen rond een verkeerde waarde (vertekening)', spread: 'Ze liggen verder uit elkaar (ruis)' },
    w: {
      centre: 'De gemiddelden liggen nog altijd rond de waarheid. Ze variëren alleen meer.',
      spread: 'Elke steekproef zit in dezelfde richting fout, dus de gemiddelden schuiven samen op. Meer gegevens zouden niet helpen.'
    },
    s: {
      scale: 'Je weegschaal geeft voor elke vis 20 g te veel aan.',
      small: 'Je hebt per tocht maar tijd om vier vissen te wegen.',
      net: 'Kleine vissen glippen door de mazen van je net.',
      clumsy: 'Je leest de lat slordig af, soms te hoog, soms te laag.',
      reply: 'Je stuurt een vragenlijst naar een willekeurige steekproef van boeren, en vooral de tevreden boeren antwoorden.',
      blank: 'Je vergat de blanco van al je absorbanties af te trekken.'
    },
    ok: {
      scale: 'Elk gemiddelde is 20 g te hoog: het midden schuift op en de spreiding blijft gelijk. Meer vissen wegen verandert daar niets aan.',
      small: 'Een gemiddelde van vier vissen varieert sterk, maar gemiddeld klopt het. Hier zouden meer vissen helpen.',
      net: 'De steekproef bevat altijd te veel grote vissen, dus elk gemiddelde is te hoog.',
      clumsy: 'Fouten in beide richtingen heffen elkaar gemiddeld op. Ze maken elk gemiddelde minder precies.',
      reply: 'Wie antwoordt, verschilt van wie dat niet doet. Een grotere steekproef herhaalt dezelfde fout.',
      blank: 'Elke waarde is evenveel te hoog, dus elk gemiddelde ook.'
    }
  },
  '2.a': {
    t: 'Eén takje tussen de blaadjes',
    q: 'Je hebt {n} blaadjes gemeten. Een van de waarden is een verkeerd geëtiketteerd takje. Wat is de mediaan?',
    hint: 'Zet de waarden eerst op volgorde. De mediaan is de middelste.',
    ok: 'Op volgorde staat {med} mm in het midden. Het takje van {out} mm trekt het gemiddelde omhoog naar {mean} mm, en de mediaan merkt er niets van.',
    w: {
      mean: 'Dat is het gemiddelde. Het takje van {out} mm heeft het omhooggetrokken.',
      place: 'Je nam het midden van de lijst zoals ze er staat. Zet de waarden eerst op volgorde.'
    }
  },
  '2.b': {
    t: 'Voor één keer met de hand',
    q: 'Wat is de standaardafwijking van deze vier blaadjes?',
    hint: 'Gemiddelde, afwijkingen van het gemiddelde, kwadraten, som. Deel door n − 1 en neem de vierkantswortel.',
    ok: 'Het gemiddelde is {m} mm en de gekwadrateerde afwijkingen tellen op tot {ss}. Gedeeld door n − 1 = 3 geeft dat een variantie van {v} mm², en de wortel daarvan is {sd} mm.',
    w: {
      n: 'Je hebt door 4 gedeeld. Het gemiddelde komt van dezelfde vier blaadjes, dus deel door n − 1 = 3.',
      var: 'Dat is de variantie, in mm². Neem de vierkantswortel om weer in millimeter uit te komen.',
      ss: 'Dat is de som van de kwadraten. Deel door n − 1 en neem de vierkantswortel.'
    }
  },
  '2.c': {
    t: 'Welke samenvatting?',
    q: '{s} Hoe vat je deze gegevens samen?',
    hint: 'Komt er een lange staart, of komen er uitschieters? Die trekken aan het gemiddelde en aan de standaardafwijking.',
    o: { mean: 'Gemiddelde en standaardafwijking', median: 'Mediaan en interkwartielafstand' },
    w: {
      mean: 'Een paar grote waarden zouden het gemiddelde omhoogtrekken, en dan beschrijft het geen typisch geval meer.',
      median: 'Het kan, maar je gooit informatie weg: deze gegevens zijn symmetrisch.'
    },
    s: {
      trees: 'Je mat de hoogte van bomen in een aanplant waar ze allemaal in hetzelfde jaar geplant zijn.',
      seeds: 'Je telde de zaden per vrucht in een wilde populatie. De meeste vruchten bevatten er een paar, sommige heel veel.',
      wound: 'Je noteerde hoeveel dagen het duurde tot een wonde genezen was. Bij een paar patiënten duurde het maanden.',
      leaves: 'Je mat 200 blaadjes, en het histogram is een mooie klok.',
      genes: 'Je mat de expressie van 500 genen. Een handvol daarvan is duizend keer luider dan de rest.',
      scale: 'Je woog hetzelfde staal 40 keer om te weten hoe precies je balans is.'
    },
    ok: {
      trees: 'Bomen van dezelfde leeftijd variëren symmetrisch rond een gemiddelde.',
      seeds: 'Aantallen met een lange staart: de mediaan zegt wat een typische vrucht bevat.',
      wound: 'Wachttijden hebben bijna altijd een staart naar rechts. Die paar maanden zouden het gemiddelde oprekken.',
      leaves: 'Bij een klokvorm vertellen het gemiddelde en de standaardafwijking het hele verhaal.',
      genes: 'Die paar genen zouden het gemiddelde in hun eentje bepalen. Een logaritme zou ook een goed idee zijn.',
      scale: 'Meetfouten gaan beide kanten op, dus de waarden zijn symmetrisch.'
    }
  },
  '2.d': {
    t: 'Lees de staart',
    q: 'Waar verwacht je het gemiddelde in dit histogram?',
    hint: 'Het gemiddelde is het punt waarop het histogram in evenwicht zou zijn.',
    x: 'Gemeten waarde',
    o: { above: 'Boven de mediaan', same: 'Ongeveer gelijk aan de mediaan', below: 'Onder de mediaan' },
    ok: {
      above: 'De staart rechts trekt het gemiddelde omhoog. De mediaan telt alleen hoeveel waarden er aan elke kant liggen.',
      same: 'Zonder staart aan een van beide kanten delen het gemiddelde en de mediaan het midden.',
      below: 'De staart links trekt het gemiddelde omlaag. De mediaan telt alleen hoeveel waarden er aan elke kant liggen.'
    },
    w: {
      above: 'Er is rechts geen lange staart die het gemiddelde omhoog zou kunnen trekken.',
      same: 'Kijk naar beide kanten: één staart is langer dan de andere, en die trekt aan het gemiddelde.',
      below: 'Er is links geen lange staart die het gemiddelde omlaag zou kunnen trekken.'
    }
  },
  '3.a': {
    t: 'Raad de correlatie',
    q: 'Welke correlatie hoort bij deze wolk?',
    hint: 'Eerst de richting, dan hoe dicht de punten een lijn volgen. Hoe steil de lijn is, doet er niet toe.',
    ok: 'r = {r}. Het teken geeft de richting, het getal zegt hoe dicht de punten een lijn volgen.',
    w: {
      sign: 'Kijk naar de richting: stijgt of daalt y als x stijgt?',
      loose: 'De punten volgen een lijn veel dichter dan dat.',
      tight: 'Bij zo’n hoge waarde zouden de punten bijna op een lijn liggen.',
      zero: 'Er zit een richting in deze wolk. Bij r = 0 zou je niet kunnen zeggen of ze stijgt of daalt.'
    }
  },
  '3.b': {
    t: 'Wie zit hierachter?',
    q: '{s} Het ene veroorzaakt het andere niet. Wat zou er achter allebei kunnen zitten?',
    hint: 'Zoek iets dat ze allebei beïnvloedt.',
    o: {
      smoke: 'Roken',
      warm: 'Warm weer',
      age: 'Leeftijd',
      rural: 'Hoe landelijk een streek is',
      size: 'De omvang van de gebeurtenis',
      ill: 'Hoe ziek de patiënten waren'
    },
    w: {
      smoke: 'Zou roken deze twee allebei veranderen?',
      warm: 'Zou het weer deze twee allebei veranderen?',
      age: 'Zou leeftijd deze twee allebei veranderen?',
      rural: 'Zou het voor deze twee allebei uitmaken of ze op het platteland gebeuren?',
      size: 'Welke gebeurtenis zou dat zijn?',
      ill: 'Welke patiënten zouden dat zijn?'
    },
    s: {
      coffee: 'Mensen die veel koffie drinken, krijgen vaker longkanker.',
      ice: 'In weken waarin er veel ijs verkocht wordt, verdrinken er meer mensen.',
      shoes: 'Kinderen met grotere voeten lezen beter.',
      storks: 'Streken met meer ooievaars hebben meer geboorten.',
      fire: 'Hoe meer brandweerlieden er naar een brand komen, hoe groter de schade.',
      drug: 'Patiënten die het nieuwe geneesmiddel kregen, stierven vaker dan de andere.'
    },
    ok: {
      coffee: 'Rokers dronken meer koffie. Vergelijk binnen de rokers en binnen de niet-rokers, en de samenhang verdwijnt bijna.',
      ice: 'Op warme dagen eten mensen ijs en gaan ze zwemmen.',
      shoes: 'Oudere kinderen hebben grotere voeten, en ze zijn langer naar school geweest.',
      storks: 'Op het platteland zijn er meer ooievaars, en zijn de gezinnen groter.',
      fire: 'Een grote brand brengt veel brandweerlieden op de been en richt veel schade aan.',
      drug: 'Artsen gaven het geneesmiddel aan wie er het slechtst aan toe was. Daarom test je geneesmiddelen door te loten.'
    }
  },
  '3.c': {
    t: 'Wanneer mag je “doordat” zeggen?',
    q: '{s} Wat zou je toelaten te zeggen dat {x} de oorzaak is van {y}?',
    hint: 'Welke van deze zorgt ervoor dat er verder niets systematisch verschilt tussen de groepen?',
    s: {
      coral: 'Riffen met meer levend koraal hebben meer soorten vissen.',
      coralx: 'de koraalbedekking',
      coraly: 'het aantal soorten',
      nitrogen: 'Planten met meer stikstof in hun bladeren groeien sneller.',
      nitrogenx: 'stikstof',
      nitrogeny: 'de groei',
      sleep: 'Muizen die langer slapen, leren sneller.',
      sleepx: 'slaap',
      sleepy: 'het leren'
    },
    o: {
      assign: 'Loten wie er meer van krijgt, en dan het verschil meten',
      more: 'Veel meer gevallen waarnemen',
      adjust: 'Corrigeren voor alle andere variabelen die je gemeten hebt',
      precise: 'Allebei met betere instrumenten meten'
    },
    ok: 'Als het lot beslist, is al het andere gelijk over de groepen verspreid, ook wat je nooit bedacht hebt. Dan blijven alleen het toeval en {x} over.',
    w: {
      more: 'Meer gevallen maken de correlatie zekerder, niet de verklaring ervan.',
      adjust: 'Dat helpt, maar alleen voor wat je gemeten hebt. Waar je niet aan dacht, blijft erin.',
      precise: 'Je zou de correlatie preciezer kennen, en nog altijd niet weten waar ze vandaan komt.'
    }
  },
  '4.a': {
    t: 'Bouw het interval',
    q: 'Je woog {n} vissen: een gemiddelde van {m} g en een standaardafwijking van {sd} g. Wat is de bovengrens van het 95%-betrouwbaarheidsinterval? (Gebruik 2 als factor.)',
    hint: 'Eerst de standaardfout, SD / √n. Het interval loopt van twee daarvan onder het gemiddelde tot twee erboven.',
    ok: 'De standaardfout is {sd} / √{n} = {se} g. Het interval loopt van {low} tot {up} g.',
    w: {
      sd: 'Je gebruikte de standaardafwijking. Die beschrijft de vissen; voor het gemiddelde heb je de standaardfout nodig.',
      low: 'Dat is de ondergrens.',
      once: 'Je telde één standaardfout op. Voor 95% heb je er ongeveer twee nodig.',
      half: 'Dat is de halve breedte van het interval. Tel ze op bij het gemiddelde.'
    }
  },
  '4.b': {
    t: 'Zeg het juist',
    q: 'Met meststof worden planten hoger: het 95%-betrouwbaarheidsinterval voor het verschil loopt van {lo} tot {hi} cm. Welke zin klopt?',
    hint: 'De 95% hoort bij de methode die intervallen maakt, niet bij dit ene interval.',
    o: {
      method: 'Deze methode vangt het echte verschil in 95% van alle studies',
      prob: 'Er is 95% kans dat het echte verschil tussen {lo} en {hi} cm ligt',
      plants: '95% van de planten wordt tussen {lo} en {hi} cm hoger',
      repeat: 'In 95% van nieuwe studies zal het verschil tussen {lo} en {hi} cm liggen'
    },
    ok: 'Het echte verschil ligt vast en springt niet heen en weer. Wat van studie tot studie verandert, is het interval, en 95% van die intervallen bevat de waarheid.',
    w: {
      prob: 'Verleidelijk, en bijna iedereen zegt het. Maar het echte verschil is een vast getal: het ligt in dit interval, of het ligt er niet in.',
      plants: 'Het interval gaat over het gemiddelde verschil, niet over losse planten. Die variëren veel meer.',
      repeat: 'Een nieuwe studie heeft ook haar eigen fout, dus haar resultaat valt vaker dan dat buiten dit interval.'
    }
  },
  '4.c': {
    t: 'Echt, en ook relevant?',
    q: 'Een verschil van {m} cm of meer zou in de praktijk van belang zijn. Het 95%-interval loopt van {a} tot {b} cm. Wat besluit je?',
    hint: 'Vergelijk het interval met twee waarden: met nul, en met {m} cm.',
    x: 'Verschil (cm)',
    rel: 'relevant',
    o: {
      big: 'Er is een verschil, en het is groot genoeg om ertoe te doen',
      small: 'Er is een verschil, maar het is te klein om ertoe te doen',
      open: 'We weten het nog niet: er zijn meer gegevens nodig',
      none: 'Als er een verschil is, is het te klein om ertoe te doen'
    },
    ok: {
      big: 'Het hele interval ligt boven {m} cm. Zelfs de laagste waarde zou ertoe doen.',
      small: 'Het interval sluit nul uit, dus het verschil is significant. Maar het blijft onder {m} cm: echt en onbelangrijk.',
      open: 'Nul is nog mogelijk, en een relevant verschil ook. “Niet significant” is niet hetzelfde als “geen effect”.',
      none: 'Nul is mogelijk, en alles voorbij {m} cm is uitgesloten. Zo toon je aan dat iets er niet toe doet.'
    },
    w: {
      big: 'Ligt het hele interval boven {m} cm?',
      small: 'Voor dit besluit moet nul buiten het interval liggen, en {m} cm erboven.',
      open: 'Het interval sluit wel degelijk een van de twee uit: nul, of een relevant verschil.',
      none: 'Voor dit besluit moet nul in het interval liggen, en {m} cm erbuiten.'
    }
  },
  '4.d': {
    t: 'Half zo groot effect',
    q: 'Om een verschil van {d} cm te vinden (SD {sd} cm, power 80%) heb je {n} planten per groep nodig. Hoeveel heb je er ongeveer nodig voor een verschil van {h} cm?',
    hint: 'De steekproefgrootte hangt af van het kwadraat van het effect.',
    ok: 'Ongeveer vier keer zoveel: {n4} per groep. Een half zo groot effect kost vier keer zoveel planten, en daarom zijn kleine effecten zo duur.',
    w: {
      twice: 'Verdubbelen is niet genoeg. Het effect telt in het kwadraat.',
      half: 'Een kleiner effect is moeilijker te vinden, dus je hebt meer planten nodig.',
      same: 'Met hetzelfde aantal zou je power ver onder 80% zakken.'
    }
  },
  '5.a': {
    t: 'Noem de test',
    q: '{s} Welke methode kies je?',
    hint: 'Een vergelijking, een verband, of aantallen in categorieën? Hoeveel groepen? En komen de waarden van dezelfde individuen?',
    s: {
      wings: 'Je vergelijkt de vleugellengte van 20 mannelijke en 20 vrouwelijke mussen. De waarden zien er normaal uit.',
      patients: 'Je meet een enzym bij tien patiënten, voor en na een behandeling. De veranderingen zien er normaal uit.',
      temps: 'Je houdt 60 larven bij elk van drie temperaturen en telt hoeveel er overleven.',
      soil: 'Je wilt weten hoeveel hoger planten worden voor elke gram stikstof extra in de bodem.',
      mites: 'Je telt mijten op 14 kippen van de ene boerderij en 14 van een andere. Een paar kippen zitten er vol mee.',
      diets: 'Je geeft vier groepen van 15 vissen vier verschillende diëten en vergelijkt hun groei. De waarden zien er normaal uit.',
      larvae: 'Je vergelijkt het gewicht van larven op drie waardplanten, tien per plant. In elke groep zitten een paar reuzen.',
      sides: 'Je behandelt het linkerblad van 16 planten met een hormoon, en het rechterblad van dezelfde planten met water. De verschillen zien er normaal uit.',
      moss: 'Je noteert voor 120 bomen of er mos op groeit, en of ze in een vallei staan of op een helling.',
      width: 'Je vergelijkt de schelpbreedte van 25 mosselen uit de haven met 25 uit open zee. De waarden zien er normaal uit.'
    },
    ok: {
      wings: 'Twee aparte groepen met een ongeveer normale meting: de t-toets voor twee steekproeven.',
      patients: 'Twee keer dezelfde tien patiënten: de gepaarde t-toets, op de veranderingen.',
      temps: 'Je telt larven in categorieën (levend of dood, drie temperaturen): de chi-kwadraattoets.',
      soil: '“Hoeveel hoger” vraagt naar een helling: regressie.',
      mites: 'Twee groepen met een paar extreme aantallen: de Mann-Whitney-toets op de rangen. (Een model voor aantallen zou je nog meer vertellen.)',
      diets: 'Vier groepen met een normale meting: ANOVA, en Tukey om te vinden welke diëten verschillen.',
      larvae: 'Drie groepen met uitschieters: de Kruskal-Wallis-toets, gevolgd door gecorrigeerde paren.',
      sides: 'Beide bladeren hangen aan dezelfde plant, dus ze vormen een paar: de gepaarde t-toets.',
      moss: 'Twee categorieën, geteld per boom: de chi-kwadraattoets.',
      width: 'Twee aparte groepen met een ongeveer normale meting: de t-toets voor twee steekproeven.'
    },
    w: {
      T: 'Die toets vergelijkt de gemiddelden van twee aparte groepen met ongeveer normale waarden.',
      PT: 'Die toets heeft paren nodig: hetzelfde individu, twee keer gemeten.',
      MW: 'Die toets vergelijkt twee aparte groepen via hun rangen, voor scheve gegevens.',
      ANOVA: 'Dat is voor drie of meer groepen met ongeveer normale metingen.',
      KW: 'Dat is voor drie of meer groepen met scheve gegevens of uitschieters.',
      CHI: 'Die toets heeft aantallen in categorieën nodig, geen metingen.',
      REG: 'Dat is voor hoe de ene gemeten variabele met de andere verandert.',
      PEARSON: 'Dat zegt je hoe sterk twee gemeten variabelen samengaan, en verder niets.'
    }
  },
  '5.b': {
    t: 'Hoeveel zijn het er echt?',
    q: '{s}: {c} stuks, met telkens {f} metingen. Het artikel vermeldt n = {t}. Hoeveel onafhankelijke individuen zijn er?',
    hint: 'Hoeveel hadden er anders kunnen uitvallen, onafhankelijk van elkaar?',
    s: { coral: 'Een studie over koraalgroei volgde kolonies', leaves: 'Een studie over bladschade bekeek eiken', cells: 'Een studie over celgrootte gebruikte muizen' },
    ok: 'n = {c}. Metingen aan hetzelfde individu lijken op elkaar. Ze maken de waarde ervan preciezer, maar voegen geen individuen toe.',
    w: { all: 'Dat zegt het artikel. Maar metingen aan hetzelfde individu zijn niet onafhankelijk.', per: 'Dat is het aantal metingen aan elk individu.' }
  },
  '5.c': {
    t: 'Te mooi om waar te zijn',
    q: 'Iemand telt {f} bijna identieke metingen per dier als {f} dieren. Met welke factor is de standaardfout te klein?',
    hint: 'De standaardfout bevat de vierkantswortel van n.',
    ok: 'Met √{f} = {r}. De intervallen worden {r} keer te smal, en p-waarden worden veel te klein.',
    w: { f: 'n is {f} keer te groot, maar de standaardfout bevat de vierkantswortel ervan.', half: 'Niet de helft: de vierkantswortel.' }
  },
  '5.d': {
    t: 'Wat zou je verwachten?',
    q: 'Je vond {a} paarse bloemen in de zon. Hoeveel zou je er daar verwachten als kleur en standplaats niets met elkaar te maken hadden?',
    hint: 'Rijtotaal × kolomtotaal / algemeen totaal.',
    c0: 'paars',
    c1: 'wit',
    r0: 'zonnig',
    r1: 'schaduw',
    tot: 'totaal',
    ok: '{r1} × {c1} / {N} = {e}. De chi-kwadraattoets telt op hoe ver alle cellen van zulke verwachtingen af liggen.',
    w: { seen: 'Dat is wat je vond. Wat zou je zonder samenhang verwachten?', quarter: 'Dat zou kloppen als beide rijen en beide kolommen hetzelfde totaal hadden.' }
  },
  '6.a': {
    t: 'Voorspel',
    q: 'Voor een vissoort: eieren = {a} + {b} × lengte (cm). Hoeveel eieren verwacht je van een vis van {x} cm?',
    hint: 'Vul de lengte in, en vergeet het intercept niet.',
    ok: '{a} + {b} × {x} = {y} eieren, gemiddeld voor vissen van die lengte.',
    w: { noint: 'Je liet het intercept van {a} weg.', plus: 'Let op het teken van het intercept.' }
  },
  '6.b': {
    t: 'Wat de helling zegt',
    q: 'Voor een vissoort: eieren = {a} + {b} × lengte (cm). Hoeveel meer eieren verwacht je van een vis van {z} cm dan van een van {x} cm?',
    hint: 'De helling is het verschil per centimeter. Het intercept valt weg.',
    ok: '{d} cm × {b} eieren per cm = {y} eieren meer.',
    w: { one: 'Dat is het verschil voor één centimeter.', whole: 'Dat is het aantal voor de grotere vis zelf, niet het verschil.' }
  },
  '6.c': {
    t: 'Lees de residuen',
    q: 'Je hebt een rechte lijn aangepast. Wat vertellen de residuen je?',
    hint: 'Zoek een vorm: buigt de wolk, of wordt ze breder?',
    o: { fine: 'Er valt niets op: de lijn volstaat', curve: 'Het verband is geen rechte lijn', fan: 'De spreiding is niet overal gelijk' },
    ok: {
      fine: 'Een wolk zonder vorm, overal even breed. Daar hoop je op.',
      curve: 'De residuen zijn positief aan beide uiteinden en negatief in het midden: de lijn mist een bocht.',
      fan: 'De wolk gaat open als een waaier. De lijn kan kloppen, maar haar intervallen niet. Een logaritme helpt vaak.'
    },
    w: {
      fine: 'Er zit een vorm in deze wolk. Volg ze van links naar rechts.',
      curve: 'De wolk buigt niet: haar midden blijft bij nul.',
      fan: 'De wolk is links en rechts ongeveer even breed.'
    }
  },
  '6.d': {
    t: 'Terug vanaf de absorbantie',
    q: 'Je ijklijn is: absorbantie = {b0} + {b1} × concentratie. Je onbekende staal geeft {A}. Wat is de concentratie?',
    hint: 'Draai de vergelijking om: trek het intercept af, en deel door de helling.',
    ok: '({A} − {b0}) / {b1} = {c} mg/ml. Dit geldt alleen binnen het bereik van je standaarden.',
    w: { blank: 'Je vergat de blanco af te trekken, het intercept van {b0}.', forward: 'Je vulde de absorbantie in als concentratie. Draai de vergelijking om.' }
  },
  '7.a': {
    t: 'Tel de spoken',
    q: 'Je test {m} genen op het 5%-niveau. In werkelijkheid doet er geen enkel iets. Hoeveel significante resultaten verwacht je?',
    hint: 'Elke test geeft in 5% van de gevallen vals alarm.',
    ok: '5% van {m} is {e}. Ze zijn allemaal vals, en ze zien er allemaal uit als ontdekkingen.',
    w: {
      none: 'Was dat maar waar. Elke test geeft in 5% van de gevallen vals alarm.',
      one: 'Eén is veel te optimistisch bij zoveel tests.',
      right: 'Dat zijn de tests die terecht stil blijven.'
    }
  },
  '7.b': {
    t: 'Minstens één',
    q: 'Je doet {m} onafhankelijke tests op het 5%-niveau, en er is niets aan de hand. Hoe groot is de kans op minstens één vals alarm?',
    hint: 'Bereken eerst de kans dat ze allemaal stil blijven: 0,95 tot de macht {m}.',
    ok: 'De kans dat ze alle {m} stil blijven, is 0,95 tot de macht {m}, of {none}%. De kans op minstens één vals alarm is dus {p}%.',
    w: {
      sum: 'Je hebt de kansen opgeteld. Dat komt bij een paar tests in de buurt, en kan bij veel tests boven 100% uitkomen.',
      five: 'Dat is de kans voor één test.',
      none: 'Dat is de kans op helemaal geen vals alarm.'
    }
  },
  '7.c': {
    t: 'Streng',
    q: 'Je deed {m} tests, met deze p-waarden. Hoeveel blijven er significant na de correctie van Bonferroni (totaal niveau 5%)?',
    hint: 'Deel 0,05 door het aantal tests, en vergelijk elke p-waarde daarmee.',
    ok: 'De grens is 0,05 / {m} = {lim}. Aantal p-waarden eronder: {b}.',
    w: { raw: 'Dat is het aantal onder 0,05, zonder enige correctie.' }
  },
  '7.d': {
    t: 'Een lijst met een paar fouten',
    q: 'Je deed {m} tests, met deze p-waarden, op volgorde. Hoeveel blijven er over met de methode van Benjamini en Hochberg (false discovery rate 5%)?',
    hint: 'Vergelijk de eerste p-waarde met 0,005, de tweede met 0,010, de derde met 0,015, enzovoort. Zoek de laatste die onder haar grens blijft. Alles tot daar telt.',
    ok: 'Nummer {h} in de lijst is de laatste onder haar grens ({at} tegenover {lim}). Dus blijven de eerste {h} over: meer dan met Bonferroni, omdat je aanvaardt dat ongeveer 5% van je lijst fout kan zijn.',
    w: { raw: 'Dat is het aantal onder 0,05, zonder enige correctie.', bonf: 'Dat is wat Bonferroni overlaat. Deze methode is minder streng.' }
  },
  '7.e': {
    t: 'Wat ging hier mis?',
    q: '{s} Welke valkuil is dit?',
    hint: 'Gaat het over wat er gerapporteerd is, wanneer het idee kwam, hoe de grafiek eruitziet, wanneer de studie stopte, of wat “niet significant” betekent?',
    o: {
      select: 'Alleen rapporteren wat werkte',
      hark: 'Een idee uit de gegevens voorstellen alsof het er eerst was',
      axis: 'Een grafiek die overdrijft',
      absence: '“Niet significant” opvatten als “geen effect”',
      peek: 'Onderweg testen en op een goed moment stoppen'
    },
    s: {
      three: 'Een artikel rapporteert drie significante variabelen. De bijlage vermeldt dat er vijftien gemeten zijn.',
      story: 'Terwijl je door de gegevens bladert, merk je dat alleen de vrouwtjes reageren. In het artikel schrijf je: “We verwachtten dat vrouwtjes zouden reageren.”',
      bar: 'Een staafdiagram begint bij 98 in plaats van bij 0, en de ene staaf lijkt drie keer zo hoog als de andere.',
      none: '“Het geneesmiddel heeft geen effect op de bloeddruk (p = 0,40, zes dieren per groep).”',
      dual: 'Twee lijnen in één grafiek lopen netjes samen. Elk heeft een eigen as, gekozen tot het er goed uitzag.',
      stop: 'Je test na 10, 15 en 20 dieren, en je stopt zodra p onder 0,05 zakt.',
      group: 'Uit de hele studie kwam niets, maar wel bij rokers boven de zestig. De inleiding gaat nu over rokers boven de zestig.',
      six: '“Beide populaties zijn identiek, want het verschil was niet significant (n = 8).”'
    },
    ok: {
      three: 'Met vijftien variabelen is één vals alarm waarschijnlijker dan geen. Rapporteer ze alle vijftien, en corrigeer ervoor.',
      story: 'De gegevens gaven je het idee, dus ze kunnen het niet ook nog testen. Noem het verkennend, en test het op nieuwe dieren.',
      bar: 'Staven lees je aan hun lengte af, dus ze beginnen bij nul.',
      none: 'Zes dieren per groep kunnen een groot effect missen. Geef het interval: het toont wat er nog mogelijk is.',
      dual: 'Met twee assen kun je alles laten samenlopen. Maak twee grafieken, of zet de ene variabele uit tegen de andere.',
      stop: 'Elke keer kijken is een nieuwe kans op vals alarm. Leg het aantal dieren vooraf vast.',
      group: 'Als je lang genoeg zoekt, geeft er altijd wel een subgroep iets. Het is een idee voor een volgende studie.',
      six: 'Met acht per groep vind je alleen grote verschillen. Het interval toont hoe groot een verschil nog kan zijn.'
    },
    w: {
      select: 'Hier is niets uit het rapport weggelaten.',
      hark: 'Het probleem is niet wanneer het idee kwam.',
      axis: 'Er is hier niets mis met een grafiek.',
      absence: 'Niemand besluit hier dat er geen effect is.',
      peek: 'Er staat niet dat ze onderweg getest hebben.'
    }
  },
  '8.a': {
    t: 'Wat nu?',
    q: '{s} Wat is je volgende stap?',
    hint: 'Vraag, opzet, kijken, controleren, testen, interpreteren, vertellen.',
    o: {
      hyp: 'Er een hypothese van maken die je kunt testen',
      design: 'De opzet en het aantal individuen bepalen',
      look: 'De gegevens tekenen',
      assume: 'De voorwaarden van de test controleren',
      interpret: 'Kijken naar de grootte van het effect en het interval',
      report: 'Opschrijven wat je vond, ook wat onzeker blijft'
    },
    s: {
      idea: 'Je hebt het gevoel dat deze meststof “iets doet”.',
      hyp: 'Je verwacht dat de gemiddelde hoogte verschilt tussen bemeste planten en controles.',
      data: 'De laatste plant is gemeten, en de tabel is volledig.',
      looked: 'Je hebt je gegevens getekend, en je weet welke test je gepland had.',
      test: 'De test geeft p = 0,003.',
      result: 'Je weet hoe groot het verschil is, hoe onzeker het is, en of het er voor een teler toe doet.'
    },
    ok: {
      idea: 'Welke variabele, bij welke planten, vergeleken met wat? Zonder dat kun je niets opzetten.',
      hyp: 'Hoeveel planten, hoe wijs je de behandelingen toe, wat is de onafhankelijke eenheid? Dit is het laatste moment waarop je dat nog kunt veranderen.',
      data: 'Kijk eerst: typfouten, uitschieters, scheefheid. Een test ziet daar niets van.',
      looked: 'Laten de residuen het toe? Controleer je pas na de p-waarde, dan kom je in de verleiding.',
      test: 'p zegt je dat toeval een onwaarschijnlijke verklaring is. Het zegt niet of het verschil ertoe doet.',
      result: 'Effect, interval, opzet, en wat je niet vond. En voeg de gegevens en de code erbij.'
    },
    w: {
      hyp: 'Dat heb je al, of dat had je al lang moeten hebben.',
      design: 'Dat komt voor de eerste meting, en na de hypothese.',
      look: 'Er valt nog niets te tekenen, of je hebt het al gedaan.',
      assume: 'Dat komt tussen het kijken naar de gegevens en het lezen van de p-waarde.',
      interpret: 'Daarvoor heb je eerst een resultaat nodig.',
      report: 'Zover ben je nog niet.'
    }
  },
  '8.b': {
    t: 'Hoe groot is het?',
    q: 'De controles wegen gemiddeld {c} g, de behandelde planten {t} g. Hoeveel procent zwaarder zijn de behandelde planten?',
    hint: 'Deel het verschil door het gemiddelde van de controles.',
    ok: 'Het verschil is {d} g, en {d} / {c} = {q}%. Daar kan een teler meer mee dan met een p-waarde.',
    w: {
      diff: 'Dat is het verschil in gram. Vergelijk het met de controles.',
      other: 'Je deelde door de behandelde planten. De controles zijn de referentie.',
      ratio: 'Dat is hun gewicht als percentage van de controles. Hoeveel komt erbij?'
    }
  },
  '8.c': {
    t: 'De eerlijke zin',
    q: 'Met {n} planten per groep vind je een verschil van {m} g (95%-interval {lo} tot {hi} g, p = {p}). Wat schrijf je?',
    hint: 'Welke waarden zijn volgens het interval nog mogelijk?',
    o: {
      open: 'We konden geen verschil aantonen; alles tussen {lo} en {hi} g is nog mogelijk',
      none: 'De behandeling heeft geen effect',
      trend: 'Er is een duidelijke trend naar een effect',
      same: 'De twee groepen zijn gelijk (p = {p})'
    },
    ok: 'Je zegt wat je vond en wat mogelijk blijft. De lezer ziet dat deze kleine studie het niet kon beslissen.',
    w: {
      none: 'Het interval bevat ook aanzienlijke effecten. Die heb je niet uitgesloten.',
      trend: 'Een p-waarde van {p} geeft het toeval de hele tijd. Hier zit geen trend in.',
      same: 'Een hoge p-waarde bewijst geen gelijkheid. Ze zegt alleen dat je geen verschil kon aantonen.'
    }
  },
  '9.a': {
    t: 'Vind de LD50',
    q: 'Voor cellen onder een gif: log-odds van overleven = {b0} − {b1} × dosis (mg/l). Bij welke dosis overleeft de helft?',
    unit: 'mg/l',
    hint: 'Bij een kans van een half zijn de odds 1 en de log-odds 0. Voor welke dosis geeft de vergelijking nul?',
    ok: '{b0} − {b1} × dosis = 0, dus de dosis is {b0} / {b1} = {x} mg/l.',
    w: {
      sign: 'Juiste grootte, verkeerd teken: een dosis kan niet negatief zijn.',
      turned: 'Je hebt omgekeerd gedeeld.',
      int: 'Dat is het intercept: de log-odds bij dosis nul.'
    }
  },
  '9.b': {
    t: 'Van log-odds naar kans',
    q: 'Voor cellen onder een gif: log-odds van overleven = {b0} − {b1} × dosis. Hoe groot is de kans om te overleven bij dosis {d}? (Tussen 0 en 1.)',
    hint: 'Eerst de log-odds e. Dan is de kans 1 / (1 + exp(−e)).',
    ok: 'De log-odds zijn {e}, de odds zijn exp({e}) = {o}, en de kans is odds / (1 + odds) = {p}. In R: type = "response".',
    w: {
      log: 'Dat zijn de log-odds. Dat geeft predict() je ook als je type = "response" vergeet.',
      odds: 'Dat zijn de odds. Deel ze door 1 + odds.',
      pct: 'Juist, maar als percentage. Geef het als een getal tussen 0 en 1.'
    }
  },
  '9.c': {
    t: 'Zoveel keer zoveel',
    q: 'In een poissonregressie is de coëfficiënt voor het mutageen {b}. Met hoeveel procent stijgt het aantal mutaties?',
    hint: 'De coëfficiënt is een logaritme. Hoeveel is exp({b})?',
    ok: 'exp({b}) = {r}: {r} keer zoveel mutaties, dus {q}% meer.',
    w: {
      raw: 'Je las de coëfficiënt als een percentage. Hij staat op een logaritmische schaal.',
      ratio: 'Dat is het nieuwe aantal als percentage van het oude. Hoeveel komt erbij?',
      plain: 'Dat is de rate ratio. Hoeveel procent komt er dus bij?'
    }
  },
  '9.d': {
    t: 'Welke familie?',
    q: '{s} Welk model kies je?',
    hint: 'Ja of nee, een aantal, of een meting? En als het een aantal is: varieert het meer dan zijn gemiddelde?',
    o: { bin: 'Binomiaal (logistische regressie)', pois: 'Poisson', nb: 'Negatief binomiaal', gauss: 'Normaal (gewone regressie)' },
    s: {
      eggs: 'Je noteert hoeveel eieren er in elk legsel uitkomen.',
      plate: 'Je telt de kolonies op platen uit één goed gemengde suspensie. De variantie is gelijk aan het gemiddelde.',
      site: 'Je noteert op 80 plaatsen of een keversoort er voorkomt.',
      reads: 'Je telt de sequencing reads per gen bij verschillende dieren. De variantie is tien keer het gemiddelde.',
      mass: 'Je weegt kiemplanten bij verschillende temperaturen, en de residuen zien er normaal uit.',
      lice: 'Je telt de luizen per vis. De meeste hebben er geen, een paar hebben er vijftig.',
      decay: 'Je telt de tikken van een radioactieve bron per minuut, op verschillende afstanden.',
      enzyme: 'Je meet de snelheid van een enzym bij verschillende pH-waarden, met overal dezelfde spreiding.'
    },
    ok: {
      eggs: 'Zoveel op zoveel: binomiaal, met uitgekomen en niet uitgekomen.',
      plate: 'Aantallen onafhankelijke gebeurtenissen, met een variantie gelijk aan het gemiddelde: poisson.',
      site: 'Aanwezig of afwezig is ja of nee: binomiaal.',
      reads: 'Aantallen die veel meer variëren dan hun gemiddelde: negatief binomiaal. Poisson zou overal “effecten” vinden.',
      mass: 'Een meting met normale residuen: gewone regressie.',
      lice: 'Parasieten zitten samen op een paar gastheren. Zulke aantallen hebben de negatief binomiale nodig.',
      decay: 'Tikken komen onafhankelijk van elkaar: poisson.',
      enzyme: 'Een meting met gelijke spreiding: gewone regressie, met een kromme als het nodig is.'
    },
    w: {
      bin: 'Dat is voor ja of nee, of voor zoveel op zoveel.',
      pois: 'Dat is voor aantallen met een variantie die ongeveer gelijk is aan hun gemiddelde.',
      nb: 'Dat is voor aantallen die meer variëren dan hun gemiddelde.',
      gauss: 'Dat is voor metingen met normale residuen en een gelijke spreiding.'
    }
  },
  '10.a': {
    t: 'Vind de echte n',
    q: 'Je vergelijkt twee condities, met {b} muizen elk. Je meet {k} genen, en je meet elk staal {t} keer. Dat geeft {tot} waarden. Voor één gen: hoe groot is n per conditie?',
    hint: 'Wat kreeg de behandeling onafhankelijk?',
    ok: 'n = {b} muizen. Neem eerst het gemiddelde van de {t} technische metingen. De andere genen zijn andere vragen, geen extra muizen.',
    w: {
      tech: 'Je telde de technische metingen. Die tonen hoe precies het toestel is, niet hoeveel muizen verschillen.',
      all: 'Dat is het aantal waarden in de tabel.',
      both: 'Dat is het totale aantal muizen. Hoeveel zijn het er per conditie?',
      half: 'Dat zijn alle waarden van één conditie, voor alle genen en met alle technische metingen.'
    }
  },
  '10.b': {
    t: 'Drie runs',
    q: 'Je hebt {t} behandelde stalen en {t} controles, en de sequencer kan er {n} per run aan. Welke indeling is de beste?',
    hint: 'Als één run hogere waarden geeft dan een andere, kun je de behandelingen dan nog vergelijken?',
    run: 'Run {i}: {a} behandeld, {b} controle.',
    ok: 'Elke run bevat evenveel van beide. Wijkt een run af, dan wijken behandelde stalen en controles samen af, en blijft de vergelijking eerlijk.',
    w: {
      split: 'Geeft de eerste run hogere waarden, dan zie je dat aan voor een effect van de behandeling.',
      slope: 'Beter dan aparte runs, maar de runs verschillen nog in hun aandeel behandelde stalen. Het kan zonder dat.',
      first: 'De eerste run bevat alleen behandelde stalen. Daar kun je de run niet van de behandeling onderscheiden.'
    }
  },
  '10.c': {
    t: 'Hoeveel hangt het ervan af?',
    q: 'Hoeveel groter is het effect van het geneesmiddel bij de mutant dan bij het wildtype?',
    hint: 'Bereken eerst het effect van het geneesmiddel in elke rij, en dan het verschil tussen de twee effecten.',
    c0: 'controle',
    c1: 'geneesmiddel',
    r0: 'wildtype',
    r1: 'mutant',
    cap: 'Gemiddelde respons',
    ok: 'Bij het wildtype voegt het geneesmiddel {d1} toe, bij de mutant {d2}. De interactie is {d2} − {d1} = {i}: de lijnen in een grafiek zouden niet evenwijdig zijn.',
    w: {
      main: 'Dat is het gemiddelde effect van het geneesmiddel. Het verbergt dat de twee genotypes verschillend reageren.',
      second: 'Dat is het effect bij de mutant zelf. Vergelijk het met het effect bij het wildtype.',
      first: 'Dat is het effect bij het wildtype.',
      sign: 'Juiste grootte, maar draai de aftrekking om: mutant min wildtype.'
    }
  },
  '10.d': {
    t: 'Wat heb je hier nodig?',
    q: '{s} Wat lost dit op?',
    hint: 'Bekende verschillen, onbekende verschillen, te weinig individuen, of een waarnemer die te veel weet?',
    o: {
      random: 'Loten wie wat krijgt',
      block: 'Blokken gebruiken: elke behandeling binnen elke groep',
      repl: 'Meer onafhankelijke individuen',
      blind: 'De waarnemer niet laten weten welke behandeling het is'
    },
    s: {
      days: 'Je kunt maar acht platen per dag verwerken, en je weet dat dagen verschillen.',
      litter: 'Je muizen komen uit vijf nesten, en nestgenoten lijken op elkaar.',
      order: 'De eerste tien muizen die je vangt, zouden de controles worden. Dat kunnen best de traagste zijn.',
      bench: 'Je potten staan op een tafel, en je vermoedt dat niet elke plek evenveel licht krijgt, maar je weet niet waar.',
      mouse: 'Je mat één behandelde muis en één controlemuis elk honderd keer.',
      plate: 'Je nam 24 stalen uit dezelfde kolf.',
      judge: 'Je beoordeelt op het oog hoe erg de bladeren beschadigd zijn, en je hoopt dat de behandeling werkt.',
      score: 'De student die het gedrag beoordeelt, gaf ook de injecties.'
    },
    ok: {
      days: 'Doe elke behandeling op elke dag. Dan kun je de verschillen tussen dagen uit de vergelijking halen.',
      litter: 'Geef elke behandeling aan muizen uit elk nest. Het nest is dan een blok.',
      order: 'Laat sample() beslissen, niet de volgorde waarin je ze vangt.',
      bench: 'Je kunt geen blokken maken voor iets dat je niet kent. Het lot verspreidt het over de behandelingen.',
      mouse: 'Honderd metingen aan één muis blijven één muis.',
      plate: 'De kolf is het individu. Kweek meer kolven.',
      judge: 'Zonder het te willen zie je wat je hoopt. Geef de bladeren een code, en laat die pas achteraf breken.',
      score: 'Laat iemand anders beoordelen, of verberg de behandeling.'
    },
    w: {
      random: 'Dat moet je altijd doen, maar het lost dit probleem niet op.',
      block: 'Voor blokken heb je een bekende bron van verschillen nodig, met meerdere behandelingen binnen elk blok.',
      repl: 'Meer individuen zouden deze fout niet wegnemen.',
      blind: 'Niemands oordeel speelt hier een rol.'
    }
  },
  '11.a': {
    t: 'Hoeveel assen?',
    q: 'Hoeveel componenten heb je nodig om minstens {t}% van de variantie te houden?',
    y: 'Aandeel in de variantie',
    hint: 'Tel de aandelen van links op tot je {t}% bereikt.',
    ok: '{k} componenten samen tonen {c}%. Met één minder zou je {before}% hebben.',
    w: { less: 'Dat is nog niet genoeg: {before}%.', all: 'Dat zijn ze allemaal, 100%. Je kunt met minder toe.' }
  },
  '11.b': {
    t: 'Wat volgt PC1?',
    q: 'Elk punt is een staal. Wat scheidt ze langs de horizontale as?',
    key: 'Blauw: controle. Oranje: behandeld. Cirkels: batch 1. Vierkanten: batch 2.',
    hint: 'Vergelijk links en rechts: zie je een verschil in kleur of in vorm?',
    o: { group: 'De behandeling', batch: 'De batch', none: 'Geen van beide' },
    ok: {
      group: 'Blauw en oranje liggen uit elkaar, en cirkels en vierkanten zijn gemengd. Daar hoop je op.',
      batch: 'Cirkels en vierkanten liggen uit elkaar, en de kleuren zijn gemengd. Het grootste verschil in je gegevens komt van het labo, niet van de behandeling.',
      none: 'Kleuren en vormen zijn gemengd. PC1 toont de meeste variatie, en dat hoeft niet de variatie te zijn die je zoekt.'
    },
    w: {
      group: 'Blauw en oranje liggen aan beide kanten.',
      batch: 'Cirkels en vierkanten liggen aan beide kanten.',
      none: 'Kijk nog eens: er is een duidelijk verschil tussen links en rechts.'
    }
  },
  '11.c': {
    t: 'Aandeel in de variantie',
    q: 'Dit zijn de standaardafwijkingen langs de componenten. Hoeveel van de variantie toont PC1?',
    hint: 'Varianties mag je optellen, standaardafwijkingen niet. Kwadrateer eerst.',
    ok: '{a}² / ({sum}) = {sq} / {t} = {q}%.',
    w: { sd: 'Je vergeleek de standaardafwijkingen. Kwadrateer ze eerst, dan krijg je varianties.' }
  },
  '12.a': {
    t: 'Ruim hem op',
    q: 'Deze tabel bevat {r} planten, met één kolom per week ({t} weken). Hoeveel rijen heeft hij zodra hij tidy is, met één rij per waarneming?',
    plant: 'plant',
    week: 'week {i}',
    hint: 'Eén waarneming is één plant in één week.',
    ok: '{r} planten × {t} weken = {n} rijen, met de kolommen plant, week en height. In R: pivot_longer().',
    w: {
      rows: 'Dat is het aantal planten, zoals het nu is. Elke plant is meer dan eens gemeten.',
      cols: 'Dat is het aantal weken.',
      cells: 'Je hebt de kolom met de namen van de planten meegeteld.'
    }
  },
  '12.b': {
    t: 'Twee keer hetzelfde?',
    q: 'Je voert deze code van boven naar onder uit. Geven beide regels hetzelfde gemiddelde?',
    hint: 'Een seed legt vast waar de reeks toevalsgetallen begint. Daarna loopt de reeks gewoon door.',
    o: { yes: 'Ja', no: 'Nee' },
    ok: {
      same: 'Beide keren begint de reeks op hetzelfde punt, dus krijg je dezelfde tien getallen.',
      twice: 'De tweede regel gaat verder waar de eerste stopte. Maar voer het hele script opnieuw uit, en je krijgt weer dezelfde twee gemiddelden.',
      none: 'Zonder seed is alles telkens anders, morgen ook.',
      other: 'Een andere seed is een ander beginpunt.'
    },
    w: { yes: 'Waar begint de reeks toevalsgetallen voor de tweede regel?', no: 'Kijk naar de seed boven elk van de twee regels.' }
  },
  '12.c': {
    t: 'Waar hoort het thuis?',
    q: '{s} In welk archief zet je dat?',
    hint: 'Sequenties, waarnemingen van soorten, structuren, of al de rest?',
    o: { geo: 'GEO (genexpressie)', gbif: 'GBIF (waarnemingen van soorten)', pdb: 'Protein Data Bank (structuren)', zenodo: 'Zenodo (code, tabellen, figuren)' },
    s: {
      rna: 'Je hebt RNA-seq-gegevens van 24 stalen.',
      birds: 'Je hebt tien jaar vogeltellingen, met plaats en datum.',
      code: 'Je hebt de R-scripts en de figuren van je artikel.',
      herb: 'Je digitaliseerde de vindplaatsen van 4 000 gedroogde planten.',
      chip: 'Je mat genexpressie met microarrays.',
      table: 'Je hebt een tabel met groeimetingen waarvoor geen gespecialiseerd archief bestaat.',
      fold: 'Je bepaalde de structuur van een enzym.',
      crystal: 'Je hebt de coördinaten van alle atomen in een eiwitkristal.'
    },
    ok: {
      rna: 'GEO bewaart de aantallen, samen met de beschrijving van de stalen (en geeft de ruwe reads door aan SRA).',
      birds: 'In GBIF kunnen anderen je waarnemingen vinden per soort en per plaats.',
      code: 'Zenodo geeft het een DOI, zodat anderen het kunnen citeren en terugvinden.',
      herb: 'Vindplaatsen van soorten horen in GBIF.',
      chip: 'GEO is met microarrays begonnen.',
      table: 'Een algemeen archief zoals Zenodo volstaat, met een beschrijving van elke kolom.',
      fold: 'Structuren van eiwitten gaan naar de Protein Data Bank.',
      crystal: 'Coördinaten van eiwitten gaan naar de Protein Data Bank.'
    },
    w: {
      geo: 'Dat is voor genexpressie.',
      gbif: 'Dat is voor waar en wanneer een soort gevonden is.',
      pdb: 'Dat is voor de driedimensionale structuur van eiwitten.',
      zenodo: 'Dat zou kunnen, maar er is een gespecialiseerd archief waarin anderen het zullen zoeken.'
    }
  },
  '13.a': {
    t: 'Eén effect tegelijk',
    q: 'Hoe groot is het effect van voeding {at}?',
    hint: 'Blijf in één rij: rijk min arm.',
    poor: 'arme grond',
    rich: 'rijke grond',
    low: 'weinig water',
    high: 'veel water',
    cap: 'Gemiddelde groei (cm)',
    s: { low: 'als er weinig water is', high: 'als er veel water is' },
    ok: '{x} − {y} = {e} cm. Dit is een simpel effect: het effect van de ene factor bij één niveau van de andere.',
    w: {
      main: 'Dat is het gemiddelde over beide watergiften, het hoofdeffect.',
      other: 'Dat is het effect bij de andere watergift.',
      inter: 'Dat is de interactie: het verschil tussen de twee effecten.'
    }
  },
  '13.b': {
    t: 'Lees de lijnen',
    q: 'Wat toont deze grafiek? (Laat het toeval even buiten beschouwing.)',
    hint: 'Zijn de lijnen evenwijdig? Zo ja: hellen ze, en liggen ze uit elkaar?',
    y: 'Groei (cm)',
    n0: 'arme grond',
    n1: 'rijke grond',
    low: 'weinig water',
    high: 'veel water',
    o: {
      a: 'Alleen water doet ertoe',
      b: 'Alleen voeding doet ertoe',
      both: 'Beide doen ertoe, onafhankelijk van elkaar',
      inter: 'Het effect van voeding hangt af van het water'
    },
    ok: {
      a: 'De lijnen zijn vlak (voeding doet niets) en liggen uit elkaar (water doet iets).',
      b: 'De lijnen hellen (voeding doet iets) en liggen bijna op elkaar (water doet niets).',
      both: 'De lijnen hellen, liggen uit elkaar en zijn evenwijdig: elke factor voegt zijn eigen deel toe.',
      inter: 'De lijnen zijn niet evenwijdig. Het effect van voeding is anders bij veel water, dus rapporteer niet één enkel effect.'
    },
    w: {
      a: 'Volg een lijn van links naar rechts: blijft ze vlak? En lopen de twee gelijk?',
      b: 'Vergelijk de twee lijnen: liggen ze helemaal op elkaar?',
      both: 'Hiervoor moeten beide lijnen op dezelfde manier hellen en uit elkaar liggen.',
      inter: 'De lijnen zijn evenwijdig, of bijna.'
    }
  },
  '13.c': {
    t: 'Welke kwadratensommen?',
    q: '{s} Welk type gebruik je?',
    hint: 'Bij gelijke aantallen komen alle types overeen. Bij ongelijke aantallen hangt het ervan af of de interactie ertoe doet.',
    o: { one: 'Type I', two: 'Type II', three: 'Type III, met som-nul-contrasten', any: 'Het maakt geen verschil' },
    s: {
      balanced: 'Je hebt tien planten in elk van de vier combinaties.',
      lost: 'Je verloor een paar planten, dus de aantallen zijn ongelijk. Er is geen teken van een interactie.',
      order: 'Je aantallen zijn ongelijk, er is geen interactie, en je resultaten veranderen met de volgorde waarin je de factoren typt.',
      inter: 'Je aantallen zijn ongelijk, de interactie is sterk, en een tijdschrift vraagt toch een test van de hoofdeffecten.',
      default: 'Je aantallen zijn ongelijk, en je wilt hoofdeffecten testen, gemiddeld over de niveaus van de andere factor, ondanks een interactie.'
    },
    ok: {
      balanced: 'Bij gelijke aantallen zijn de factoren onafhankelijk van elkaar, en geven type I, II en III hetzelfde antwoord.',
      lost: 'Type II test elke factor na de andere, en heeft de meeste power als er geen interactie is.',
      order: 'Dat is type I, de standaard van aov(). Type II hangt niet van de volgorde af.',
      inter: 'Dan type III, maar alleen met contr.sum. Met de standaardcontrasten van R zou je iets anders testen. En kijk eerst naar de simpele effecten.',
      default: 'Dat is de vraag die type III beantwoordt, als je de contrasten tenminste op contr.sum zet.'
    },
    w: {
      one: 'Bij type I hangt het antwoord af van de volgorde van de factoren.',
      two: 'Type II gaat ervan uit dat er geen interactie is, en maakt alleen bij ongelijke aantallen verschil.',
      three: 'Daarvoor heb je ongelijke aantallen nodig en een interactie die ertoe doet.',
      any: 'Dat geldt alleen bij gelijke aantallen in alle combinaties.'
    }
  },
  '14.a': {
    t: 'Trek het naar het midden',
    q: 'Alle vissen samen hebben een gemiddelde hartslag van {M}. Deze vis heeft een gemiddelde van {m}, uit maar een paar metingen. Volgens het model verdienen zijn eigen metingen een gewicht van {w}. Wat schat het gemengde model voor deze vis?',
    hint: 'Vertrek van het algemene gemiddelde, en ga {wp} van de weg naar het eigen gemiddelde van de vis.',
    ok: '{M} + {w} × ({d}) = {e}. Hoe minder metingen een vis heeft, hoe meer hij van de andere leent.',
    w: {
      own: 'Dat is zijn eigen gemiddelde. Het model vertrouwt dat niet helemaal.',
      all: 'Dat is het algemene gemiddelde. Zijn eigen metingen tellen toch ook mee.',
      turned: 'Je hebt de gewichten omgewisseld: {w} hoort bij de vis zelf.'
    }
  },
  '14.b': {
    t: 'Wie leent het meest?',
    q: 'Drie vissen liggen even ver van het algemene gemiddelde. Welke trekt het gemengde model het meest naar het midden?',
    hint: 'Welk gemiddelde vertrouw je het minst?',
    fish: 'Vis {f}',
    eq: 'Alle drie evenveel',
    id: 'Vis',
    n: 'Metingen',
    own: 'Eigen gemiddelde',
    overall: 'Algemeen gemiddelde',
    ok: { why: 'Vis {few}, met maar 2 metingen. Zijn gemiddelde kan er door toeval ver naast zitten, dus steunt het model meer op de andere vissen.' },
    w: {
      k0: 'Deze heeft meer metingen, dus zijn gemiddelde is betrouwbaarder.',
      k1: 'Deze heeft meer metingen, dus zijn gemiddelde is betrouwbaarder.',
      k2: 'Deze heeft meer metingen, dus zijn gemiddelde is betrouwbaarder.',
      eq: 'Ze liggen even ver weg, maar ze hebben niet evenveel metingen.'
    }
  },
  '14.c': {
    t: 'Welke formule?',
    q: '{s} Welk model past?',
    hint: 'Zijn er meerdere metingen per individu? Kreeg elk individu beide behandelingen? Is de respons ja of nee?',
    s: {
      half: 'Je leest de hartslag van 12 vissen elk tien keer af. Zes vissen kregen het geneesmiddel, zes niet.',
      both: 'Je mat 15 vissen vele keren, zowel met als zonder het geneesmiddel. Je verwacht dat ze niet allemaal hetzelfde reageren.',
      alive: 'Je test 20 ratten elk vijf keer: vinden ze de uitgang van het doolhof of niet? De helft kreeg een geneesmiddel.',
      once: 'Je woog 40 muizen, elk één keer. De helft kreeg een ander dieet.',
      leaves: 'Je mat tien bladeren aan elk van 16 bomen. Acht bomen waren bemest.',
      diet: 'Twaalf schapen kregen om de beurt beide soorten voer, met meerdere wegingen per voer. Sommige lijken er veel meer baat bij te hebben dan andere.',
      trap: 'Je controleerde 30 vallen op zeven nachten: zit er een kever in of niet? De helft van de vallen heeft lokaas.'
    },
    ok: {
      half: 'Meerdere metingen per vis, en elke vis kreeg maar één behandeling: een uitgangsniveau per vis (random intercept).',
      both: 'Elke vis kreeg beide, dus je kunt een eigen reactie per vis schatten (random helling).',
      alive: 'Ja of nee, herhaald per rat: logistisch, met een random intercept.',
      once: 'Eén waarde per muis: er is niets herhaald, dus gewone regressie volstaat.',
      leaves: 'De boom is bemest, niet het blad: een uitgangsniveau per boom.',
      diet: 'Elk schaap kreeg beide soorten voer, en de reacties verschillen: een random helling.',
      trap: 'Ja of nee, herhaald per val: logistisch, met een random intercept.'
    },
    w: {
      lm: 'Dit model neemt alle metingen als onafhankelijk.',
      int: 'Dit model geeft elk individu een eigen uitgangsniveau, voor een gemeten respons, en dezelfde reactie voor allemaal.',
      slope: 'Dit model heeft individuen nodig die beide behandelingen kregen, meerdere keren.',
      glmer: 'Dit model is voor ja of nee.'
    }
  },
  '15.a': {
    t: 'Stap voor stap',
    q: 'Dit zijn de dagen waarop {n} zaden kiemden. Een plus betekent dat je dat zaad op die dag niet verder gevolgd hebt, voor het gekiemd was. Welk aandeel is volgens Kaplan en Meier vlak na dag {day} nog niet gekiemd?',
    hint: 'Voor elke dag met een kieming: (zaden die nog wachten − 1) / zaden die nog wachten. Vermenigvuldig die breuken. Een zaad met een plus telt daarna niet meer mee.',
    ok: '{f} = {s}%. De zaden met een plus geven geen trede, maar ze verlagen wel het aantal dat nog wacht.',
    w: {
      event: 'Je behandelde de zaden met een plus alsof ze gekiemd waren.',
      drop: 'Je liet de zaden met een plus helemaal weg. Tot die dag vertelden ze je wel iets: nog niet.',
      turned: 'Dat is het aandeel dat gekiemd is.'
    }
  },
  '15.b': {
    t: 'Lees de curve',
    q: 'Wat is de mediane kiemtijd in deze proef?',
    unit: 'dagen',
    x: 'Dag',
    y: 'Nog niet gekiemd',
    hint: 'Ga naar 50% op de verticale as, dan naar rechts tot je de curve raakt, en dan naar beneden.',
    ok: 'De curve zakt op dag {m} onder 50%: tegen dan was de helft van de zaden gekiemd.',
    w: { half: 'Dat is de helft van de tijd dat je keek. Kijk naar de helft van de zaden: 50% op de verticale as.' }
  },
  '15.c': {
    t: 'Wat zegt de ratio?',
    q: 'Voor geweekte zaden tegenover onbehandelde geeft een Cox-regressie op de kieming een hazardratio van {h} (95%-interval {a} tot {b}). Wat betekent dat?',
    hint: 'Een ratio van 1 betekent geen verschil. Ligt 1 in het interval? Zo niet, aan welke kant?',
    o: {
      faster: 'Op elk moment heeft een geweekt zaad dat nog wacht meer kans om te kiemen',
      slower: 'Op elk moment heeft een geweekt zaad dat nog wacht minder kans om te kiemen',
      open: 'We weten niet in welke richting het effect gaat',
      days: 'Geweekte zaden hebben {h} keer zoveel dagen nodig'
    },
    ok: {
      faster: 'Boven 1, en het hele interval ook: geweekte zaden kiemen in {h} keer het tempo.',
      slower: 'Onder 1, en het hele interval ook: geweekte zaden kiemen in {h} keer het tempo, trager dus.',
      open: 'Het interval bevat 1, dus weken kan de zaak versnellen of vertragen.'
    },
    w: {
      faster: 'Daarvoor moet het hele interval boven 1 liggen.',
      slower: 'Daarvoor moet het hele interval onder 1 liggen.',
      open: 'Het interval bevat 1 niet, dus de richting is duidelijk.',
      days: 'De ratio vergelijkt tempo’s, geen tijden. Een hoger tempo betekent korter wachten.'
    }
  },
  '15.d': {
    t: 'Onschuldig of niet?',
    q: '{s} Vertekent dat de overlevingscurve?',
    hint: 'Heeft de reden waarom ze vertrekken iets te maken met hun kans om te overleven?',
    o: { fine: 'Nee, deze censurering is onschuldig', guilty: 'Ja, de curve wordt misleidend' },
    w: {
      fine: 'Hadden wie vertrok dezelfde vooruitzichten als wie bleef?',
      guilty: 'De reden heeft niets te maken met hoe het met hen ging. Wie blijft, kan voor hen spreken.'
    },
    s: {
      end: 'De studie eindigde na 60 dagen, en 14 dieren leefden nog.',
      sick: 'Je haalde de dieren die er erg ziek uitzagen uit de studie.',
      power: 'Een stroompanne beëindigde het experiment in één willekeurige kamer.',
      moved: 'Patiënten die zich beter voelden, kwamen niet meer naar het ziekenhuis.',
      drawn: 'Elke week trok je door loting twee dieren voor een andere studie.',
      side: 'Patiënten met ernstige bijwerkingen stopten de behandeling, en je verloor ze uit het oog.'
    },
    ok: {
      end: 'Ze leefden aan het einde allemaal nog, hoe gezond ze ook waren. Hiervoor is de methode gemaakt.',
      sick: 'Je verwijderde wie op sterven lag. De curve wordt veel te optimistisch.',
      power: 'De stroompanne koos niet op gezondheid.',
      moved: 'Wie het goed doet, verdwijnt, dus de curve wordt te pessimistisch.',
      drawn: 'Het lot kijkt niet naar gezondheid.',
      side: 'Wie vertrok, was er waarschijnlijk slechter aan toe, en je weet niet wat er van hen geworden is.'
    }
  },
  '16.a': {
    t: 'Geschud, en dan?',
    q: 'Je schudt de etiketten {N} keer. In {up} gevallen is het verschil minstens zo groot als het jouwe, en in {dn} gevallen is het minstens zo groot in de andere richting. Wat is de p-waarde (tweezijdig)?',
    hint: 'Welk aandeel van alle schudbeurten ligt minstens zo ver van nul, in welke richting ook?',
    ok: '({up} + {dn}) / {N} = {p}. Geen formule en geen normale verdeling, alleen tellen.',
    w: {
      one: 'Je telde maar één richting. Een groot verschil in de andere richting had je ook verrast.',
      two: 'Je telde alleen de andere richting.',
      count: 'Dat is het aantal. Deel het door het aantal schudbeurten.',
      rest: 'Dat is het aandeel dat dichter bij nul ligt.'
    }
  },
  '16.b': {
    t: 'Een echte bootstrapsteekproef',
    q: 'Je gegevens zijn {x}. Welke van deze kan een bootstrapsteekproef zijn?',
    hint: 'Evenveel waarden, getrokken uit je eigen gegevens, en elke waarde mag opnieuw getrokken worden.',
    ok: 'Zes waarden, allemaal uit je eigen gegevens. Sommige komen twee keer voor en andere helemaal niet: dat doet trekken met teruglegging.',
    w: {
      short: 'Deze heeft minder waarden dan je steekproef. Het interval zou dan bij een kleinere studie horen.',
      alien: 'Er zit een waarde in die niet in je gegevens staat. De bootstrap kent alleen wat je gemeten hebt.'
    }
  },
  '16.c': {
    t: 'Welk gereedschap?',
    q: '{s} Waar grijp je naar?',
    hint: 'Wil je weten hoe onzeker een schatting is, of of er een verschil is? En heb je genoeg waarden om uit te trekken?',
    o: { boot: 'Een bootstrapinterval', perm: 'Een permutatietoets', none: 'Geen van beide kan helpen' },
    s: {
      index: 'Je berekende een diversiteitsindex uit 60 percelen, en je wilt weten hoe precies die is.',
      eight: 'Je wilt weten of twee scheve groepen van acht verschillen.',
      ratio: 'Je wilt een interval voor de verhouding van twee medianen, met elk 50 waarden.',
      labels: 'Je wilt weten of een correlatie door toeval kan komen, zonder een normale verdeling aan te nemen.',
      half: 'Je val miste de kleinste helft van de kevers, en je wilt de echte mediaan kennen.',
      three: 'Je hebt drie waarden, en je wilt een betrouwbaar 95%-interval voor de mediaan.'
    },
    ok: {
      index: 'Er is geen formule, maar er zijn genoeg percelen: trek nieuwe reeksen van 60 percelen, en bereken telkens de index.',
      eight: 'Schud de etiketten, en zie hoe vaak het toeval het even goed doet.',
      ratio: 'Hoe onzeker is een schatting? Daar is de bootstrap voor.',
      labels: 'Schud een van de twee variabelen, en bereken telkens de correlatie.',
      half: 'Hertrekken herhaalt wat er in je steekproef zit, de vertekening inbegrepen. Je hebt een andere val nodig.',
      three: 'Drie waarden kunnen nauwelijks iets over de staarten tonen. Het interval zou er precies uitzien en fout zijn. Verzamel meer gegevens.'
    },
    w: {
      boot: 'De bootstrap toont hoe onzeker een schatting is, als de steekproef tenminste eerlijk is en niet te klein.',
      perm: 'Een permutatietoets vraagt of er een verschil of een verband is. Hij geeft geen interval voor een schatting.',
      none: 'Toch wel, een van beide kan het: de steekproef is eerlijk, en de vraag past.'
    }
  },
  '17.a': {
    t: 'Niveau of vorm?',
    q: '{s} Welke afstand gebruik je?',
    hint: 'Gaat het je om hoe hoog de waarden zijn, of om hoe ze stijgen en dalen?',
    o: { level: 'Rechtlijnige afstand: het niveau telt', shape: 'Correlatieafstand: de vorm telt' },
    w: {
      level: 'Dan zouden twee die op dezelfde manier reageren, maar op een ander niveau, ver uit elkaar belanden.',
      shape: 'Dan zouden een hoge en een lage waarde samen kunnen belanden, zolang het patroon maar hetzelfde is.'
    },
    s: {
      blood: 'Je zoekt patiënten met gelijkende waarden voor cholesterol, glucose en bloeddruk.',
      genes: 'Je zoekt genen die samen aangaan tijdens de ontwikkeling.',
      lakes: 'Je zoekt meren met hetzelfde seizoenspatroon in de algengroei, al zijn sommige veel rijker dan andere.',
      soil: 'Je zoekt percelen met ongeveer dezelfde hoeveelheden stikstof, fosfor en kalium.',
      leaf: 'Je zoekt bladeren met ongeveer dezelfde lengte, breedte en dikte.',
      day: 'Je zoekt dieren die op dezelfde uren actief zijn, of ze nu veel of weinig bewegen.'
    },
    ok: {
      blood: 'Een hoge cholesterol is niet hetzelfde als een lage. Het niveau telt (na schalen, want de eenheden verschillen).',
      genes: 'Ze mogen talrijk of zeldzaam zijn: wat telt, is dat ze samen stijgen en dalen.',
      lakes: 'Het rijke en het arme meer hebben hetzelfde ritme, en daar vraag je naar.',
      soil: 'Je vraagt hoeveel er is, dus telt het niveau.',
      leaf: 'Grootte is een niveau. Twee bladeren met dezelfde verhoudingen kunnen sterk in grootte verschillen.',
      day: 'De uren maken het patroon. Hoeveel ze bewegen, doet er hier niet toe.'
    }
  },
  '17.b': {
    t: 'Waar gaat het centrum heen?',
    q: 'In een spelletje k-means horen vier remzones bij dezelfde groep: {a} mm. Een vijfde, {out} mm, hoort bij een andere groep. Naar welke waarde gaat het centrum van de eerste groep?',
    hint: 'Dat er “mean” (gemiddelde) in de naam zit, is geen toeval.',
    ok: 'Het gemiddelde van zijn eigen vier leden: {sum} / 4 = {m} mm.',
    w: {
      median: 'Dat is de mediaan. k-means verplaatst het centrum naar het gemiddelde.',
      mid: 'Dat is halverwege tussen de kleinste en de grootste. Gebruik alle vier de waarden.',
      all: 'Je hebt de vijfde waarde meegeteld, maar die hoort bij een andere groep.'
    }
  },
  '17.c': {
    t: 'Buren in een boom',
    q: 'Welk isolaat lijkt het meest op isolaat {x}?',
    hint: 'Kijk niet naar wie naast wie staat. Ga vanaf {x} omhoog tot zijn tak een andere ontmoet.',
    y: 'Ongelijkheid',
    iso: 'Isolaat {n}',
    same: 'Deze twee liggen even dichtbij',
    ok: 'De tak van {x} ontmoet die van {p} op een hoogte van {lo}, en die van {far} pas op {hi}. De volgorde van links naar rechts zegt weinig, want elke vork kan worden omgedraaid.',
    w: { far: 'Ze staan naast elkaar, maar hun takken ontmoeten elkaar pas bovenaan.', same: 'Vergelijk de hoogtes waarop hun takken die van {x} ontmoeten.', p: '' }
  },
  '17.d': {
    t: 'Een eerlijke test?',
    q: '{s} Is dat een eerlijke controle van de groepen?',
    hint: 'Speelden de gegevens van de controle een rol bij het maken van de groepen?',
    o: { fair: 'Ja, dit kan als bewijs gelden', circle: 'Nee, dit is een cirkelredenering' },
    w: {
      fair: 'De groepen zijn gemaakt om juist hierin te verschillen. De uitkomst stond dus vooraf vast.',
      circle: 'Deze informatie speelde geen rol bij het maken van de groepen, en had ze dus kunnen tegenspreken.'
    },
    s: {
      select: 'Je selecteert de 100 genen die het sterkst verschillen tussen responders en non-responders, clustert de patiënten op die genen, en de twee groepen komen uit elkaar.',
      same: 'Je clustert cellen op 50 genen, en vergelijkt de groepen dan voor dezelfde 50 genen met gecorrigeerde t-toetsen.',
      stain: 'Je clustert cellen op hun genexpressie, en dan blijkt een kleuring voor een oppervlakte-eiwit maar één groep te kleuren.',
      fresh: 'Je herhaalt het hele experiment met nieuwe dieren, en dezelfde groepen duiken weer op.',
      half: 'Je maakt de groepen met de helft van de genen, en vergelijkt ze voor de andere helft.',
      diet: 'Je clustert vissen op lengte en gewicht, en toont dan met een t-toets dat de groepen in lengte verschillen.'
    },
    ok: {
      select: 'De selectie gebruikte het antwoord al. Deze patiënten moeten wel uit elkaar komen, zelfs als de genen zuivere ruis zijn.',
      same: 'De groepen zijn gevormd om in deze genen te verschillen. Geen correctie voor meervoudig testen herstelt dat.',
      stain: 'De kleuring is een ander soort bewijs, en had ook beide groepen gelijk kunnen kleuren.',
      fresh: 'Nieuwe gegevens zijn de beste controle van allemaal.',
      half: 'Bij zuivere ruis zou de andere helft niets tonen. Deze test kan dus mislukken, en daarom is hij iets waard.',
      diet: 'De lengte hielp de groepen maken, dus natuurlijk verschillen ze in lengte.'
    }
  },
  '18.a': {
    t: 'Op de achterkant van een envelop',
    q: 'Je wilt een verschil van {d} eenheden aantonen, en de standaardafwijking is {sd}. Hoeveel individuen per groep heb je ongeveer nodig, voor een power van 80%?',
    hint: 'Gebruik 16 × SD² / verschil².',
    ok: '{sd} / {d} = {r}, in het kwadraat is dat {r2}, en 16 keer dat geeft {n} per groep. R geeft er een of twee meer, omdat het de t-verdeling gebruikt.',
    w: {
      once: 'Je vergat de verhouding van de ruis tot het effect te kwadrateren.',
      both: 'Dat is het totaal voor twee groepen. De vraag was per groep.',
      turned: 'Je hebt de verhouding omgekeerd. Meer ruis moet meer individuen vragen.'
    }
  },
  '18.b': {
    t: 'Een kleiner effect',
    q: 'Om een verschil van {d} slagen per minuut aan te tonen heb je {n} vissen per groep nodig. Hoeveel heb je er nodig voor een verschil van {e}?',
    hint: 'Het effect is {k} keer zo klein. De verhouding van ruis tot effect wordt gekwadrateerd.',
    ok: 'Een effect dat {k} keer zo klein is, vraagt {k}² = {k2} keer zo veel vissen: ongeveer {a} per groep.',
    w: {
      linear: 'Je hebt met {k} vermenigvuldigd. De verhouding wordt gekwadrateerd, dus vermenigvuldig met {k2}.',
      turned: 'Een kleiner effect is moeilijker te zien, dus heb je meer vissen nodig, niet minder.',
      same: 'Dat aantal volstond alleen voor het grotere effect.'
    }
  },
  '18.c': {
    t: 'Wat is een pot waard?',
    q: 'In een pot staan {m} zaailingen, en het aandeel van de variantie dat tussen de potten zit (de intraclasscorrelatie) is {i}. Hoeveel onafhankelijke planten zijn deze {m} zaailingen waard?',
    hint: 'm / (1 + (m − 1) × ICC)',
    ok: '{m} / {f} = {w}. Zaailingen in één pot vertellen je deels hetzelfde verhaal.',
    w: {
      all: 'Alleen als de potten helemaal niet verschilden. Zaailingen in één pot lijken op elkaar.',
      one: 'Dat zou kloppen als alle zaailingen van een pot identiek waren. Ze voegen wel iets toe.',
      part: 'Het verlies groeit met het aantal zaailingen. Gebruik de formule uit de hint.'
    }
  },
  '18.d': {
    t: 'Een betere proefopzet',
    q: '{s} Wat levert het meest op?',
    hint: 'Welke variatie kun je vooraf herkennen? En wat is hier de experimentele eenheid?',
    o: { pair: 'In paren werken', block: 'In blokken werken', units: 'Meer experimentele eenheden nemen' },
    w: {
      pair: 'Is er hier iets dat per twee komt, en waarvan elke helft een andere behandeling kan krijgen?',
      block: 'Is er hier een bron van variatie die je gelijk over alle behandelingen kunt verdelen?',
      units: 'Dat helpt altijd, maar hier win je meer voor minder door variatie weg te nemen die je kent.'
    },
    s: {
      eyes: 'Je test oogdruppels op 20 konijnen: 10 krijgen het geneesmiddel in beide ogen, en 10 krijgen een placebo in beide.',
      donors: 'Je vergelijkt behandelde en onbehandelde cellen. Elke donor geeft genoeg cellen voor beide, maar je was van plan verschillende donoren te gebruiken.',
      shelves: 'Je vergelijkt vier meststoffen in een groeikamer met zes schappen, en elk schap heeft zijn eigen licht en temperatuur.',
      days: 'Je vergelijkt drie behandelingen, je kunt maar 12 dieren per dag aan, en de ene dag is de andere niet.',
      pots: 'De meststof zit in het water van de pot. Je hebt 3 potten per behandeling, met elk 30 zaailingen.',
      dishes: 'Je behandelt 3 schaaltjes per conditie, en je meet 500 cellen in elk schaaltje.'
    },
    ok: {
      eyes: 'Het ene oog het geneesmiddel, het andere de placebo. Dan vallen de verschillen tussen konijnen weg (op voorwaarde dat het middel in zijn eigen oog blijft).',
      donors: 'Behandel de helft van de cellen van elke donor. De verschillen tussen donoren vallen weg.',
      shelves: 'Zet elke meststof op elk schap. Dan vallen de verschillen tussen de schappen weg uit de vergelijking.',
      days: 'Doe elke dag alle drie de behandelingen, met elk vier dieren. Dan kan de dag de vergelijking niet meer verstoren.',
      pots: 'De pot is de eenheid. Dertig zaailingen kennen hun pot vanbuiten. Tien potten met elk een paar zaailingen zouden je veel meer vertellen.',
      dishes: 'Het schaaltje is de eenheid, dus n = 3. Minder cellen en meer schaaltjes, liefst uit aparte experimenten.'
    }
  },
  '18.e': {
    t: 'Er zullen er sterven',
    q: 'Je hebt op het einde {n} dieren per groep nodig, en je verwacht {l}% te verliezen. Met hoeveel begin je per groep?',
    hint: 'Na de verliezen moeten er {n} over zijn. Door welk getal deel je?',
    ok: '{n} / {q} = {e}, dus {a} dieren. Rond altijd naar boven af.',
    w: {
      times: 'Je hebt {l}% bij {n} opgeteld. Maar je verliest {l}% van het grotere getal, en dan kom je net tekort.',
      round: 'Je hebt naar beneden afgerond. Dan kom je net tekort.',
      none: 'Dan hou je er op het einde te weinig over.'
    }
  },
  '19.a': {
    t: 'Tel de eenden',
    q: 'In een streek is {pr}% van de eenden besmet. Een test vindt {se}% van de besmette eenden, en is terecht negatief bij {sp}% van de gezonde. Jouw eend test positief. Wat is de kans dat ze besmet is, in procent?',
    hint: 'Stel je 1 000 eenden voor. Hoeveel besmette testen positief, en hoeveel gezonde?',
    ok: 'Van 1 000 eenden zijn er {I} besmet, en {tp} daarvan testen positief. Van de {H} gezonde testen er {fp} positief. Dus {tp} op {all}: {a}%.',
    w: {
      sens: 'Dat is de kans op een positieve test, als de eend besmet is. Je zoekt het omgekeerde.',
      spec: 'Dat is de kans op een negatieve test, als de eend gezond is.',
      prev: 'Dat is wat je voor de test wist. De positieve test heeft je iets verteld.',
      count: 'Dat is een aantal eenden. Deel het door alle positieve eenden.',
      turned: 'Dat is de kans dat de eend gezond is.'
    }
  },
  '19.b': {
    t: 'Oude zaden en nieuwe',
    q: 'Je prior voor de kiemkracht is {w} eerdere zaden waard, waarvan er {u} ontkiemden. Nu zaai je {n} zaden, en {k} ontkiemen. Welke kiemkracht is nu de aannemelijkste, in procent?',
    hint: 'Tel ze gewoon op: alle zaden die ontkiemden, en alle zaden.',
    ok: '{u} + {k} = {su} van {w} + {n} = {sn} zaden, dus {a}%. De posterior ligt tussen de prior en de gegevens.',
    w: {
      data: 'Dat is het antwoord van de gegevens alleen. En je prior?',
      prior: 'Dat is nog altijd je prior. De nieuwe zaden tellen ook mee.',
      mean: 'Je hebt het midden van de twee genomen. Maar elk telt mee volgens zijn aantal zaden.'
    }
  },
  '19.c': {
    t: 'Wie mag dit zeggen?',
    q: '“{s}” Bij welk resultaat hoort deze zin?',
    hint: 'Gaat hij over de gegevens, over de methode, of over het effect zelf?',
    o: { p: 'Een p-waarde', conf: 'Een 95%-betrouwbaarheidsinterval', cred: 'Een 95%-geloofwaardigheidsinterval, of een ander deel van een posterior' },
    w: {
      p: 'Een p-waarde gaat over gegevens: hoe verrassend ze zouden zijn als er geen effect was.',
      conf: 'Een betrouwbaarheidsinterval belooft iets over de methode, over vele studies.',
      cred: 'Een posterior spreekt over het effect zelf, gegeven deze gegevens en een prior.'
    },
    s: {
      h0: 'Als de meststof niets deed, zou een zo groot verschil in 1 van de 700 experimenten voorkomen.',
      many: 'Als we de studie vele keren herhaalden, zou 95% van de zo gemaakte intervallen het echte verschil bevatten.',
      inside: 'Gegeven deze gegevens en onze prior ligt het echte verschil met een kans van 95% tussen 1,1 en 4,3 cm.',
      limit: 'Er is een kans van 81% dat de meststof meer dan 2 cm geeft.',
      least: 'Als er geen verschil was, zouden minstens zo extreme gegevens zeldzaam zijn.',
      method: 'Deze procedure vangt de waarheid in 95 van de 100 studies, maar we weten niet of dat in de onze zo is.'
    },
    ok: {
      h0: 'De zin vertrekt van “geen effect” en spreekt over de gegevens: dat is een p-waarde.',
      many: 'De zin gaat over vele herhalingen, niet over dit ene interval: dat is een betrouwbaarheidsinterval.',
      inside: 'Een kans voor het echte verschil zelf, met vermelding van de prior: dat is een geloofwaardigheidsinterval.',
      limit: 'Een kans dat het effect een grens overschrijdt, kan alleen uit een posterior komen.',
      least: 'Minstens zo extreme gegevens, als er geen verschil is: dat is de definitie van de p-waarde.',
      method: 'Het vertrouwen hoort bij de procedure, niet bij dit ene interval.'
    }
  },
  '19.d': {
    t: 'Beslist de prior?',
    q: 'Je deed dezelfde analyse met drie redelijke priors. De tabel toont de kans dat het effect groter is dan 1 cm. Wat rapporteer je?',
    hint: 'Leiden de drie tot dezelfde conclusie?',
    prior: 'Prior',
    prob: 'Kans op meer dan 1 cm',
    scep: 'Sceptisch',
    mild: 'Mild',
    wide: 'Heel breed',
    o: {
      firm: 'De conclusie hangt niet af van de prior',
      weak: 'De gegevens zijn niet sterk genoeg om dit te beslechten',
      pick: 'De hoogste van de drie, want die is het duidelijkst'
    },
    ok: {
      firm: 'Zelfs de scepticus komt op {a}% uit. De discussie over de prior is voorbij.',
      weak: 'Van {a}% tot {c}%: het antwoord hangt af van wat je vooraf geloofde. Toon ze alle drie, en verzamel meer gegevens.'
    },
    w: {
      firm: 'Kijk naar de scepticus en naar de heel brede prior. Zouden ze dezelfde beslissing nemen?',
      weak: 'Alle drie zeggen ze bijna hetzelfde. Dan is de prior niet langer het probleem.',
      pick: 'Dan kies je de prior op zijn uitkomst. Kies hem voor je de gegevens ziet, en toon ook de andere.'
    }
  }
};
LANG.nl.plan = {
  title: 'Hoeveel heb ik er nodig?',
  lead: 'Kies de opzet van je experiment en vul je eigen getallen in. Je krijgt de steekproefgrootte, wat een kleinere nog kan aantonen, en een zin voor je methodesectie.',
  design: 'Jouw proefopzet',
  power: 'Power',
  alpha: 'Significantieniveau (tweezijdig)',
  loss: 'Verliezen die je verwacht (%)',
  own: 'Hoeveel kun je je veroorloven?',
  any: 'optioneel',
  p: {
    d: 'Kleinste verschil dat ertoe doet',
    sd: 'Standaardafwijking',
    r: 'Correlatie binnen een paar',
    sb: 'Standaardafwijking tussen blokken',
    k: 'Aantal vergelijkingen',
    sp: 'Standaardafwijking tussen eenheden (potten)',
    ss: 'Standaardafwijking binnen een eenheid (zaailingen)',
    m: 'Metingen per eenheid',
    p1: 'Proportie in groep 1 (0 tot 1)',
    p2: 'Proportie in groep 2 (0 tot 1)',
    m1: 'Gemiddeld aantal in groep 1',
    m2: 'Gemiddeld aantal in groep 2',
    th: 'Dispersie θ (klein = aantallen variëren sterk)',
    hr: 'Hazardratio',
    ev: 'Individuen met de gebeurtenis voor het einde (%)'
  },
  bad: 'Kijk de getallen met een rode rand na. Een decimale punt en een decimale komma werken allebei.',
  badsame: 'Zonder verschil valt er niets aan te tonen. Vul het kleinste effect in dat voor jou nog van belang is.',
  badblock: 'De standaardafwijking tussen blokken moet kleiner zijn dan de totale standaardafwijking.',
  toomany: 'Met deze getallen zou je er meer dan tien miljoen nodig hebben. Zoek een andere proefopzet, of een groter effect.',
  lossy: 'Als je onderweg {l}% verliest, begin dan met {b} in plaats van {n}.',
  withown: 'Met {n} is de power {pw}.',
  noeff: 'Geen enkel effect, hoe groot ook, haalt {pw}% met dat aantal.',
  needed: 'nodig',
  mine: 'het jouwe',
  wanted: 'de power die je wilt',
  wrong: 'En als je gok verkeerd is?',
  guess: 'Als...',
  asis: 'je getallen juist zijn',
  smaller: 'het effect 25% kleiner is',
  noisier: 'de standaardafwijking 25% groter is',
  report: 'Voor je methodesectie',
  reporthow: 'Vervang de delen tussen vierkante haakjes. Een ethische commissie zal precies daarnaar vragen.',
  copysay: 'Kopieer de zin',
  saylost: 'Omdat we {l}% verlies verwachten, beginnen we met {b}.',
  learn: 'Zie waarom',
  d: {
    two: {
      name: 'Twee groepen',
      what: 'Twee aparte groepen, één meting per individu, vergeleken met een t-toets.',
      n: 'Individuen per groep',
      ans: 'Je hebt {n} individuen per groep nodig, {tall} in totaal.',
      eff: 'Het kleinste verschil dat je met {pw}% power kunt aantonen, is {e}.',
      mind: 'Is de variatie tussen individuen groot, dan zijn paren of blokken veel goedkoper dan meer individuen.',
      say: 'Om een verschil van {d} [eenheid; het kleinste verschil dat ertoe doet, omdat ...] aan te tonen met {pw}% power bij een tweezijdig significantieniveau van {a}, uitgaande van een standaardafwijking van {sd} [bron], hebben we {n} individuen per groep nodig.'
    },
    paired: {
      name: 'Paren, of voor en na',
      what: 'Elk individu krijgt beide condities, of je werkt met paren die op elkaar lijken. De standaardafwijking is die tussen individuen. De calculator zet ze om in die van de verschillen.',
      n: 'Paren',
      ans: 'Je hebt {n} paren nodig, dus {tmeas} metingen.',
      eff: 'Het kleinste verschil dat je met {pw}% power kunt aantonen, is {e}.',
      mind: 'Voor en na zonder controlegroep kan je behandeling niet onderscheiden van het verstrijken van de tijd. Gebruik je zelf R: het vraagt de standaardafwijking van de verschillen.',
      say: 'Om binnen paren een gemiddeld verschil van {d} [eenheid; het kleinste verschil dat ertoe doet, omdat ...] aan te tonen met {pw}% power bij een tweezijdig significantieniveau van {a}, uitgaande van een standaardafwijking van {sd} tussen individuen en een correlatie van {r} binnen paren [bron], hebben we {n} paren nodig.'
    },
    block: {
      name: 'Blokken',
      what: 'Elk blok (een schap, een dag, een worp) bevat elke behandeling één keer. De verschillen tussen de blokken vallen dan weg uit de vergelijking van twee behandelingen.',
      n: 'Blokken',
      ans: 'Je hebt {n} blokken nodig, met in elk één individu per behandeling: {tall} individuen voor twee behandelingen.',
      eff: 'Het kleinste verschil dat je met {pw}% power kunt aantonen, is {e}.',
      mind: 'Met meer dan twee behandelingen krijgt elk blok één individu meer per behandeling, en blijft het aantal blokken ongeveer gelijk. Vergelijk je meerdere keren, gebruik dan een strenger significantieniveau.',
      say: 'Om een verschil van {d} [eenheid; het kleinste verschil dat ertoe doet, omdat ...] tussen twee behandelingen aan te tonen met {pw}% power bij een tweezijdig significantieniveau van {a}, uitgaande van een totale standaardafwijking van {sd}, waarvan {sb} tussen blokken [bron], hebben we {n} blokken nodig.'
    },
    multi: {
      name: 'Meerdere groepen',
      what: 'Meerdere behandelingen, elk vergeleken met één controle. Het significantieniveau wordt gedeeld door het aantal vergelijkingen (Bonferroni).',
      n: 'Individuen per groep',
      ans: 'Je hebt {n} individuen per groep nodig. Met {g} groepen is dat {tall}.',
      eff: 'Het kleinste verschil dat je in elke vergelijking met {pw}% power kunt aantonen, is {e}.',
      mind: 'Een powerberekening voor de ANOVA als geheel geeft een kleiner aantal, maar beantwoordt een andere vraag: is er ergens een verschil?',
      say: 'Om een verschil van {d} [eenheid; het kleinste verschil dat ertoe doet, omdat ...] aan te tonen in elk van {k} geplande vergelijkingen met {pw}% power bij een globaal tweezijdig significantieniveau van {a} (Bonferroni), uitgaande van een standaardafwijking van {sd} [bron], hebben we {n} individuen per groep nodig.'
    },
    main: {
      name: '2 × 2, hoofdeffecten',
      what: 'Twee factoren met elk twee niveaus, volledig gekruist. Elk individu vertelt je iets over beide factoren.',
      n: 'Individuen per combinatie',
      ans: 'Je hebt {n} individuen per combinatie nodig, {tall} in totaal, voor beide hoofdeffecten.',
      eff: 'Het kleinste hoofdeffect dat je met {pw}% power kunt aantonen, is {e}.',
      mind: 'Dit aantal is veel te klein voor de interactie. Is dat je echte vraag, kies dan de volgende proefopzet.',
      say: 'Om een hoofdeffect van {d} [eenheid; het kleinste verschil dat ertoe doet, omdat ...] van elk van beide factoren aan te tonen in een 2 × 2-proefopzet met {pw}% power bij een tweezijdig significantieniveau van {a}, uitgaande van een standaardafwijking van {sd} [bron], hebben we {n} individuen per combinatie nodig.'
    },
    inter: {
      name: '2 × 2, interactie',
      what: 'Hangt het effect van de ene factor af van de andere? Je vult het verschil tussen de twee effecten in.',
      n: 'Individuen per combinatie',
      ans: 'Je hebt {n} individuen per combinatie nodig, {tall} in totaal.',
      eff: 'De kleinste interactie die je met {pw}% power kunt aantonen, is {e}.',
      mind: 'Een interactie vraagt ongeveer vier keer zo veel individuen als een hoofdeffect van dezelfde grootte. Een niet-significante interactie in een kleiner experiment zegt bijna niets.',
      say: 'Om een interactie van {d} [eenheid; het kleinste verschil tussen de twee effecten dat ertoe doet, omdat ...] aan te tonen in een 2 × 2-proefopzet met {pw}% power bij een tweezijdig significantieniveau van {a}, uitgaande van een standaardafwijking van {sd} [bron], hebben we {n} individuen per combinatie nodig.'
    },
    nested: {
      name: 'Potten, kooien of schaaltjes',
      what: 'De behandeling wordt aan een pot, een kooi of een schaaltje gegeven, en je meet er meerdere zaailingen, dieren of cellen in. De pot is de experimentele eenheid.',
      n: 'Eenheden (potten) per groep',
      ans: 'Je hebt {n} eenheden per groep nodig, {tpots} in totaal, en dus {tall} metingen.',
      eff: 'Het kleinste verschil dat je met {pw}% power kunt aantonen, is {e}.',
      mind: 'Probeer meer metingen per eenheid: eerst helpt het een beetje, en al snel niet meer. Alleen meer eenheden tonen hoe sterk eenheden verschillen.',
      say: 'Om een verschil van {d} [eenheid; het kleinste verschil dat ertoe doet, omdat ...] aan te tonen met {pw}% power bij een tweezijdig significantieniveau van {a}, uitgaande van een standaardafwijking van {sp} tussen en {ss} binnen [potten] [bron], met {m} metingen per [pot], hebben we {n} [potten] per groep nodig.'
    },
    prop: {
      name: 'Proporties',
      what: 'Een ja of een nee per individu: ontkiemd of niet, besmet of niet. De proporties zelf leggen de variatie vast, dus er is geen standaardafwijking in te vullen.',
      n: 'Individuen per groep',
      ans: 'Je hebt {n} individuen per groep nodig, {tall} in totaal.',
      eff: 'Met {pw}% power kun je een verandering naar {e} in groep 2 aantonen.',
      mind: 'Een ja of een nee draagt weinig informatie. Kun je meten wanneer iets gebeurt, of hoeveel, doe dat dan.',
      say: 'Om een verandering in de proportie [zaden die ontkiemen] van {p1} naar {p2} [de kleinste verandering die ertoe doet, omdat ...] aan te tonen met {pw}% power bij een tweezijdig significantieniveau van {a}, hebben we {n} individuen per groep nodig.'
    },
    count: {
      name: 'Aantallen',
      what: 'Een aantal per individu: parasieten per vis, kolonies per plaat. De aantallen mogen meer variëren dan zuiver toeval toelaat, zoals in de negatief-binomiale verdeling.',
      n: 'Individuen per groep',
      ans: 'Je hebt {n} individuen per groep nodig, {tall} in totaal.',
      eff: 'Met {pw}% power kun je een verandering naar een gemiddelde van {e} in groep 2 aantonen.',
      mind: 'De dispersie θ is doorslaggevend. In R schat MASS::glm.nb() ze uit eerdere gegevens. Een heel grote θ geeft zuivere Poisson-aantallen, en die zijn zeldzaam in de biologie.',
      say: 'Om een verandering in het gemiddelde aantal [parasieten] van {m1} naar {m2} [de kleinste verandering die ertoe doet, omdat ...] aan te tonen met {pw}% power bij een tweezijdig significantieniveau van {a}, uitgaande van negatief-binomiale aantallen met een dispersie θ van {th} [bron], hebben we {n} individuen per groep nodig.'
    },
    surv: {
      name: 'Tijd tot een gebeurtenis',
      what: 'Je volgt twee even grote groepen tot er iets gebeurt: sterfte, kieming, herval. Het aantal gebeurtenissen telt, niet het aantal individuen.',
      n: 'Individuen, beide groepen samen',
      ans: 'Je hebt {tevents} gebeurtenissen nodig, dus {n} individuen in de twee groepen samen.',
      eff: 'De hazardratio het dichtst bij 1 die je met {pw}% power kunt aantonen, is {e}.',
      mind: 'Langer opvolgen geeft meer gebeurtenissen, en is vaak goedkoper dan meer individuen.',
      say: 'Om een hazardratio van {hr} [het kleinste effect dat ertoe doet, omdat ...] aan te tonen met {pw}% power bij een tweezijdig significantieniveau van {a}, hebben we {tevents} gebeurtenissen nodig. We verwachten een gebeurtenis bij {ev}% van de individuen voor het einde van de studie [bron], en hebben dus {n} individuen in totaal nodig.'
    },
    cor: {
      name: 'Correlatie',
      what: 'Twee metingen op elk individu: gaan ze samen?',
      n: 'Individuen',
      r: 'Zwakste correlatie die ertoe doet',
      ans: 'Je hebt {n} individuen nodig.',
      eff: 'De zwakste correlatie die je met {pw}% power kunt aantonen, is {e}.',
      mind: 'Een correlatie van 0,3 verklaart maar 9% van de variantie. Vraag je af of dat ertoe zou doen.',
      say: 'Om een correlatie van {r} [de zwakste die ertoe doet, omdat ...] aan te tonen met {pw}% power bij een tweezijdig significantieniveau van {a}, hebben we {n} individuen nodig.'
    }
  }
};
