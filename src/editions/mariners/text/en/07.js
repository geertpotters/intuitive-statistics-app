'use strict';
merge(LANG.en.exp, {
  '7.1': {
    lead: 'With the new stowage software a crane handles 103 containers per shift, with the old one 100. Both numbers are correct, and they stay correct. Now choose where the axis starts.',
    params: { a: 'Old software', b: 'New software' }, reads: { look: 'New bar, compared with the old one' }, lab: { c: 'old', t: 'new' },
    tries: ['Move the start of the axis from 0 to 99. At which point would you call the graph misleading?', 'Let the old software win: 103 against 100. Does the trick work in both directions?', 'Open the R code. Why is a graph with points allowed to start at 95?']
  },
  '7.2': { find: 'A significance level of 5% holds for one test. In a series, the chance of at least one false alarm grows quickly: 1 − 0.95 to the power of the number of tests, or 64% for 20 tests. So nobody made a mistake if one of the 20 trends that you follow is significant. It is what you should expect if nothing happens at all. The next experiment shows two ways to correct for this.' },
  '7.3': {
    title: 'Ten thousand sensors and one honest list', lead: 'A fleet sends the readings of 10 000 sensor channels to the office. You compare engines with a developing fault with healthy ones. Only a few channels really change (orange). Every dot is a channel: the further to the side, the larger the change, and the higher, the smaller its p-value.',
    params: { real: 'Channels that really change', n: 'Engines per group' }, reads: { found: 'Channels on your list' }, lab: { kreal: 'channel that really changes' },
    q: 'Without any correction, about how many of the 9 800 channels that do not change will end up on your list?',
    tries: ['Compare the three rows of the table. Which list would you send to an engineer who has to go and check every channel on board?', 'Set the number of real channels to 0. Which methods still give you a list?', 'Take 4 engines per group. Which method suffers most?', 'And with 20 engines per group?'],
    find: 'Without a correction, most of the list is false. Bonferroni divides the threshold by the number of tests: hardly any false alarm gets through, but many real channels are lost as well. Benjamini–Hochberg makes another promise: on average, at most about 5% of the list is false. It therefore finds far more real channels, in exchange for a few false ones. For a list that somebody will check on board, that is usually the better deal. A crew that receives hundreds of false alarms soon stops looking at any of them.'
  },
  '7.4': {
    lead: 'A fuel additive does nothing at all. But the first test disappoints you, so you look a little further: another measurement, one type of engine, one route… Each step sounds reasonable.',
    params: { n: 'Ships per group' }, acts: { again: 'Take other ships' },
    lab: { y0: 'fuel consumption', y1: 'exhaust temperature', y2: 'soot', name: { all: 'fuel consumption, all ships', var: '{a}, all ships', sp: '{b}, engine type {a} only', plot: '{b}, route {a} only', mon: '{b}, month {a} only' }, paper: 'Your brochure: "The additive has a significant effect ({t}, {p})." Nobody will know about the other tests, unless you tell them.' },
    q: 'The additive does nothing. You try three measurements, two types of engine, three routes, and three months. How often do you find something with p < 0.05?',
    tries: ['Take the steps one by one. At which step do you find your first significant result?', 'Repeat 500 times at step 0, and again at step 5.', 'More ships must help. Or do they? Try 60 per group.'],
    find: 'The steps are: (1) two more measurements, (2) each type of engine, (3) each route, (4) each month, (5) leaving out the outliers. None of them is fraud, and every number is real. But whoever searches until something turns up will nearly always find it, and more ships do not help. Reporting only the winner is cherry-picking. Pretending that you had predicted it is HARKing: hypothesizing after the results are known. Exploring is fine, as long as you say how many tests you ran, and test the find again on new data. So when a supplier shows you one splendid graph, ask how many graphs were made.'
  },
  '7.5': {
    lead: 'A new cooling setting lowers the temperature of the cylinder liners, and you know by how much, since you set it yourself. A small trial with 4 engines per group finds "no significant effect". What may you conclude from that? (Invented numbers, and no operating limit.)',
    params: { d: 'True effect (°C)', n: 'Engines per group', need: 'Smallest effect that matters (°C)' }, acts: { again: 'Take other engines', many: 'How often would this trial find it?' }, reads: { pw: 'Trials that would reach p < 0.05' },
    lab: { y: 'Liner temperature (°C)', c: 'old setting', t: 'new setting', x: 'Decrease in liner temperature (°C)' },
    q: 'Eight engines, p = 0.30. What do you conclude?', o: ['The new setting does not work', 'This trial cannot tell whether the setting works', 'The setting works, but only a little'],
    why: 'With so few engines, even a considerable effect usually drowns in the noise. Look at the interval: it contains zero, but it also contains effects that matter.',
    tries: ['Take other engines a few times. How often do you find the effect?', 'How many engines per group do you need to find it nearly always?', 'Set the true effect to 0. How many engines do you need before you may say that there is no effect that matters?'],
    find: 'Not significant means that you did not detect a difference. That is a statement about your trial, not about the cooling. Look at the interval instead. If it is wide and reaches into the effects that matter, the honest conclusion is that you do not know. Only a narrow interval that stays below everything that matters lets you say that there is no relevant effect, and that usually takes a large trial. An accident report that found no cause has not shown that there was none.'
  }
});
