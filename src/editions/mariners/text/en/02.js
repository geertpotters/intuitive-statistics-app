'use strict';
merge(LANG.en.exp, {
  '2.1': {
    lead: 'Each dot is the fuel consumption of one day, as it stands in a noon report, placed on a ruler. Drag a day to another place (or select it and use the arrow keys), and watch what the mean and the median do.',
    params: { sp: 'Ship', n: 'Number of noon reports' }, opts: { sp: { sym: 'A liner, same speed every day', tail: 'A tramp ship, sometimes in a hurry' } },
    acts: { twig: 'Make or correct a typing error', again: 'Take other noon reports' },
    lab: { x: 'Fuel consumption (t per day)', leaf: 'A day with {v} t' },
    q: 'Somebody types 320 instead of 32 in one noon report. Which measure of the centre moves most?',
    why: 'The mean is the point where the ruler balances, so a weight far from the centre pulls hard. The median only asks which day stands in the middle of the queue.',
    tries: ['Drag the thirstiest day further to the right. When does the median notice?', 'Compare the two ships with 41 noon reports. For which one do the mean and the median part ways?', 'Make the typing error, and compare all four numbers before and after. Which two hardly move?'],
    find: 'The mean uses the size of every value, the median only their order. That makes the median (and the interquartile range) robust, and the mean (and the standard deviation) sensitive to extreme values. The gap between mean and median is useful in itself: a mean well above the median points to a tail on the right, and a mean well below it to a tail on the left. For a lopsided variable, such as a delay or a repair time, report the median with the interquartile range.'
  },
  '2.2': {
    title: 'Squaring the tonnes', lead: 'How far do these days lie from their mean? Each distance is drawn as a real square. Drag a day and see which squares grow.',
    params: { n: 'Number of noon reports' }, acts: { again: 'Take other noon reports' }, reads: { dev: 'Deviations from the mean (t)' },
    lab: { x: 'Fuel consumption (t per day)', mean: 'mean {m} t', leaf: 'A day with {v} t', sq: 'squared deviation of one day' },
    q: 'One day lies twice as far from the mean as another one. How much more does it add to the variance?',
    tries: ['Try to make the sum of the deviations anything other than zero.', 'Put all days close together, then drag one of them far away. Which part of the total area belongs to that single day?', 'What is the unit of the variance? Has anybody ever bunkered such a unit?'],
    find: 'Deviations above and below the mean cancel out, always, because the mean is the balance point. Squares do not cancel, and they make distant days count heavily. The variance is the average square (with n − 1 below the line, see the next experiment), in square tonnes. Its square root brings you back to tonnes: the standard deviation, roughly the typical distance between a day and the mean.'
  },
  '2.3': {
    title: 'The missing day', lead: 'The true variance of the daily consumption of this ship is 16 t². Take many small samples of noon reports, compute the variance of each one in two ways, and see where the averages end up.',
    params: { n: 'Noon reports per sample, n' }, lab: { y: 'Average estimate of the variance (t²)' },
    why: 'You measure the distances from the mean of the sample itself, and no other point lies closer to these days. The distances to the true mean would be a little larger.',
    tries: ['Take 1000 samples of 2 days, and then of 30. Where does the correction matter?', 'Compare the shortfall for n = 5 with the readout. Can you guess the rule?'],
    find: 'Dividing by n gives a variance that is too small, by a fraction 1/n on average. The reason is that the sample mean is fitted to the sample. Dividing by n − 1 repairs exactly this. With 2 noon reports the correction doubles the outcome, with 50 you will hardly notice it. R always divides by n − 1.'
  },
  '2.4': {
    lead: 'Three measures of spread for the same ship: the range, the standard deviation, and the interquartile range. You collect more and more noon reports, while the ship and its service do not change.',
    params: { n: 'Number of noon reports', out: 'Typing errors of 320 t' }, acts: { again: 'Take other noon reports' },
    lab: { x: 'Number of noon reports (logarithmic scale)', y: 'Spread (t)' },
    q: 'You read 1000 noon reports instead of 10, from the same ship. What happens to the range?',
    why: 'The range rests on the two most extreme days. The more days you collect, the better the chance that you meet an exceptional storm or an exceptional calm.',
    tries: ['Repeat the sampling a few times. Which of the three lines is the calmest once you have 100 days?', 'Add one typing error to 50 noon reports, and then to 1000. Which measure suffers most, and which one ignores it?', 'With 10 noon reports, how many typing errors do you need before the interquartile range gives in?'],
    find: 'The range depends on two values only, and it creeps upwards with the size of your sample while the ship stays the same. The standard deviation settles down, but a few extreme values inflate it. The interquartile range describes the middle half of the data and hardly notices extremes, until these make up about a quarter of the sample.'
  },
  '2.5': { find: 'A boxplot is excellent for comparing groups, but it shows five numbers and no shape. With two peaks its median can even mark a place where there are no data. The histogram and the violin plot do show the peaks. The number of bins matters: too few hide the structure, too many turn chance into structure. So try a few. Two peaks often mean that your sample holds two populations, such as days at sea and days at anchor.' },
  '2.7': {
    title: 'A few very large spills', lead: 'The size of 500 simulated oil spills in one region. Most of them are small, such as a hose that leaked during bunkering, and a few are enormous. What is a typical spill here?',
    opts: { scale: { raw: 'Raw volume' } }, acts: { again: 'Draw other spills' }, reads: { below: 'Spills below the mean', top: 'Share of all the oil that comes from the 25 largest spills' },
    lab: { x: 'Volume of the spill (litres)', xlog: 'log10 of the volume' },
    q: 'On the raw scale, how many of the spills lie below the mean?',
    why: 'A handful of very large spills pulls the mean up, away from the ordinary ones. Half of the spills lie below the median, by definition, but far more lie below the mean.',
    tries: ['Switch to the log scale. What happens to the distance between mean and median?', 'Shorten the tail to 0.1. Do you still need a logarithm?', 'Make the tail as long as possible. What part of all the oil comes from 25 spills?'],
    find: 'The size of spills, accidents, and claims usually has a long tail to the right, and then the raw mean describes hardly any single event. The logarithm pulls in the tail. The distribution becomes roughly symmetrical and the mean falls back on the typical spill. That does not make the large spills unimportant: most of the oil comes from them. The scale is chosen to fit the shape of the data, and the question decides which number you report.'
  }
});
