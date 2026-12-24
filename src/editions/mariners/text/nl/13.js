'use strict';
merge(LANG.nl.exp, {
  '13.1': {
    lead: 'Een schip vaart traag of snel, gelijklastig of stuurlastig getrimd, en je noteert de brandstof die het verbruikt. Versleep de vier gemiddelden en kijk naar de tabel. Welke regel lees je eerst? (Verzonnen getallen.)',
    params: { n: 'Reizen per combinatie' },
    reads: { e0: 'Effect van de trim, traag', e1: 'Effect van de trim, snel', avg: 'Gemiddeld effect van de trim' },
    lab: { y: 'Brandstof (t per dag)', n0: 'gelijklastig', n1: 'stuurlastig', w0: 'traag', w1: 'snel', ix: 'Snelheid × trim', w: 'Snelheid', n: 'Trim', cap: 'Tweewegs-ANOVA van de reizen in de grafiek (vet: p onder 0,05)' },
    q: 'Stuurlastig varen kost 4 t per dag bij lage snelheid en bespaart 4 t per dag bij hoge snelheid. Wat zegt het hoofdeffect van de trim?',
    why: 'Het hoofdeffect is het gemiddelde van +4 en −4, en dat is 0. De tabel klopt, en toch is de conclusie “de trim doet er niet toe” onzin.'
  },
  '13.2': {
    lead: 'Enkele reizen zijn geschrapt, dus de vier groepen zijn niet meer even groot. En plots hangt de p-waarde af van de factor die je eerst typt.',
    params: { sizes: 'Reizen per combinatie', ew: 'Echt effect van de snelheid', en: 'Echt effect van de trim' },
    reads: { n: 'Reizen per combinatie', w: 'p voor snelheid, over alle types', nu: 'p voor trim, over alle types' },
    lab: { y: 'Brandstof (t per dag)', n0: 'gelijk', n1: 'stuur', w0: 'traag', w1: 'snel', w: 'p voor snelheid', n: 'p voor trim', t1: 'Type I, snelheid eerst', t1r: 'Type I, trim eerst' },
    o: ['Als de groepen even groot zijn', 'Als er veel reizen zijn', 'Nooit'],
    tries: ['Begin met overal 6 reizen, en vergelijk de vier regels van de tabel.', 'Neem 2, 9, 9, 2. De meeste snelle reizen zijn nu gelijklastig gevaren. Hoe ver lopen de p-waarden uiteen?', 'Zet het effect van de snelheid op 0, hou een effect van 5 voor de trim, en neem de meest ongelijke groepen. Welk type beschuldigt de snelheid zonder reden?', 'Voeg een interactie toe. Welke types veranderen het meest?'],
    find: 'In een ongebalanceerde opzet overlappen de factoren: zijn de meeste snelle reizen gelijklastig gevaren, dan hoort een deel van de variatie bij beide. Type I geeft dat deel aan de factor die je eerst typte. Type II toetst elk hoofdeffect na het andere, in welke volgorde ook, en is een goede keuze zonder sterke interactie. Type III corrigeert voor alles, ook de interactie, en heeft een speciale codering nodig (experiment 13.4). Geen ervan is fout, maar ze beantwoorden verschillende vragen. De standaardfunctie aov() van R gebruikt type I, en gegevens uit de dagelijkse dienst zijn zelden gebalanceerd, dus kijk eerst je groepsgroottes na.'
  },
  '13.3': {
    lead: 'De interactie is er. Nu wil je weten bij welke snelheid de trim een verschil maakt. Drie trims, twee snelheden, en veel mogelijke vergelijkingen.',
    params: { e: 'Effect van de volle trim, traag', ix: 'Extra effect van de volle trim, snel', n: 'Reizen per combinatie' },
    opts: { within: { water: 'Trims, binnen elke snelheid', nutrient: 'Snelheden, binnen elke trim' } },
    lab: { y: 'Brandstof (t per dag)', nx: 'Stuurlastige trim', w0: 'traag', w1: 'snel', dx: 'Verschil in brandstof (t per dag), met 95%-interval' },
    o: ['Een t-toets heeft meer reizen nodig', 'Elke extra test is een extra kans op een vals alarm', 'Een t-toets kan niet overweg met snelheid'],
    why: 'Drie trims geven drie paren per snelheid, dus zes toetsen. Dat is het meervoudig toetsen van module 7, via de achterdeur.',
    tries: ['Vergelijk de trims binnen elke snelheid, met en zonder de correctie. Wat gebeurt er met de intervallen?', 'Vergelijk nu de snelheden binnen elke trim. Maakt de correctie nog een verschil? Waarom (niet)?', 'Zet beide effecten op 0 en herhaal het experiment vele keren zonder correctie. Hoe vaak wordt er iets significant?'],
    find: 'Een enkelvoudig effect is het effect van de ene factor binnen één niveau van de andere. Geschatte marginale gemiddelden (emmeans in R) halen ze uit het hele model, dus elke vergelijking gebruikt de variatie van alle reizen, en ze kunnen corrigeren voor het aantal vergelijkingen. De correctie werkt per niveau: met maar twee snelheden is er één vergelijking per trim, en dan heeft Tukey niets te corrigeren. Kies de richting die bij je vraag past voor je naar de resultaten kijkt.'
  },
  '13.4': {
    lead: 'Eén dataset, één model, één regel in de tabel: het effect van de snelheid, type III. Verander nu de codering van de factoren, en kijk naar de p-waarde. Er heeft geen schip bewogen.',
    params: { base: 'Referentieniveau van de trim', n: 'Reizen per combinatie' },
    opts: { base: { poor: 'Gelijklastig', rich: 'Stuurlastig' } },
    reads: { p: 'p voor “het effect van de snelheid”' },
    lab: { y: 'Brandstof (t per dag)', n0: 'gelijklastig', n1: 'stuurlastig', w0: 'traag', w1: 'snel', c1: 'Treatment, referentie gelijklastig', c2: 'Treatment, referentie stuurlastig', cap: 'Type III-toets van de snelheid, zelfde gegevens (vet: p onder 0,05)', avg: 'snelheid, gemiddeld over beide trims', at0: 'snelheid, alleen gelijklastig', at1: 'snelheid, alleen stuurlastig' },
    q: 'Je verandert het referentieniveau van de trim van gelijklastig in stuurlastig. Wat gebeurt er met de type III-toets van de snelheid?',
    why: 'Met treatmentcodering betekent “het effect van de snelheid”: het effect op het referentieniveau van de trim. Een andere referentie is een andere vraag.',
    tries: ['Vergelijk de drie regels van de tabel. Welke zou je rapporteren als het effect van de snelheid?', 'Zet de interactie op 0. Hoe groot is het verschil tussen de drie coderingen nu?', 'Kijk naar de dikke zwarte lijn in de grafiek terwijl je de codering verandert.'],
    find: 'Met de standaardcodering van R (treatmentcontrasten) en een interactie in het model kijkt een type III-toets van de snelheid maar naar één soort trim. De uitvoer vermeldt dat niet. Met sum-to-zerocodering toets je het effect van de snelheid gemiddeld over de trims, en dat is wat de meeste mensen denken te lezen. Het is ook de belangrijkste reden waarom R en andere statistiekprogramma’s het soms oneens zijn over dezelfde gegevens. Stel dus de contrasten in voor je om type III vraagt, en vermeld in je rapport wat je hebt gebruikt.'
  }
});
