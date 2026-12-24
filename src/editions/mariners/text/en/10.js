'use strict';
merge(LANG.en.exp, {
  '10.1': {
    title: 'The coating that was a calendar',
    lead: 'Twenty-four steel panels, of which twelve have a new coating, go through the salt spray cabinet in two runs. The second run reads differently from the first, as cabinets do. Decide which panels go into which run, or tap a panel to move it.',
    params: { eff: 'True effect of the new coating' }, acts: { again: 'Take other panels' },
    lab: { at: 'Panel {n} with the new coating, move to the other run', ac: 'Panel {n} with the old coating, move to the other run', hint: 'Tap a panel to move it to the other run.', y: 'Rust creep (mm)', c: 'old coating', t: 'new coating' },
    q: 'All panels with the new coating were in run 1 and all others in run 2. How do you correct for the run afterwards?',
    why: 'The new coating and "run 1" are the same panels. Any difference can come from either, and the data contain nothing to tell the two apart.',
    tries: ['Start with the panels as they came in, and compare the estimate with the truth. Then turn the difference between the runs around.', 'Move one single panel with the new coating to the other run. What becomes possible?', 'Choose half of each group per run. Does it still matter how large the difference between the runs is?', 'Let the lot decide a few times. Is the layout always balanced?'],
    find: 'If the run and the coating coincide, no analysis can separate them, and the trial is lost, however precisely you measured. If both groups appear in both runs, the difference between the runs becomes a nuisance that you can put into the model. A lot usually takes care of that, and blocking (half of each group in every run) guarantees it. Both cost you nothing but a little thought before you start. The same trap waits on board: a new setting on the outward voyage, and the old one on the way home.'
  },
  '10.2': {
    title: 'Twenty-four bottles, how many engines?', lead: 'You have money for 24 analyses of the iron content of lubricating oil. Do you sample 24 engines once, or 3 engines 8 times each? Each cluster in the left graph is one engine.',
    params: { wells: 'Bottles per engine', sa: 'Standard deviation between engines', sw: 'Standard deviation between bottles of one engine' },
    reads: { a: 'Number of engines', claim: 'Standard error if you count bottles' }, lab: { x: 'Engine', y: 'Iron in the oil (ppm)', wx: 'Bottles per engine', kclaim: 'what you believe if every bottle counts' },
    q: 'You always pay for 24 analyses. Which plan gives the most precise mean for this type of engine?', o: ['1 engine, 24 bottles', '3 engines, 8 bottles each', '24 engines, 1 bottle each'],
    why: 'The engines differ from each other, and only more engines can average that out. More bottles per engine only average out the noise of the sampling and the laboratory.',
    tries: ['Go from 1 to 24 bottles per engine, and follow both lines in the right graph.', 'Set the variation between engines to 0. Do the two kinds of replicates still differ?', 'Make the bottles very noisy (4) and the engines nearly equal (0.5). When do extra bottles pay off?'],
    find: 'The bottles are technical replicates: they tell you more about the same engine. The engines are the true replicates, and your conclusion is about engines. If you count bottles, you obtain a small standard error that you have not earned. Extra bottles are useful when the sampling itself is noisy, but average them per engine before you do anything else. (In practice it costs more to reach another engine than to fill another bottle, so the best plan is often a compromise.)'
  },
  '10.3': {
    lead: 'In the bridge simulator you compare a new display with the old one. You can test eight officers per day, so 24 officers take three days. And no two days are alike: another instructor, another scenario. How do you keep the days out of your result?',
    params: { eff: 'True effect of the new display' }, reads: { n: 'Officers with the new display, per day' }, lab: { y: 'Score in the exercise', yadj: 'Score, corrected for the day', c: 'old display', t: 'new display', bx: 'Effect of the new display, with 95% interval' },
    q: 'Every day, four officers use the new display and four the old one. You forget to put the day into the model. What happens?',
    tries: ['With four of each per day, switch the day in the model on and off. What happens to the estimate, and what to the interval?', 'Now assign all officers by lot. How is the new display spread over the days?', 'Set the difference between the days to 0. Does it hurt to have the day in the model?'],
    find: 'A block is a group of units that resemble each other: one day, one ship, one watch. If every treatment occurs in every block, you compare like with like, and the model can remove the difference between the blocks from the noise. You then find effects that would otherwise drown. The rule of thumb: block what you know, and leave the rest to the lot.'
  },
  '10.4': {
    lead: 'A new antifouling coating lowers the extra fuel that a fouled hull costs, on ships that sail nearly all the time. Does it do the same on ships that often lie idle at anchor? You test all four combinations of use and coating. (Invented numbers.)',
    params: { ge: 'Effect of lying idle', dr: 'Effect of the new coating on busy ships', ix: 'Interaction: extra effect of the coating on idle ships', n: 'Ships per combination' }, reads: { e0: 'Effect of the coating, busy ships', e1: 'Effect of the coating, idle ships', avg: 'Average effect of the coating' },
    lab: { y: 'Extra fuel through fouling (%)', b0: 'old coating', b1: 'new coating', a0: 'busy ships', a1: 'idle ships' },
    o: ['The coating has no effect', 'The coating has the same effect on both kinds of ships', 'The two kinds of ships do not differ'], why: 'Parallel lines rise or fall by the same amount. The effect of the coating does not depend on the use of the ship, so there is no interaction.',
    tries: ['Set the interaction to 0. What do the lines do, and what does its p-value do?', 'Set the effect of the coating to −3 and the interaction to 5. What happens to the average effect of the coating, and which owner would that number help?', 'Reduce the number of ships to 3. Can you still trust the picture?'],
    find: 'Lines that are not parallel show an interaction: the effect of one factor depends on the other. Then the average effect is a poor summary, as in the starting situation, where the coating saves fuel on busy ships and does nothing on idle ones. (Many coatings need the flow of the water to keep them clean.) So report the interaction first. You only see it because you tested all combinations. Had you tested the coating on busy ships alone, you would have missed the story. Module 13 goes further into this.'
  }
});
