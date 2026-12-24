'use strict';
merge(LANG.en.exp, {
  '3.1': { find: 'The coefficient runs from −1 to +1. The sign gives the direction, the size says how tightly the points follow a straight line. It has no unit, so it does not matter whether you measure in metres or in nautical miles. It does not tell you how much y changes when x changes: that is the slope, the subject of module 6. And in a small sample, one distant point can create or destroy a correlation.' },
  '3.2': {
    title: 'The engine that breaks the coefficient', lead: 'A diesel engine needs the least fuel per kilowatt-hour near 75% load. If it runs slower it wastes fuel, and if you push it towards full load it wastes fuel again. Choose the range of loads in which you measure. (The numbers are invented: the curve of your own engine is in its test report.)',
    params: { lo: 'Lowest load (%)', hi: 'Highest load (%)' },
    lab: { x: 'Engine load (% of maximum continuous rating)', y: 'Specific fuel oil consumption (g/kWh)', pt: '{t}% load: {a} g/kWh' },
    q: 'You measure from 50 to 100% load and find a clear hollow. What will r be, roughly?',
    why: 'The fall and the rise cancel out, so no straight line does better than a flat one. The coefficient answers its own question honestly: there is no linear trend.',
    tries: ['Find a range in which r is above 0.9, and another one in which it is below −0.9.', 'Lower the highest load to 85%. What does the sign of r follow now?', 'Go back to 50 to 100% and compare r with ρ. Do ranks help?', 'Switch to the quadratic curve. What happens to R²?'],
    find: 'A correlation near zero means that there is no linear association. It does not mean that there is no association. The same engine gives r near +1, 0 or −1, depending on the range of loads you happen to study. Ranks only repair a relation that keeps rising or keeps falling, so they do not help with a hollow. What does help is a model with the right shape. And you only know that shape after you have looked at the graph.'
  },
  '3.3': {
    lead: 'We leave the ship for a moment, for the best known example of all. In twenty regions, the number of storks goes together with the number of births at home. Four different worlds can produce this graph. How do you find out in which one you live?',
    find: 'Four worlds, one graph: the coefficient sees two columns of numbers and never the story behind them. New data unmask a coincidence. Holding the third variable constant unmasks a confounder, but only one that you thought of and measured. An experiment does more: if you assign the storks by lot, you cut every arrow that points to them, also those you do not know. On board, the third variable is often something ordinary, such as the size of the ship, its age, or the weather. Which one connects the number of inspections of a ship with its number of deficiencies?'
  },
  '3.4': {
    title: 'Are tugs dangerous?', lead: 'Ships come alongside with the help of tugs, and afterwards the pilot scores the safety margin that was left. Some manoeuvres took place in calm weather, others in a strong wind. Look at all manoeuvres together first.',
    params: { gap: 'How much smaller the margin is in a strong wind', dose: 'How much more tug power in a strong wind (× 10 t)', slope: 'True effect of 10 t of extra tug power' },
    opts: { view: { pool: 'All manoeuvres together' } }, acts: { again: 'Record other manoeuvres' },
    reads: { all: 'Correlation, all manoeuvres', mild: 'Correlation, calm weather', severe: 'Correlation, strong wind' },
    lab: { x: 'Bollard pull of the tugs together (t)', y: 'Safety margin (score)', mild: 'calm weather', severe: 'strong wind' },
    q: 'In both kinds of weather, more tug power goes with a larger margin. Can the trend over all manoeuvres go down?',
    why: 'If the manoeuvres in a strong wind get the most tug power and end with a smaller margin anyway, their cloud lies lower and further to the right. A line through both clouds then goes down.',
    tries: ['Look at all manoeuvres together. Would you send the tugs home? Now split the groups.', 'Bring the difference in tug power to 0. What happens to the paradox?', 'Build the mirror image: tugs that make things worse in both kinds of weather and seem to help overall.'],
    find: 'This is the paradox of Simpson: a trend that holds in every group turns around when you put the groups together. Here the weather is a confounder, since it determines both the number of tugs and the margin. The arithmetic is correct in both cases. The question is which comparison is fair, and only knowledge of the manoeuvres can answer that. So before you pool: which groups may be hiding in these data?'
  }
});
