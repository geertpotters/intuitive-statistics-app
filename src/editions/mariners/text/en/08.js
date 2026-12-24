'use strict';
merge(LANG.en.intro, { 8: 'From raw data to a sentence in your report: the whole route, step by step, with a decision at every step.' });
merge(LANG.en.exp, {
  '8.1': {
    lead: 'Thirty steel panels in a ballast tank: ten with the standard coating, ten with treatment 1, and ten with treatment 2. Each panel got a scratch, and after a year you measure how far the rust has crept under the coating. Less is better. You decide at every step. (The data are simulated.)',
    lab: {
      y: 'Rust creep (mm)', n: 'Panels per group', d5: 'a difference of 0.5 mm', d10: 'a difference of 1 mm', res: 'Residual (mm)', dx: 'Difference in rust creep (mm), corrected 95% interval',
      ask: { 1: 'You start with an idea: "the treatments do something". Which version can you test?', 2: 'Ten panels per group, with a standard deviation of about 0.6 mm. What can this design show?', 6: 'The ANOVA says p = 0.005. Now you compare the pairs. What did you find?', 7: 'Which sentence goes into your report?' },
      say: {
        1: { 0: 'The treatments are good for the tank', 1: 'The mean rust creep differs between the three groups' }, 2: { 0: 'Large differences only, of about 1 mm', 2: 'Nothing, 30 panels are always too few' },
        3: { 1: 'Remove the panels that look strange', 2: 'Plot them: treatment 1 seems highest, treatment 2 lowest, and the spreads are roughly alike' }, 4: { 2: 'That does not matter with ten panels per group' }, 6: { 2: 'Treatments 1 and 2 differ, and neither can be told apart from the standard' },
        7: { 0: 'The treatment had a significant effect on corrosion (p < 0.05).', 1: 'Rust crept 0.81 mm less far under treatment 2 than under treatment 1 (95% interval 0.26 to 1.37 mm). Neither treatment could be distinguished from the standard coating.', 2: 'Treatment 2 has no effect compared with the standard coating (p = 0.13).' }
      },
      back: {
        2: { 0: 'With ten panels per group, a difference of 1 mm is found in most studies, one of 0.5 mm in less than half of them. It is better to know that before you start. And note that every panel hangs in the tank on its own here.', 1: 'Look at the orange curve. At ten panels per group, a difference of 0.5 mm stays hidden more often than not.' },
        3: { 1: 'Only if you can show that something went wrong with them. Strange-looking is no reason.' }, 4: { 1: 'The standard coating varies a little more than the two treatments, but not dramatically so. If it had looked bad, Kruskal–Wallis would have been waiting.' },
        5: { 0: 'ANOVA asks whether there is a difference somewhere: F = 6.62, p = 0.005. Tukey will tell you where, with a correction for making three comparisons.', 2: 'That is a test for counts in categories. Here you measured millimetres.' },
        6: { 1: 'Look at the two comparisons with the standard: both intervals contain zero.', 2: 'Only the interval of treatment 2 minus treatment 1 stays clear of zero. The two comparisons with the standard remain undecided, and that is not the same as "no difference".' },
        7: { 1: 'The size of the difference, its unit, its uncertainty, and also what you did not find. Whether 0.81 mm a year matters is up to you as an engineer.', 2: 'You did not show that. The interval runs from −1.01 to +0.11 mm, so a considerable improvement is still possible (experiment 7.5).' }
      }
    },
    q: 'The ANOVA of these panels gives p = 0.005. Is the work done?', o: ['Yes, the treatments work', 'No, you do not know yet which groups differ, and by how much', 'No, p should be below 0.001'],
    tries: ['Go through the seven steps. Pick a wrong answer on purpose now and then, and read the reply.', 'Which step do people on board usually skip?', 'Write your own version of the last sentence, for a trial on your own ship.']
  },
  '8.2': {
    lead: 'A new propeller coating saves fuel, but it costs money. You decided before the trial how much fuel it has to save each day to pay for itself. Now the results are in. What do you advise the owner?',
    params: { d: 'True saving (t per day)', n: 'Days per propeller', need: 'Saving needed to pay for it (t per day)' }, reads: { diff: 'Estimated saving, with 95% interval' },
    lab: { x: 'Fuel saved (t per day)', w: { yes: 'The whole interval lies above the saving that pays for the coating.', small: 'The difference is significant, and even the upper end of the interval does not pay for the coating.', no: 'You see no clear difference, and the interval rules out anything that would pay for the coating.' } },
    q: 'The trial gives p < 0.001. Should the owner buy the coating?', o: ['Yes', 'Only if the saving is large enough to pay for it', 'No'],
    why: 'The p-value says that there is a difference. Whether that difference is worth the money is a question about fuel and prices, not about statistics.',
    tries: ['Keep the true saving at 0.4 t and go from 4 to 2 000 days. Which advice do you give along the way?', 'Try to obtain each of the five answers.', 'Lower the saving that you need to 0.2 t. Did the propeller change? Did the advice?'],
    find: 'There are two questions: is the difference real, and is it large enough to matter? The p-value answers the first one only. The interval answers both, if you lay it next to a limit that you chose beforehand, on technical or economic grounds. That limit does not come out of R. It has to come from you.'
  }
});
