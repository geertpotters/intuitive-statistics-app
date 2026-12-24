'use strict';
merge(LANG.nl.exp, {
  '16.1': {
    lead: 'Je hebt één steekproef van wachttijden (uren) op een ankerplaats, en je wilt een interval voor hun mediaan. Daar bestaat geen eenvoudige formule voor. Trek dan een nieuwe steekproef uit je steekproef, met teruglegging, en nog eens, en nog eens...'
  },
  '16.2': {
    lead: 'Een haven voert een nieuw boekingssysteem in, en je vergelijkt de wachttijden (uren) onder beide systemen. Maakt het systeem geen verschil, dan betekenen de labels “oud” en “nieuw” ook niets, en mag je ze schudden. Hoe vaak geeft schudden alleen al een verschil zo groot als het jouwe?',
    params: { b: 'Echt gemiddelde met het nieuwe systeem (oud: 5)', n: 'Schepen per groep' },
    lab: { a: 'oud systeem', b: 'nieuw systeem' },
    tries: ['Schud één voor één en volg de kleuren: ze tonen waar elke waarde vandaan kwam.', 'Schud 1 000 keer en vergelijk de drie p-waarden.', 'Zet het echte gemiddelde van het nieuwe systeem op 5 en neem een paar keer andere gegevens. Komen er nog kleine p-waarden voor?', 'Neem 4 schepen per groep. Hoe klein kan de p-waarde op zijn best worden?']
  },
  '16.4': {
    lead: 'Je vraagt schepen hun wachttijd te melden, en alleen wie lang wachtte, neemt de moeite. Het laagste deel van de populatie bereikt je steekproef dus nooit. Merkt de bootstrap dat?',
    params: { n: 'Aantal meldingen' },
    lab: { x: 'Wachttijd (h)', in: 'kan worden gemeld', out: 'nooit gemeld' },
    find: 'Hersteekproeven herhaalt wat in de steekproef zit, de vertekening inbegrepen. Het interval zegt je alleen hoeveel je resultaat zou schommelen als je dezelfde studie met hetzelfde formulier herhaalde. Het zegt niets over wie het nooit heeft ingevuld. Dat was de boodschap van de allereerste module, en een goede om mee te eindigen: geen enkele methode, hoe slim ook, vervangt een goede steekproef. Denk dus eerst aan de schepen die zwijgen.'
  }
});
