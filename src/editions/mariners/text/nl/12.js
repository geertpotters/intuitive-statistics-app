'use strict';
merge(LANG.nl.exp, {
  '12.1': {
    lead: 'Je simuleert de uren aan de kade van 24 havenbezoeken aan twee terminals, en toetst het verschil. Dan draait een collega je script. Krijgt die dezelfde p-waarde? Druk twee keer op de knop.',
    lab: { first: 'De eerste drie tijden' }
  },
  '12.2': {
    tab: 'Tagnummers',
    title: 'Het streepje dat een datum werd',
    lead: 'Je typt de tags van machines en onderdelen in een spreadsheet, en het programma wil behulpzaam zijn. Kijk wat er in de cellen overblijft.',
    params: { new: 'Tags' },
    opts: { new: { old: 'Oude tags', new: 'Nieuwe tags' } },
    acts: { clear: 'Mijn eigen tags verwijderen' },
    reads: { bad: 'Beschadigde tags' },
    lab: { own: 'Probeer een eigen tag, en druk op Enter:' },
    q: 'SEP2, de tag van separator 2, is veranderd in 2-Sep. Je zet het formaat van de kolom nu op tekst. Wat zie je?',
    o: ['SEP2', '2-Sep', 'Een getal zoals 46267'],
    tries: ['Zet het formaat achteraf op tekst. Kun je nog achterhalen welke machine het was?', 'Typ een paar codes van je eigen schip: onderdeelnummers, tags, reisnummers met een nul vooraan.', 'Schakel over op de nieuwe tags. Wiens gedrag moest veranderen, dat van het programma of dat van de bemanning?'],
    find: 'Met zijn gewone instellingen vervangt een spreadsheet wat je typte door wat het denkt dat je bedoelde, en het zegt je dat niet. Niemand kan het origineel achteraf herstellen. De bekendste slachtoffers zijn biologen: een aanzienlijk deel van de genenlijsten bij artikelen bevatte zulke fouten, en in 2020 kregen enkele menselijke genen daarom zelfs een andere naam. Een onderdeelnummer dat zijn nullen verliest, is er niet beter aan toe. (In recente versies van sommige programma’s kun je dit uitzetten.) Stel het formaat in voor je iets invoert, of beter: laat een script het originele bestand lezen, zodat elke wijziging is opgeschreven en kan worden nagekeken.'
  },
  '12.3': {
    lead: 'Vier lensputten, twee voor en twee achter, gepeild op drie dagen. Wie deze tabel heeft getypt, begrijpt ze perfect. R niet. Voer de vier herstellingen uit, in welke volgorde je maar wilt.',
    lab: { dead: 'verstopt?', height: 'Water in de put (cm)', chalk: 'voor', sand: 'achter', fix: { fill: 'De lege cellen invullen: elke rij zegt voor of achter' } },
    q: 'De peilingen staan in drie kolommen: dag 7, dag 14 en dag 21. Wat is daar mis mee?',
    tries: ['Voer de herstellingen een voor een uit. Welke verandert de vorm van de tabel?', 'Eén peiling is in millimeter genoteerd. Had je dat gemerkt in een logboek van 4000 rijen?', 'Welke informatie verlies je als “verstopt?” NA wordt, en waar zou je ze noteren? (Iemand moet die peilbuis vrijmaken.)']
  }
});
