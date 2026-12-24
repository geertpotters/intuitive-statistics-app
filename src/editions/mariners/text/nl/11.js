'use strict';
merge(LANG.nl.exp, {
  '11.1': {
    find: 'De eerste hoofdcomponent is de richting waarin de gegevens het meest spreiden. De tweede staat er loodrecht op en neemt wat overblijft. Door de assen te draaien verlies je niets, want de totale variantie blijft gelijk. Je verliest pas iets als je de componenten laat vallen die weinig bijdragen, en dat is een koopje als de metingen gecorreleerd zijn, zoals de temperaturen van de cilinders van één motor meestal zijn. Het werkt net zo met 4 of 500 dimensies, alleen kunnen we dat niet meer tekenen.'
  },
  '11.2': {
    title: 'Niemand vertelde het iets over de scheepstypes',
    lead: 'Vier metingen aan elk van 150 schepen, of 500 sensorkanalen van 40 motoren. PCA perst ze samen tot één vlak beeld, zonder te weten welk schip of welke motor wat is. (Beide datasets zijn verzonnen.)',
    params: { sh: 'Sensoren: verschuiving bij defecte motoren', k: 'Sensoren: hoeveel er verschillen' },
    opts: { data: { iris: 'Schepen', genes: 'Sensoren' } },
    acts: { again: 'Andere sensoren simuleren' },
    reads: { top: 'Top tien sensoren van PC1 die echt verschillen' },
    lab: { pic: 'Scores van de schepen of motoren', gene: 'Sensor', t: 'defect', kg: 'sensor die echt verschilt', vars: ['Breedte', 'Diepgang', 'Lengte', 'Snelheid'], kinds: ['bulkcarrier', 'tanker', 'containerschip'] },
    q: 'In de sensordata tonen PC1 en PC2 maar ongeveer 15% van de variatie. Is het beeld nutteloos?',
    why: 'De meeste variatie is ruis die elke sensor voor zichzelf heeft. Wat veel sensoren delen, belandt in de eerste component.',
    tries: ['Bekijk de schepen zonder de groepen. Hoeveel groepen zou je zien? Toon ze daarna.', 'Neem de sensoren en verlaag de verschuiving stap voor stap. Wanneer smelten de groepen samen?', 'Welke sensoren wegen het zwaarst in PC1? En als er maar 5 sensoren verschillen?', 'Vergelijk de staafdiagrammen van beide datasets. Waar zit de elleboog?'],
    find: 'De scores zijn de posities van je schepen in het nieuwe beeld: schepen die dicht bij elkaar liggen, lijken op elkaar. De ladingen vertellen je uit welke metingen een component bestaat. Het staafdiagram (de screeplot) toont hoeveel elke component bijdraagt. PCA zette de containerschepen apart zonder dat iemand het vroeg, en dat maakt het een mooie manier om je gegevens te verkennen. Bulkcarriers en tankers overlappen, want hun rompen lijken op elkaar. Maar PCA is geen toets, en een kloof die je ziet, is een hypothese voor de volgende studie.'
  },
  '11.3': {
    lead: 'Dezelfde 150 schepen, maar jij mag de eenheid van één meting kiezen: de lengte. Geen schip wordt een centimeter langer.',
    params: { unit: 'Eenheid van de lengte (breedte en diepgang blijven in m)' },
    opts: { unit: { km: 'km', ft: 'voet' } },
    reads: { w: 'Deel van PC1 dat uit de lengte bestaat' },
    lab: { pic: 'Scores van de schepen' },
    q: 'Je drukt de lengte uit in centimeter in plaats van kilometer, zonder te schalen. Wat wordt PC1?',
    o: ['Hetzelfde als tevoren', 'Bijna alleen de lengte', 'Bijna alleen de drie andere'],
    why: 'De getallen worden 100 000 keer groter, en hun standaardafwijking ook. PCA zoekt variantie, en vindt ze daar.',
    tries: ['Doorloop de vier eenheden zonder te schalen. In welke eenheid verdwijnt de lengte?', 'In centimeter toont PC1 100% van de variatie. Is dat goed nieuws?', 'Zet nu het schalen aan en doorloop de eenheden opnieuw.']
  },
  '11.4': {
    tab: 'Logger of defect',
    lead: 'Veertig motoren, gezond en defect, zijn geregistreerd met twee types datalogger. Het beeld toont twee nette groepen. Maar groepen van wat?',
    params: { bat: 'Verschuiving tussen de loggers (61 sensoren)', bio: 'Verschuiving tussen gezond en defect (50 sensoren)' },
    opts: { col: { group: 'Toestand', batch: 'Logger' }, lay: { cross: 'Beide toestanden op beide loggers', same: 'Elke toestand op een eigen logger' } },
    acts: { again: 'Neem andere motoren' },
    reads: { g1: 'PC1 / PC2 verklaard door de toestand (R²)', b1: 'PC1 / PC2 verklaard door de logger (R²)' },
    lab: { pic: 'Scores van de motoren', t: 'defect', r1: 'logger 1', r2: 'logger 2', batch: 'de logger', bio: 'de toestand' },
    q: 'De motoren vormen twee duidelijke groepen langs PC1. Wat doe je eerst?',
    o: ['Alarm slaan', 'De punten kleuren volgens logger, schip en datum', 'Alle sensoren toetsen'],
    why: 'PC1 toont de grootste bron van variatie, wat die ook is. Sluit de apparatuur uit voor je het een defect noemt.',
    tries: ['Bekijk het beeld gekleurd volgens toestand. Kleur het daarna volgens logger.', 'Waar in het beeld komt de toestand tevoorschijn?', 'Haal de verschuiving tussen de loggers weg. Wat volgt PC1 nu?', 'Geef elke toestand een eigen logger. Kan een kleur je nu nog helpen?'],
    find: 'PCA vindt het luidste signaal en weet niet waar het vandaan komt. Hier is dat de logger, en de toestand van de motor komt pas op de tweede plaats. Het beeld kleuren volgens alles wat je over de motoren weet, is een goedkope controle, en een van de beste toepassingen van PCA. Zijn beide toestanden met beide loggers geregistreerd, dan kun je nog corrigeren voor de logger. Had elke toestand een eigen logger, dan zijn de twee één en hetzelfde, en kan geen beeld of model ze scheiden (experiment 10.1).'
  }
});
