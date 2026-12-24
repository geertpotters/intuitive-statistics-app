'use strict';
merge(LANG.nl.exp, {
  '14.1': {
    lead: 'Acht zusterschepen, waarvan sommige 20 noon reports stuurden en andere maar één. Wat is je beste gok voor het brandstofverbruik van elk schip? (Verzonnen getallen.)',
    params: { sa: 'Standaardafwijking tussen schepen', sw: 'Standaardafwijking tussen rapporten van één schip' },
    acts: { again: 'Neem andere schepen' },
    reads: { one: 'Naar het gemiddelde getrokken, schepen met 1 rapport', many: 'Naar het gemiddelde getrokken, schepen met 20 rapporten' },
    lab: { x: 'Aantal noon reports van elk schip', y: 'Brandstof (kg per zeemijl)', true: 'echt verbruik' },
    q: 'Het schip met één rapport heeft een heel hoge waarde. Wat maakt het gemengde model daarvan?',
    o: ['Het neemt de waarde zoals ze is', 'Het schat iets dat dichter bij het algemene gemiddelde ligt', 'Het laat het schip weg'],
    why: 'Eén rapport kan makkelijk toevallig hoog zijn, na een dag tegenwind. De andere schepen vertellen het model hoe een normaal verbruik eruitziet, en het gebruikt die kennis.',
    tries: ['Vergelijk het eerste schip met het laatste. Welke oranje stip is het verst van haar blauwe stip verschoven?', 'Laat de schepen veel verschillen (12) en de rapporten heel weinig (1). Hoeveel wordt er nu geleend?', 'Zet de verschillen tussen de schepen op 0. Waar komen de oranje stippen terecht, en is dat verstandig?'],
    find: 'Een gemengd model kiest de middenweg tussen twee uitersten: elk schip apart behandelen, en doen alsof alle schepen gelijk zijn. Een schip met veel rapporten spreekt voor zichzelf, een schip met weinig rapporten leunt op de andere. De schattingen krimpen naar het algemene gemiddelde, en gemiddeld komen ze dichter bij de waarheid. Hoe sterk ze krimpen, hangt af van de twee bronnen van variatie, en het model schat beide uit de gegevens.'
  },
  '14.2': {
    title: 'De gecoate schepen, nu degelijk',
    lead: 'Twaalf schepen, waarvan er zes een nieuwe rompcoating krijgen, met meerdere noon reports per schip. Een gewoon lineair model telt alle rapporten als onafhankelijk. Een gemengd model weet welke rapporten bij welk schip horen.',
    params: { sa: 'Standaardafwijking tussen schepen', k: 'Noon reports per schip', eff: 'Echt effect van de coating' },
    reads: { sd: 'Geschatte standaardafwijking, tussen / binnen schepen' },
    lab: { x: 'Schip', y: 'Brandstof (kg per zeemijl)', c: 'oude coating', d: 'nieuwe coating', dx: 'Effect van de nieuwe coating, met 95%-interval' },
    q: 'Je gaat van 10 naar 50 noon reports per schip, nog altijd met 12 schepen. Wat gebeurt er met de standaardfout van het gemengde model?',
    why: 'Meer rapporten vertellen je alleen preciezer hoe deze 12 schepen het doen. Het verschil tussen schepen blijft, en het zijn er nog altijd maar 12.',
    tries: ['Vergelijk de twee intervallen. Hoeveel keer groter is het eerlijke?', 'Ga van 2 naar 50 rapporten, en let op de valse alarmen van het gewone model.', 'Zet de standaardafwijking tussen de schepen op 0. Zijn de twee modellen het nog oneens?'],
    find: 'Beide modellen geven dezelfde schatting, maar het gewone gelooft dat het 120 onafhankelijke waarnemingen heeft gezien. Zijn standaardfout is veel te klein, en zelfs zonder enig effect slaat het nog in een groot deel van de proeven alarm. Het gemengde model splitst de variatie in twee delen, tussen schepen en binnen schepen, en beoordeelt de coating tegen de variatie tussen schepen. Je mag elk rapport houden, en het antwoord is eerlijk. (De valse alarmen zijn geteld in 200 gesimuleerde proeven zonder enig effect, dus ze schommelen wat rond 5%.)'
  },
  '14.3': {
    lead: 'Nu wordt elk schip twee keer gevolgd: voor en na de nieuwe coating. Elke lijn is één schip. De niveaus verschillen, maar verschillen de reacties ook?',
    params: { k: 'Noon reports per schip en coating' },
    acts: { again: 'Neem andere schepen' },
    lab: { y: 'Brandstof (kg per zeemijl)', c: 'voor', d: 'na', down: 'verbruikt minder brandstof', up: 'verbruikt meer brandstof' },
    why: 'De schepen verschillen in niveau, niet in reactie. Eén random intercept per schip volstaat.',
    tries: ['Zet de standaardafwijking van de reacties op 0, en dan op 12. Wat doen de lijnen?', 'Welk van de twee modellen wordt minder zeker als de reacties verschillen?', 'Neem veel rapporten en heel verschillende reacties. Hoe vaak slaat het model zonder random helling vals alarm?'],
    find: 'Een random intercept geeft elk schip zijn eigen niveau, een random helling zijn eigen reactie. Verschillen de reacties en negeer je dat, dan is het model te zeker over het gemiddelde effect: het heeft maar tien reacties gezien, hoeveel rapporten je ook nam. De spreiding van de reacties is op zichzelf een resultaat, want een coating die gemiddeld brandstof bespaart, kan voor sommige schepen een slechte keuze zijn, bijvoorbeeld voor schepen die vaak stilliggen (experiment 10.4). Eén voorwaarde: een reactie per schip kun je alleen schatten als elk schip onder beide omstandigheden is gevolgd.'
  },
  '14.4': {
    title: 'Tien officieren, vijftig antwoorden',
    lead: 'Elk van tien officieren doet dezelfde simulatoroefening vijf keer, en slaagt of slaagt niet. Vijf van hen kregen extra training. Zijn dit 50 waarnemingen, of 10?',
    params: { su: 'Variatie tussen officieren (log-odds)', eff: 'Echt effect van de training (log-odds)' },
    acts: { again: 'Andere officieren nemen', many: '100 studies simuleren' },
    reads: { su: 'Geschatte variatie tussen officieren' },
    lab: { pic: 'Vijf uitkomsten voor elk van tien officieren', c: 'geen extra training', t: 'extra training', yes: 'geslaagd', no: 'niet geslaagd', glmm: 'glmer(), 10 officieren', fail: 'Eén groep heeft alleen successen of alleen mislukkingen, of bijna. Dan is de oddsratio niet te schatten. Neem andere officieren.' },
    q: 'Officieren verschillen sterk, en de training doet niets. Wat doet glm(), dat 50 onafhankelijke uitkomsten telt?',
    o: ['In 5% van de studies een effect vinden', 'Veel vaker dan in 5% een effect vinden', 'Nooit een effect vinden'],
    why: 'Eén officier die altijd slaagt, levert vijf successen tegelijk. Zulke clusters lijken op een effect als je ze voor vijf aparte getuigen neemt.',
    tries: ['Zet het effect op 0 en de variatie tussen officieren op 3, en simuleer een paar honderd studies. Hoeveel valse alarmen geeft elk model?', 'Zet nu de variatie tussen officieren op 0. Verschilt glmer() nog van glm()?', 'Volg de overdispersie terwijl je de variatie tussen officieren verandert. Herken je ze uit module 9?'],
    find: 'Een gegeneraliseerd gemengd model combineert module 9 met een willekeurig effect: ja-of-needata, in clusters. Uitkomsten van dezelfde officier lijken op elkaar, dus de spreiding is groter dan een binomiale verdeling toelaat. Dat is overdispersie, en hier weet je waar ze vandaan komt. Het willekeurige effect vangt ze op en geeft je eerlijke intervallen. (Met maar tien officieren is zelfs dit model te optimistisch: ongeveer één vals alarm op tien in plaats van één op twintig. Staar je dus niet blind op een p-waarde van 0,04.) De oddsratio ligt meestal verder van 1, want hij geldt voor één officier en niet voor een gemiddelde over allemaal.'
  },
  '14.5': {
    tab: 'Schepen of metingen',
    title: 'Geen machine om schepen te maken',
    lead: 'Je hebt per groep 100 uur om brandstofverbruik te meten. Een zorgvuldige meting duurt 1 uur, en aan boord van een ander schip geraken kost ook uren. Volg je één schip lang, of veel schepen kort?',
    params: { n: 'Schepen per groep', c: 'Uren om aan boord van een schip te geraken', sa: 'Standaardafwijking tussen schepen' },
    acts: { again: 'Neem andere schepen' },
    reads: { k: 'Metingen per schip', pw: 'Power voor een effect van 8 kg per mijl' },
    lab: { x: 'Schip', y: 'Brandstof (kg per zeemijl)', c: 'oude coating', d: 'nieuwe coating', nx: 'Schepen per groep', over: 'Zoveel schepen vragen meer dan 100 uur per groep, nog voor je één meting hebt gedaan.' },
    q: 'Eén schip met de oude coating en één met de nieuwe, elk met 50 metingen. Kan een gemengd model je zeggen of de coating werkt?',
    why: 'De twee schepen verschillen sowieso, met of zonder coating. Met één schip per groep kun je het schip niet van de coating scheiden.',
    tries: ['Begin met één schip per groep, en voeg er telkens één toe. Welke stap helpt het meest?', 'Maak de schepen moeilijk bereikbaar (20 uur). Waar ligt het beste plan nu?', 'Zet de standaardafwijking tussen de schepen op 0. Wanneer heeft het zin om veel metingen te doen op weinig schepen?'],
    find: 'Een gemengd model maakt geen herhalingen. Met één schip per groep zijn er 0 vrijheidsgraden, dus het kan niet eens schatten hoe onzeker het is (R drukt soms toch een getal af, met een waarschuwing), en duizend metingen veranderen daar niets aan. Het interval wordt in het begin met elk extra schip veel smaller, en met extra metingen nauwelijks (we laten er hoogstens 50 per schip toe). Besteed je budget dus eerst aan schepen, en pas aan metingen voor zover de meting ruizig is. Module 10 zei hetzelfde, en het blijft de duurste fout van het boek.'
  }
});
