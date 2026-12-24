'use strict';
merge(LANG.en.intro, { 16: 'What if there is no formula, or you do not trust its assumptions? Then let the computer repeat the study, with the data you have.' });
merge(LANG.en.exp, {
  '16.1': {
    lead: 'You have one sample of waiting times (hours) at an anchorage, and you want an interval for their median. There is no simple formula. Then draw a new sample from your sample, with replacement, and again, and again...'
  },
  '16.2': {
    lead: 'A port introduces a new booking system, and you compare waiting times (hours) under both systems. If the system makes no difference, the labels "old" and "new" mean nothing either, and you may shuffle them. How often does shuffling alone give a difference as large as yours?',
    params: { b: 'True mean with the new system (old: 5)', n: 'Ships per group' }, lab: { a: 'old system', b: 'new system' },
    tries: ['Shuffle one by one, and follow the colours: they show where each value came from.', 'Shuffle 1 000 times and compare the three p-values.', 'Set the true mean of the new system to 5 and take other data a few times. Do small p-values still occur?', 'Take 4 ships per group. How small can the p-value become, at best?']
  },
  '16.4': {
    lead: 'You ask ships to report their waiting time, and only those that waited long take the trouble. So the lowest part of the population never reaches your sample. Does the bootstrap notice?', params: { n: 'Number of reports' }, lab: { x: 'Waiting time (h)', in: 'can be reported', out: 'never reported' },
    find: 'Resampling repeats what is in the sample, the bias included. The interval only tells you how much your result would wobble if you repeated the same study with the same form. It says nothing about who never filled it in. That was the message of the very first module, and it is a good one to end with: no method, however clever, replaces a good sample. So think about the silent ships first.'
  }
});
