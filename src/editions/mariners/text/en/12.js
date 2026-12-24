'use strict';
merge(LANG.en.exp, {
  '12.1': {
    lead: 'You simulate the hours alongside of 24 port calls at two terminals, and test the difference. Then a colleague runs your script. Will they get the same p-value? Press the button twice.', lab: { first: 'First three times' }
  },
  '12.2': {
    tab: 'Tag numbers', title: 'The separator that became a date', lead: 'You type the tags of machines and parts into a spreadsheet, and the program wants to be helpful. Look at what remains in the cells.',
    params: { new: 'Tags' }, opts: { new: { old: 'Old tags', new: 'New tags' } }, acts: { clear: 'Remove my own tags' }, reads: { bad: 'Tags damaged' }, lab: { own: 'Try a tag of your own, and press Enter:' },
    q: 'SEP2, the tag of separator 2, has turned into 2-Sep. You now change the format of the column to text. What do you see?', o: ['SEP2', '2-Sep', 'A number such as 46267'],
    tries: ['Change the format to text afterwards. Can you still find out which machine it was?', 'Type a few codes from your own ship: part numbers, tags, voyage numbers with a zero in front.', 'Switch to the new tags. Whose behaviour had to change, that of the program or that of the crew?'],
    find: 'With its usual settings, a spreadsheet replaces what you typed by what it thinks you meant, and it does not tell you. Nobody can restore the original afterwards. The best-known victims are biologists: a considerable part of the gene lists published with papers contained such errors, and in 2020 several human genes even received another name because of them. A part number that loses its zeros is no better off. (Recent versions of some programs allow you to switch this off.) Set the format before you enter anything, or better: let a script read the original file, so that every change is written down and can be checked.'
  },
  '12.3': {
    lead: 'Four bilge wells, two forward and two aft, sounded on three days. Whoever typed this table understands it perfectly. R does not. Carry out the four repairs, in any order you like.',
    lab: { dead: 'blocked?', height: 'Water in the well (cm)', chalk: 'fore', sand: 'aft', fix: { fill: 'Fill in the empty cells: every row says fore or aft' } },
    q: 'The soundings stand in three columns: day 7, day 14, and day 21. What is wrong with that?',
    tries: ['Carry out the repairs one by one. Which one changes the shape of the table?', 'One sounding was written down in millimetres. Would you have noticed that in a logbook of 4 000 rows?', 'Which piece of information do you lose when "blocked?" becomes NA, and where would you write it down? (Somebody has to clear that sounding pipe.)']
  }
});
