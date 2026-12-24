'use strict';
merge(LANG.en.exp, {
  '5.1': {
    lab: {
      say: { pair: { sep: 'Different ships (or engines, or people)', same: 'The same ones, twice' } },
      note: { PT: 'Each ship is its own control, so the variation between ships drops out. The test works on the differences.' },
      case: {
        fert: 'You compare 15 engines on a new cylinder oil with 15 other engines on the old one. After 1000 running hours you measure the wear, which looks roughly normal.',
        hearts: 'You measure the fuel consumption of 12 ships over the same route, before and after their propellers were polished. The changes look roughly normal.',
        sites: 'You note how long ships wait for a berth in three ports, 12 ships per port. Most ships wait a few hours, some wait for days.',
        light: 'You test three lubricating oils on 60 engines, 20 per oil, and measure the wear of the liners. The values look roughly normal.',
        mass: 'You know the speed and the daily fuel consumption of 40 comparable ships within a narrow range of speeds, and you want to know how many tonnes one extra knot costs.',
        flowers: 'You note for 80 inspected ships whether they are older or newer than 15 years, and whether the inspector found a deficiency. Every cell of the table holds at least 10 ships.',
        rare: 'You note for 16 lifeboat drills whether they took place by day or at night, and whether something went wrong. You expect only 4 drills in one of the cells.',
        parasites: 'You count the alarms per watch on 15 watches with one alarm system and 15 watches with another. A few watches were extremely noisy.',
        depth: 'You measure the light at many depths under a survey vessel. It fades quickly at first, then ever more slowly. How strongly do depth and light go together?'
      }
    },
    q: 'You compare the waiting time of ships in two ports, and a few ships waited extremely long. Which test?',
    tries: ['Ask for a few studies and find the test for each of them.', 'Follow the tree for a question from your own ship. Is there a question you cannot answer yet?', 'Which question is missing from this tree? (Experiment 5.5 is about that one.)'],
    find: 'Hardly anyone knows all tests by heart, and you do not need to. Is your question a comparison, a relation, or a link between categories? Is the response a number or a category, and does it look normal? A few answers lead you to the test. The tree assumes one thing without asking: that every measurement comes from an independent unit, such as another ship. If that is not so, no branch is right. Counts, yes-or-no data and censored times have models of their own (modules 9 and 15).'
  },
  '5.2': {
    lead: 'Engines run on three cylinder oils, and you measure how fast their liners wear. On the left you see every engine, on the right the three differences between the oils, with corrected intervals. (The numbers are invented.)',
    params: { a: 'True mean, oil A (µm per 1000 h)', b: 'True mean, oil B (µm per 1000 h)', c: 'True mean, oil C (µm per 1000 h)', sd: 'Standard deviation within a group (µm)', n: 'Engines per oil' }, acts: { again: 'Test other engines' },
    reads: { ba: 'Oil B − oil A', ca: 'Oil C − oil A', cb: 'Oil C − oil B' }, lab: { y: 'Liner wear (µm per 1000 h)', low: 'oil A', medium: 'oil B', high: 'oil C', dx: 'Difference in mean wear (µm per 1000 h)' },
    o: ['All three oils differ', 'At least one oil differs from another', 'Oil A is the best one'],
    tries: ['All three differences are real. Test other engines a few times: which of them keeps appearing and disappearing?', 'Increase the number of engines to 80. Does that difference show up every time now?', 'Make the three true means equal and draw new engines, again and again. How often does the ANOVA raise a false alarm?', 'Raise the spread within the groups from 10 to 30 µm. What happens to F?'],
    find: 'F compares the variation between the groups with the variation within them. A large F means that at least one mean stands apart. Tukey then looks at all pairs, and makes the intervals a little wider to pay for making several comparisons. And these intervals tell you how large each difference is. A pair whose interval contains zero has not been proven equal: with 20 engines per oil, a real difference of 5 µm often stays hidden.'
  },
  '5.3': {
    params: { n: 'Ships per port', out: 'One extreme value in port A', k: 'Ports' }, lab: { y: 'Waiting time (h)', a: 'port A', b: 'port B', c: 'port C', line: 'The horizontal lines show the mean of each group.' },
    lead: 'The waiting times of ships, twice: on the left as you noted them, on the right as ranks (the lowest value gets 1, the next one 2). One test uses the values, the other only the ranks.',
    q: 'One waiting time in port A turns out ten times too large. What happens to the test on the ranks?', why: 'The highest value has the highest rank, whether the ship waited an hour longer than the others or a month.'
  },
  '5.4': {
    title: 'Old ships, new ships, and the inspector', lead: 'An inspector visits 80 ships and notes for each one whether it is older or newer than 15 years, and whether there is a deficiency. Are the two linked? The filled circles are your counts. The rings show what you would expect if age did not matter. (The counts are invented.)',
    params: { a: 'Older, deficiency', b: 'Older, none', c: 'Newer, deficiency', d: 'Newer, none' }, reads: { share: 'With a deficiency, older / newer' }, lab: { r0: 'older', r1: 'newer', c0: 'deficiency', c1: 'none' },
    q: 'Of the older ships, 75% have a deficiency. When do you expect chi-square to be zero?', o: ['When all four counts are equal, and only then', 'When 75% of the newer ships have one too', 'When no newer ship has a deficiency'],
    why: 'The test compares shares. If the share of ships with a deficiency is the same in both groups, then age tells you nothing about deficiencies.',
    tries: ['Change the row of the newer ships until circles and rings match. What do the two shares look like?', 'Divide all counts by five (6, 2, 3, 5). The shares stay the same. What happens to p?', 'Look at those small counts again. How far apart are the chi-square test and the Fisher exact test?'],
    find: 'The expected counts follow from the totals of the rows and the columns alone, as if age and deficiencies had nothing to do with each other. Every cell adds its own distance between observed and expected, and chi-square is the sum. The size of the sample matters as much as the pattern: the same shares with fewer ships prove less. If an expected count drops below about 5, chi-square becomes shaky and the Fisher exact test is safer. (R applies a small correction to a two by two table, and so do we.)'
  },
  '5.5': {
    title: 'Two ships and 240 noon reports', lead: 'One ship gets a fuel additive, another one does not. You take 120 noon reports from each ship, and compute the fuel per nautical mile. In this experiment, the additive does nothing at all.',
    params: { fish: 'Ships per group', read: 'Noon reports per ship', sf: 'Standard deviation between ships (kg per nautical mile)' }, acts: { again: 'Take other ships' },
    reads: { naive: 'p, counting every noon report', fair: 'p, one mean per ship', n: 'Noon reports / ships per group', m1: 'False alarms in 500 studies, every noon report', m2: 'False alarms in 500 studies, per ship' },
    lab: { y: 'Fuel (kg per nautical mile)', c: 'no additive', t: 'additive', key: 'Each cloud is one ship. The line is the mean of that ship.', none: 'impossible with one ship' },
    q: 'You take 120 noon reports of one ship with the additive and 120 of one ship without it. What is your sample size per group?',
    why: 'The additive was given to one ship. The 120 noon reports tell you a great deal about that ship, and almost nothing about ships in general.',
    tries: ['Look at the first p-value, and remember that the additive does nothing. Then take other ships a few times.', 'Run 500 studies. How often does the naive test raise a false alarm?', 'Compare 3 ships with 120 noon reports and 20 ships with 5 noon reports. Which study do you trust?', 'Set the variation between ships to 0. Is the naive test still wrong?'],
    find: 'Noon reports from the same ship resemble each other. A test that counts every report as a separate ship believes it knows far more than it does, and with one ship per group it raises a false alarm in most studies. The remedy is simple: ask to which unit you applied the treatment (the ship, the engine, the cylinder), and analyse one value per unit. More noon reports make each ship more precise. Only more ships tell you something about ships. (Module 14 shows how to use all noon reports honestly.)'
  }
});
