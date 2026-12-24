'use strict';
merge(LANG.nl.exp, {
  '3.1': {
    find: 'De coëfficiënt loopt van −1 tot +1. Het teken geeft de richting, de grootte zegt hoe strak de punten een rechte lijn volgen. Hij heeft geen eenheid, dus het maakt niet uit of je in meter of in zeemijl meet. Hij vertelt je niet hoeveel y verandert als x verandert: dat is de helling, het onderwerp van module 6. En in een kleine steekproef kan één ver punt een correlatie maken of kraken.'
  },
  '3.2': {
    title: 'De motor die de coëfficiënt breekt',
    lead: 'Een dieselmotor heeft de minste brandstof per kilowattuur nodig bij ongeveer 75% belasting. Draait hij trager, dan verspilt hij brandstof, en jaag je hem naar vollast, dan verspilt hij opnieuw brandstof. Kies het bereik van de belastingen waarin je meet. (De getallen zijn verzonnen: de curve van je eigen motor staat in zijn testrapport.)',
    params: { lo: 'Laagste belasting (%)', hi: 'Hoogste belasting (%)' },
    lab: { x: 'Motorbelasting (% van het continue maximum)', y: 'Specifiek brandstofverbruik (g/kWh)', pt: '{t}% belasting: {a} g/kWh' },
    q: 'Je meet van 50 tot 100% belasting en vindt een duidelijke kuil. Hoeveel zal r ongeveer zijn?',
    why: 'De daling en de stijging heffen elkaar op, dus geen enkele rechte lijn doet het beter dan een vlakke. De coëfficiënt beantwoordt eerlijk zijn eigen vraag: er is geen lineaire trend.',
    tries: ['Zoek een bereik waarin r boven 0,9 ligt, en een ander waarin r onder −0,9 ligt.', 'Verlaag de hoogste belasting tot 85%. Wat volgt het teken van r nu?', 'Ga terug naar 50 tot 100% en vergelijk r met ρ. Helpen rangen?', 'Schakel over op de kwadratische kromme. Wat gebeurt er met R²?'],
    find: 'Een correlatie dicht bij nul betekent dat er geen lineair verband is. Ze betekent niet dat er geen verband is. Dezelfde motor geeft een r van bijna +1, 0 of −1, afhankelijk van het bereik van de belastingen dat je toevallig bestudeert. Rangen herstellen alleen een verband dat blijft stijgen of blijft dalen, dus bij een kuil helpen ze niet. Wat wel helpt, is een model met de juiste vorm. En die vorm ken je pas als je naar de grafiek gekeken hebt.'
  },
  '3.3': {
    lead: 'We verlaten het schip even, voor het bekendste voorbeeld van allemaal. In twintig streken gaat het aantal ooievaars samen met het aantal thuisbevallingen. Vier verschillende werelden kunnen deze grafiek opleveren. Hoe kom je te weten in welke je leeft?',
    find: 'Vier werelden, één grafiek: de coëfficiënt ziet twee kolommen getallen en nooit het verhaal erachter. Nieuwe gegevens ontmaskeren een toeval. De derde variabele constant houden ontmaskert een verstorende variabele, maar alleen een waaraan je gedacht hebt en die je gemeten hebt. Een experiment doet meer: als je de ooievaars door loting toewijst, knip je elke pijl door die naar hen wijst, ook de pijlen die je niet kent. Aan boord is de derde variabele vaak iets gewoons, zoals de grootte van het schip, zijn leeftijd of het weer. Welke verbindt het aantal inspecties van een schip met zijn aantal tekortkomingen?'
  },
  '3.4': {
    title: 'Zijn sleepboten gevaarlijk?',
    lead: 'Schepen meren af met hulp van sleepboten, en achteraf geeft de loods een score voor de veiligheidsmarge die overbleef. Sommige manoeuvres gebeurden bij kalm weer, andere bij harde wind. Kijk eerst naar alle manoeuvres samen.',
    params: { gap: 'Hoeveel kleiner de marge is bij harde wind', dose: 'Hoeveel meer sleepkracht bij harde wind (× 10 t)', slope: 'Waar effect van 10 t extra sleepkracht' },
    opts: { view: { pool: 'Alle manoeuvres samen' } },
    acts: { again: 'Noteer andere manoeuvres' },
    reads: { all: 'Correlatie, alle manoeuvres', mild: 'Correlatie, kalm weer', severe: 'Correlatie, harde wind' },
    lab: { x: 'Paaltrek van de sleepboten samen (t)', y: 'Veiligheidsmarge (score)', mild: 'kalm weer', severe: 'harde wind' },
    q: 'Bij beide soorten weer gaat meer sleepkracht samen met een grotere marge. Kan de trend over alle manoeuvres dalen?',
    why: 'Als de manoeuvres bij harde wind de meeste sleepkracht krijgen en toch met een kleinere marge eindigen, ligt hun wolk lager en verder naar rechts. Een lijn door beide wolken daalt dan.',
    tries: ['Kijk naar alle manoeuvres samen. Zou je de sleepboten naar huis sturen? Splits nu de groepen.', 'Breng het verschil in sleepkracht terug tot 0. Wat gebeurt er met de paradox?', 'Bouw het spiegelbeeld: sleepboten die het bij beide soorten weer erger maken en over het geheel lijken te helpen.'],
    find: 'Dit is de paradox van Simpson: een trend die in elke groep geldt, keert om als je de groepen samenvoegt. Hier is het weer een verstorende variabele, want het bepaalt zowel het aantal sleepboten als de marge. Het rekenwerk klopt in beide gevallen. De vraag is welke vergelijking eerlijk is, en dat kan alleen kennis van de manoeuvres beantwoorden. Dus voor je samenvoegt: welke groepen kunnen er in deze gegevens verborgen zitten?'
  }
});
