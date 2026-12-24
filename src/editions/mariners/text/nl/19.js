'use strict';
merge(LANG.nl.exp, {
  '19.1': {
    tab: 'Het brandalarm',
    title: 'Een goede melder, een alarm, en waarschijnlijk stoom',
    lead: 'Een rookmelder in de machinekamer reageert op 90% van de echte branden. Hij blijft terecht stil in 95% van de gevallen waarin er iets onschuldigs voorbijdrijft, zoals stoom of stof. Het alarm gaat. Hoe zeker ben je dat er brand is? Reken niet, maar tel. (Verzonnen getallen.)',
    params: { prev: 'Gevallen die een echte brand zijn (%)', sens: 'Echte branden die het alarm doen afgaan (%)', spec: 'Onschuldige gevallen waarbij hij stil blijft (%)' },
    acts: { next: 'Een tweede melder de alarmen laten controleren', first: 'Terug naar de eerste melder' },
    reads: { prior: 'Echte brand, voor deze melder', pos: 'Alarmen op 1000 gevallen', post: 'Echte brand, als het alarm gaat', npv: 'Onschuldig, als hij stil blijft', fa: 'Valse onder de alarmen' },
    lab: { pic: '1000 gevallen', flock: '1000 gevallen waarin er iets langs de melder drijft. Daarvan zijn er {q} een echte brand.', again: 'Melder {t}: 1000 gevallen waarin elke melder tot nu toe alarm gaf. Daarvan zijn er {q} een echte brand.', tp: 'brand, alarm: {n}', fn: 'brand, maar stil: {n}', fp: 'onschuldig, maar alarm: {n}', tn: 'onschuldig, stil: {n}' },
    q: 'Van alle gevallen is 2% een echte brand. Het alarm gaat. Hoe waarschijnlijk is het dat er brand is?',
    why: 'Van 1000 gevallen zijn er 18 een brand met alarm, en 49 onschuldig met alarm. Dus 18 op 67.',
    tries: ['Tel de gekleurde vierkantjes: hoeveel zijn oranje, en hoeveel blauw?', 'Laat een tweede melder de alarmen controleren. Hoe zeker ben je als beide afgaan?', 'En als 20% van de gevallen een echte brand is, zoals bij lassen zonder brandwacht? En 0,1%?', 'Je mag één ding verbeteren: minder branden missen, of minder valse alarmen geven. Wat maakt het alarm geloofwaardiger als branden zeldzaam zijn?'],
    find: 'De melder is goed, maar branden zijn zeldzaam. Er zijn dus veel meer onschuldige gevallen die een vals alarm kunnen geven dan branden die een echt alarm kunnen geven. “Hoe waarschijnlijk is een alarm, als er brand is?” (90%) en “Hoe waarschijnlijk is brand, als er een alarm is?” (27%) zijn verschillende vragen. Om van de ene naar de andere te gaan, heb je de prior nodig: wat je wist voor het alarm. Gaat er ook een tweede melder af, dan is de uitkomst 87%, op voorwaarde dat de twee hun fouten onafhankelijk maken: de posterior van vandaag is de prior van morgen. Niets hiervan is een reden om in je stoel te blijven. Het alarm maakte een brand meer dan dertien keer zo waarschijnlijk als voordien, en wat je doet, hangt ook af van wat er op het spel staat. Dus ga je kijken, elke keer.'
  },
  '19.2': {
    title: 'Twee mensen, dezelfde generator',
    lead: 'Je monstert aan op een schip met een oude noodgenerator. In tien koude starts slaat hij zes keer aan bij de eerste poging. De werktuigkundige die je aflost, zegt dat het meestal rond 80% ligt. Een scepticus gelooft vooraf niets. Wat moet elk van hen nu denken?',
    params: { c: 'Slaagkans die je vooraf verwacht', w: 'Hoe zeker ben je? Zoveel eerdere starts waard' },
    acts: { ten: 'Nog 10 starts proberen', hundred: 'Nog 100 starts proberen', again: 'Een andere generator nemen' },
    reads: { data: 'Geslaagde starts tot nu toe' },
    lab: { x: 'Slaagkans' },
    q: 'Na 10 starts zijn de twee het oneens. Wat gebeurt er na een paar honderd?',
    tries: ['Probeer een paar keer nog 10 starts, en dan nog 100. Wanneer komen de twee curven samen?', 'Laat de prior 200 starts waard zijn. Hoeveel gegevens zijn er nu nodig om je van gedachten te doen veranderen?', 'Wees heel zeker van iets fouts: verwacht 0,1. Wat zegt je curve na 10 starts, en na 300?', 'Verplaats de grens. “De kans dat de kiemkracht boven 50% ligt”: mocht een eerdere methode dat zeggen?'],
    find: 'De prior en de gegevens tellen elk mee volgens de informatie die ze dragen. Na tien starts heeft de prior die twintig starts waard is, nog de overhand. Na honderd winnen de gegevens, en vallen de twee curven bijna samen. De uitkomst is niet één getal maar een hele verdeling, en je kunt er alles aan vragen: de scepticus geeft een kans van ongeveer 73% dat de generator vaker start dan niet. (Voor een noodgenerator is dat geen enkele troost. De statistiek vertelt je hoe waarschijnlijk het is, niet of het aanvaardbaar is.) Alleen wie vooraf volkomen zeker is, kan door geen enkele gegevens worden bereikt.'
  },
  '19.3': {
    tab: 'Meer dan 2 ton?',
    title: 'De vraag die een reder stelt',
    lead: 'Nog eens de rompcoating van module 4, nu met twintig noon reports per coating. De reder vraagt niet naar een p-waarde, maar naar de kans dat de coating meer dan 2 t per dag bespaart, want zoveel is er nodig om de kosten terug te verdienen.',
    params: { s0: 'Breedte van de prior (SD, t per dag)', m0: 'Midden van de prior (t per dag)', n: 'Noon reports per coating', th: 'Besparing die je nodig hebt (t per dag)' },
    acts: { again: 'De proef herhalen' },
    reads: { any: 'Kans op een besparing, hoe klein ook', th: 'Kans op de besparing die je nodig hebt' },
    lab: { x: 'Besparing met de nieuwe coating (t per dag)' },
    tries: ['Zet de breedte van de prior op 1 t: een scepticus die niet in grote effecten gelooft. Wat gebeurt er met de schatting?', 'Zet ze op 50 t. Verandert er iets vergeleken met 5 t?', 'Verschuif de besparing die je nodig hebt van 0 naar 4 t, en volg de kans.', 'Neem 4 noon reports per coating, en daarna 100. Wanneer doet de prior ertoe?'],
    find: 'De milde prior en de heel brede geven bijna hetzelfde antwoord als een gewone t-toets: ongeveer 1,1 tot 4,3 t per dag. Maar nu mag je wel zeggen dat de echte besparing er met een kans van 95% in ligt, gegeven dit model en deze prior, en dat een besparing van meer dan 2 t een kans van ongeveer 81% heeft. De scepticus met een prior van 1 t komt uit op 1,6 t. “Het werkt” is dus een robuuste conclusie, en “het bespaart meer dan 2 t” niet. Herhaal de analyse altijd met een andere redelijke prior. Verandert de conclusie, dan zijn de gegevens niet sterk genoeg om de zaak te beslechten.'
  },
  '19.4': {
    title: 'De prior die de proef deed',
    lead: 'Een fabrikant gelooft vast in zijn brandstofadditief, dus hij vertrekt van een smalle prior rond 3 t per dag. Geld is schaars: vier schepen per groep. In werkelijkheid doet het product niets. Laat duizend zulke fabrikanten de proef doen.',
    params: { m0: 'Wat ze vooraf geloven (t per dag)', s0: 'Hoe vast: breedte van de prior (SD, t)', n: 'Schepen per groep', d: 'Ware besparing (t per dag)' },
    acts: { again: 'Nog eens 1000 fabrikanten' },
    reads: { yes: 'Fabrikanten die minstens 95% zeker zijn dat het werkt', d: 'Echte besparing' },
    lab: { x: 'Besparing (t per dag)', x2: 'Schatting (t per dag)', one: 'De eerste fabrikant', all: 'Alle 1000 fabrikanten' },
    q: 'Het product doet niets. Hoeveel van de duizend enthousiaste fabrikanten zijn op het einde minstens 95% zeker dat het werkt?',
    why: 'Met vier schepen per groep leveren de gegevens maar 10% van het antwoord. De rest is de prior die met zichzelf praat.',
    tries: ['Vergelijk de prior met de posterior van de eerste fabrikant. Wat is er uit de proef geleerd?', 'Geef ze meer schepen. Hoeveel zijn er nodig voor de waarheid een kans krijgt?', 'Verbreed de prior tot 2 of 3 t, met vier schepen. Hoeveel fabrikanten laten zich nu misleiden?', 'Draai het om: een echte besparing van 3 t, en een fabrikant die vast in 0 gelooft. Wat is de conclusie?'],
    find: 'Elk van de enthousiaste fabrikanten is zeker van een product dat niets doet, en geen enkele uitkomst had daar iets aan kunnen veranderen. Dat is geen proef, maar een geloof met versieringen. Met een milde prior laat maar een paar procent zich misleiden. Zelfs met 128 schepen per groep doet de smalle prior nog kwaad. De verdediging is niet priors vermijden, maar ze tonen: teken de prior en de posterior in één figuur. Zien ze er hetzelfde uit, dan heb je niets uit de gegevens geleerd.'
  },
  '19.5': {
    lead: 'Voor de meeste modellen kan niemand de posterior opschrijven. Een computer vindt hem door te wandelen. Hij stelt een willekeurige stap voor. Is de nieuwe plek aannemelijker? Dan gaat hij erheen. Minder aannemelijk? Dan gaat hij er soms heen. Hier zoekt de wandeling de slaagkans van de noodgenerator, na 6 van 10 starts.',
    lab: { x: 'Slaagkans' }
  }
});
