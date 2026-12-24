'use strict';
merge(LANG.de.exp, {
  '12.1': {
    lead: 'Du simulierst die Liegestunden von 24 Hafenanläufen an zwei Terminals und testest den Unterschied. Dann führt ein Kollege dein Skript aus. Kommt derselbe p-Wert heraus? Drück zweimal auf den Knopf.',
    lab: { first: 'Die ersten drei Zeiten' }
  },
  '12.2': {
    tab: 'Gerätekennungen',
    title: 'Der Separator, der ein Datum wurde',
    lead: 'Du tippst die Kennungen von Maschinen und Teilen in eine Tabellenkalkulation, und das Programm will hilfsbereit sein. Schau, was in den Zellen übrig bleibt.',
    params: { new: 'Kennungen' },
    opts: { new: { old: 'Alte Kennungen', new: 'Neue Kennungen' } },
    acts: { clear: 'Meine eigenen Kennungen entfernen' },
    reads: { bad: 'Beschädigte Kennungen' },
    lab: { own: 'Probier eine eigene Kennung und drück Enter:' },
    q: 'SEP2, die Kennung von Separator 2, ist zu 2-Sep geworden. Du stellst das Format der Spalte jetzt auf Text um. Was siehst du?',
    o: ['SEP2', '2-Sep', 'Eine Zahl wie 46267'],
    tries: ['Stell das Format nachträglich auf Text um. Kannst du noch herausfinden, welche Maschine es war?', 'Tipp ein paar Codes von deinem eigenen Schiff ein: Teilenummern, Kennungen, Reisenummern mit einer Null davor.', 'Wechsle zu den neuen Kennungen. Wessen Verhalten musste sich ändern, das des Programms oder das der Besatzung?'],
    find: 'Mit seinen üblichen Einstellungen ersetzt eine Tabellenkalkulation, was du getippt hast, durch das, was sie für gemeint hält, und sie sagt es dir nicht. Niemand kann das Original hinterher wiederherstellen. Die bekanntesten Opfer sind Biologen: Ein beträchtlicher Teil der mit Artikeln veröffentlichten Genlisten enthielt solche Fehler, und 2020 bekamen mehrere menschliche Gene deshalb sogar einen anderen Namen. Einer Teilenummer, die ihre Nullen verliert, geht es nicht besser. (Neuere Versionen mancher Programme erlauben es, das abzuschalten.) Stell das Format ein, bevor du etwas eingibst, oder besser: Lass ein Skript die Originaldatei lesen, sodass jede Änderung aufgeschrieben ist und geprüft werden kann.'
  },
  '12.3': {
    lead: 'Vier Lenzbrunnen, zwei vorn und zwei achtern, an drei Tagen gepeilt. Wer diese Tabelle getippt hat, versteht sie vollkommen. R nicht. Führe die vier Reparaturen durch, in beliebiger Reihenfolge.',
    lab: { dead: 'verstopft?', height: 'Wasser im Brunnen (cm)', chalk: 'vorn', sand: 'achtern', fix: { fill: 'Die leeren Zellen ausfüllen: jede Zeile sagt vorn oder achtern' } },
    q: 'Die Peilungen stehen in drei Spalten: Tag 7, Tag 14 und Tag 21. Was ist daran falsch?',
    tries: ['Führe die Reparaturen einzeln durch. Welche ändert die Form der Tabelle?', 'Eine Peilung wurde in Millimetern notiert. Hättest du das in einem Tagebuch mit 4 000 Zeilen bemerkt?', 'Welche Information verlierst du, wenn aus „verstopft?“ ein NA wird, und wo würdest du sie notieren? (Jemand muss dieses Peilrohr frei machen.)']
  }
});
