'use strict';
merge(LANG.en.exp, {
  '4.1': {
    title: 'A hundred notebooks, five of them wrong', lead: 'A hundred officers each note their own sample of passages on the river of module 1, and each computes a confidence interval. The true mean is 390 minutes. How many of the intervals contain it?',
    params: { n: 'Passages per study' }, lab: { x: 'Mean duration (min)' }, q: 'You note four times as many passages per study. What happens to the share of 95% intervals that miss?',
    tries: ['Go from 30 to 120 passages. What changes, and what does not?', 'Set the level to 50%, and then to 99%. What do you pay for more confidence?', 'Pick one interval with your finger and cover the line of the true mean. Could you tell whether it is one of the misses?']
  },
  '4.2': {
    lead: 'A ship gets a new hull coating, and you compare the daily fuel consumption before and after. The upper graph shows which differences chance alone would give you if the coating changed nothing. Then move the difference that you observed.',
    params: { d: 'Observed saving (t per day)', sd: 'Standard deviation of the days (t)', n: 'Noon reports per coating' },
    lab: { x: 'Old coating minus new coating (t per day)' },
    tries: ['Move the difference until p is just below 0.05. What happens to the interval at that same moment?', 'Keep the difference at 2 t, and change the number of noon reports. When does the same difference become surprising?', 'Find a large difference with a large p-value. How do you explain that?']
  },
  '4.3': {
    title: 'A hundred kilograms, highly significant', lead: 'Two coatings differ by a hundred kilograms of fuel per day on average, on a consumption of 30 tonnes. Nobody on board would notice. Now collect more and more noon reports, from a whole fleet of identical ships.',
    params: { d: 'True difference (t per day)', n: 'Noon reports per coating' }, acts: { again: 'Collect other noon reports' },
    reads: { rel: 'Difference, as a part of the consumption', over: 'Chance that a random day with coating B is the thirstier one' },
    lab: { x: 'Fuel consumption (t per day)', plants: 'The days with the two coatings', a: 'coating A', b: 'coating B', dx: 'Difference in mean consumption (t per day)' },
    q: 'The true difference is a hundred kilograms. Can it become highly significant?', o: ['No, it is too small', 'Yes, with enough noon reports', 'Only by accident'],
    why: 'More noon reports make the standard error smaller, without end. Sooner or later any difference that is not exactly zero falls outside the noise.',
    tries: ['Keep the difference at 0.1 t and go from 10 to 100 000 noon reports. Watch p, and watch the two upper curves. Which of them changes?', 'Set the difference to 0.02 t with 100 000 noon reports. Is that significant?', 'Now the opposite: 2 t with 10 noon reports per coating. Repeat this a few times. Is an important difference always significant?'],
    find: 'The p-value says whether you can see a difference through the noise. It does not say whether that difference matters. With a very large sample, nearly everything becomes significant. With a very small one, an important effect can remain hidden. So report the size of the effect, with its unit and its interval, and let the price of the fuel (and of the docking) decide.'
  },
  '4.4': {
    params: { d: 'True saving (t per day)', sd: 'Standard deviation of the days (t)', n: 'Noon reports per coating' }, reads: { need: 'Noon reports per coating for 80% power' }, lab: { x: 'Observed difference (t per day)' },
    q: 'You want to find a saving that is half as large. How many noon reports do you need?', why: 'It is the square root again. The standard error must become half as large, and that takes four times the noon reports.',
    tries: ['Lower α from 0.05 to 0.001, to be on the safe side. What happens to the missed effects?', 'How many noon reports per coating does a saving of 2 t require, with a standard deviation of 3 t? And one of 1 t?', 'Set the number of noon reports to 5. If this were your trial, would you start it?'],
    find: 'You can lose in two ways: you claim an effect that does not exist, or you miss one that does. With the same number of days, lowering one risk raises the other. Only more data (or less noise) lower both. Every alarm on the bridge has the same problem: a sensitive setting gives false alarms, a tolerant one misses the real event. Power is the chance that you find an effect of a given size, and you compute it before you start. For 2 t with a standard deviation of 3 t, you need 37 noon reports per coating to reach 80%.'
  },
  '4.5': {
    lead: 'The saving is real, and it is the same every time. Thirty ships run the same trial, each with its own days. Here are their thirty p-values.',
    params: { d: 'True saving (t per day)', n: 'Noon reports per coating' }, acts: { again: 'Run thirty other trials', many: 'Run 1000 trials' }, reads: { sig: 'Trials with p below 0.05', many: 'Out of 1000 trials, significant' }, lab: { x: 'Trial', pt: 'Trial {i}: p = {p}' },
    q: 'Thirty ships run the same trial on a real saving of 2 t, with 15 noon reports per coating. How alike are their p-values?',
    tries: ['Take 60 noon reports per coating. Does the dance calm down?', 'Remove the effect altogether. How many of the 30 trials still report something?', 'Imagine that the supplier only shows you the blue trials. What would you believe?'],
    find: 'A p-value is no fixed property of an effect. It is one more draw from a distribution. With 15 noon reports per coating, fewer than half of the trials find this real saving, and the others report "nothing". That does not mean that the trials contradict each other. A trial with enough power calms the dance, and repeating a trial teaches you more than staring at one p-value of 0.049.'
  }
});
