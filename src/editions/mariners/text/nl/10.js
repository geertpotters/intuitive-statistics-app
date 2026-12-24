'use strict';
merge(LANG.nl.exp, {
  '10.1': {
    title: 'De coating die een kalender was',
    lead: 'Vierentwintig stalen panelen, waarvan twaalf met een nieuwe coating, gaan in twee runs door de zoutnevelkast. De tweede run geeft andere waarden dan de eerste, zoals dat gaat met zulke kasten. Beslis welke panelen in welke run gaan, of tik een paneel aan om het te verplaatsen.',
    params: { eff: 'Echt effect van de nieuwe coating' },
    acts: { again: 'Andere panelen nemen' },
    lab: { at: 'Paneel {n} met de nieuwe coating, naar de andere run verplaatsen', ac: 'Paneel {n} met de oude coating, naar de andere run verplaatsen', hint: 'Tik een paneel aan om het naar de andere run te verplaatsen.', y: 'Roestkruip (mm)', c: 'oude coating', t: 'nieuwe coating' },
    q: 'Alle panelen met de nieuwe coating zaten in run 1 en alle andere in run 2. Hoe corrigeer je achteraf voor de run?',
    why: 'De nieuwe coating en “run 1” zijn dezelfde panelen. Elk verschil kan van beide komen, en niets in de gegevens houdt de twee uit elkaar.',
    tries: ['Begin met de panelen zoals ze binnenkwamen, en vergelijk de schatting met de waarheid. Draai daarna het verschil tussen de runs om.', 'Verplaats één enkel paneel met de nieuwe coating naar de andere run. Wat wordt er mogelijk?', 'Kies de helft van elke groep per run. Maakt het nog uit hoe groot het verschil tussen de runs is?', 'Laat het lot een paar keer beslissen. Is de indeling altijd in evenwicht?'],
    find: 'Vallen de run en de coating samen, dan kan geen enkele analyse ze scheiden, en is de proef verloren, hoe precies je ook hebt gemeten. Komen beide groepen in beide runs voor, dan wordt het verschil tussen de runs een storende factor die je in het model kunt opnemen. Loten zorgt daar meestal voor, en blokken (de helft van elke groep in elke run) garandeert het. Beide kosten je niets dan wat denkwerk vooraf. Dezelfde val wacht aan boord: een nieuwe instelling op de heenreis, en de oude op de terugweg.'
  },
  '10.2': {
    title: 'Vierentwintig flesjes, hoeveel motoren?',
    lead: 'Je hebt geld voor 24 analyses van het ijzergehalte in smeerolie. Bemonster je 24 motoren één keer, of 3 motoren elk 8 keer? Elke wolk in de linkergrafiek is één motor.',
    params: { wells: 'Flesjes per motor', sa: 'Standaardafwijking tussen motoren', sw: 'Standaardafwijking tussen flesjes van één motor' },
    reads: { a: 'Aantal motoren', claim: 'Standaardfout als je flesjes telt' },
    lab: { x: 'Motor', y: 'IJzer in de olie (ppm)', wx: 'Flesjes per motor', kclaim: 'wat je gelooft als elk flesje telt' },
    q: 'Je betaalt altijd voor 24 analyses. Welk plan geeft het preciesste gemiddelde voor dit type motor?',
    o: ['1 motor, 24 flesjes', '3 motoren, elk 8 flesjes', '24 motoren, elk 1 flesje'],
    why: 'De motoren verschillen van elkaar, en alleen meer motoren kunnen dat uitmiddelen. Meer flesjes per motor middelen alleen de ruis van de staalname en het labo uit.',
    tries: ['Ga van 1 naar 24 flesjes per motor, en volg beide lijnen in de rechtergrafiek.', 'Zet de variatie tussen motoren op 0. Verschillen de twee soorten herhalingen nog?', 'Maak de flesjes heel ruizig (4) en de motoren bijna gelijk (0,5). Wanneer lonen extra flesjes?'],
    find: 'De flesjes zijn technische herhalingen: ze vertellen je meer over dezelfde motor. De motoren zijn de echte herhalingen, en je conclusie gaat over motoren. Tel je flesjes, dan krijg je een kleine standaardfout die je niet hebt verdiend. Extra flesjes zijn nuttig als de staalname zelf ruizig is, maar middel ze per motor voor je iets anders doet. (In de praktijk kost een extra motor bereiken meer dan een extra flesje vullen, dus het beste plan is vaak een compromis.)'
  },
  '10.3': {
    lead: 'In de brugsimulator vergelijk je een nieuw scherm met het oude. Je kunt acht officieren per dag testen, dus 24 officieren vragen drie dagen. En geen twee dagen zijn gelijk: een andere instructeur, een ander scenario. Hoe hou je de dagen buiten je resultaat?',
    params: { eff: 'Echt effect van het nieuwe scherm' },
    reads: { n: 'Officieren met het nieuwe scherm, per dag' },
    lab: { y: 'Score in de oefening', yadj: 'Score, gecorrigeerd voor de dag', c: 'oud scherm', t: 'nieuw scherm', bx: 'Effect van het nieuwe scherm, met 95%-interval' },
    q: 'Elke dag gebruiken vier officieren het nieuwe scherm en vier het oude. Je vergeet de dag in het model op te nemen. Wat gebeurt er?',
    tries: ['Zet met vier van elk per dag de dag in het model aan en uit. Wat gebeurt er met de schatting, en wat met het interval?', 'Wijs nu alle officieren toe door loting. Hoe is het nieuwe scherm over de dagen verdeeld?', 'Zet het verschil tussen de dagen op 0. Schaadt het om de dag in het model te hebben?'],
    find: 'Een blok is een groep eenheden die op elkaar lijken: één dag, één schip, één wacht. Komt elke behandeling in elk blok voor, dan vergelijk je gelijk met gelijk, en kan het model het verschil tussen de blokken uit de ruis halen. Zo vind je effecten die anders zouden verdrinken. De vuistregel: blok wat je kent, en laat de rest aan het lot over.'
  },
  '10.4': {
    lead: 'Een nieuwe aangroeiwerende coating verlaagt de extra brandstof die een aangegroeide romp kost, op schepen die bijna altijd varen. Doet ze hetzelfde op schepen die vaak stil voor anker liggen? Je test alle vier de combinaties van gebruik en coating. (Verzonnen getallen.)',
    params: { ge: 'Effect van stilliggen', dr: 'Effect van de nieuwe coating op drukke schepen', ix: 'Interactie: extra effect van de coating op stilliggende schepen', n: 'Schepen per combinatie' },
    reads: { e0: 'Effect van de coating, drukke schepen', e1: 'Effect van de coating, stilliggende schepen', avg: 'Gemiddeld effect van de coating' },
    lab: { y: 'Extra brandstof door aangroei (%)', b0: 'oude coating', b1: 'nieuwe coating', a0: 'drukke schepen', a1: 'stilliggende schepen' },
    o: ['De coating heeft geen effect', 'De coating heeft op beide soorten schepen hetzelfde effect', 'De twee soorten schepen verschillen niet'],
    why: 'Evenwijdige lijnen stijgen of dalen evenveel. Het effect van de coating hangt niet af van het gebruik van het schip, dus er is geen interactie.',
    tries: ['Zet de interactie op 0. Wat doen de lijnen, en wat doet haar p-waarde?', 'Zet het effect van de coating op −3 en de interactie op 5. Wat gebeurt er met het gemiddelde effect van de coating, en welke reder zou iets aan dat getal hebben?', 'Verlaag het aantal schepen tot 3. Kun je het beeld nog vertrouwen?'],
    find: 'Lijnen die niet evenwijdig lopen, tonen een interactie: het effect van de ene factor hangt af van de andere. Dan is het gemiddelde effect een slechte samenvatting, zoals in de beginsituatie, waar de coating brandstof bespaart op drukke schepen en niets doet op stilliggende. (Veel coatings hebben de stroming van het water nodig om schoon te blijven.) Rapporteer dus eerst de interactie. Je ziet ze alleen omdat je alle combinaties hebt getest. Had je de coating alleen op drukke schepen getest, dan had je het verhaal gemist. Module 13 gaat hier verder op in.'
  }
});
