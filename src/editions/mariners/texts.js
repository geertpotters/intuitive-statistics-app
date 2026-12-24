/* The mariners edition: the English texts that differ from src/lang/en.js. A text that is not here is taken from there. */
'use strict';
{
  const merge = (a, b) => { for (const k in b) a[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge(a[k], b[k]) : a[k] = b[k]; return a; };
  merge(LANG.en, {
    ui: {
      title: 'Intuitive Statistics for Mariners',
      simulated: 'The data in this app are simulated and the numbers are invented, except for the ship damage data in 9.6, which come with R (MASS::ships). Nothing in this app is an operational limit.'
    },
    modules: { 1: 'Thinking statistically at sea', 9: 'Generalized linear models' },
    intro: {
      1: 'You never see all the voyages, only a sample of them. What does that sample tell you, and how far can it be wrong?',
      9: 'The pilot boards or does not, an engine starts or does not, a number of alarms in a watch: such data do not follow a straight line with normal errors. How do we model them?'
    },
    exp: {
      '1.1': {
        title: 'One river, many samples',
        lead: 'You want to know how long an inbound passage takes on average, from the pilot station to the berth. You cannot time every ship, so you note a few. (The river in the course has 20 000 passages. This one has 300, so that you can see each of them. Larger ships take longer here, so a large ship in the drawing is a slow passage.)',
        params: { n: 'Passages per sample' }, acts: { again: 'Take another sample' },
        reads: { pop: 'Mean of all passages', cur: 'Mean of this sample', off: 'This sample is off by', range: 'Samples so far, lowest to highest' },
        lab: { x: 'Mean duration (min)', lake: 'all passages', catch: 'this sample', earlier: 'earlier samples', fish: 'Passage of {v} min' },
        q: 'You take two samples, with 30 passages each time. Will the two means be the same?',
        o: ['Yes, it is the same river', 'Almost never', 'Only if the samples are random'],
        why: 'The traffic stays the same, but each sample holds other ships. Random sampling does not prevent this: it is what makes the differences predictable.',
        tries: ['Take ten samples of 3 passages. Then set the size to 60 and take ten more. What happens to the spread of the marks?', 'Find a sample of 5 passages that is off by more than 40 minutes. Would you have known, without seeing the whole river?'],
        find: 'The mean of all passages is a parameter: one fixed number, which you never get to see. The mean of a sample is a statistic: you know it, but another sample gives another number. This variation between samples is no mistake of yours. It is there every time you work with a sample, whether it holds passages, noon reports, or bottles of lubricating oil, and larger samples make it smaller.'
      },
      '1.2': {
        title: 'A thousand notebooks',
        lead: 'In reality you do your study once. Here you can do it a thousand times, write down the mean of each sample, and look at the collection of means.',
        params: { shape: 'Shape of the traffic', sd: 'Spread of the passages, σ (min)', n: 'Passages per sample, n' },
        acts: { one: '1 sample', hundred: '100 samples', thousand: '1000 samples' },
        reads: { trips: 'Samples so far', sdl: 'Spread of the passages (SD)' },
        lab: { x: 'Duration (min)', top: 'All passages, with your latest sample', bottom: 'The mean of every sample', bar: '{k} samples with a mean of {a} to {b} min' },
        q: 'You want the means to spread half as much. How many more passages do you need per sample?',
        o: ['Twice as many', 'Four times as many', 'It depends on the shape of the traffic'],
        why: 'The sample size sits under a square root. Halving the spread takes four times the passages, whatever the traffic looks like.',
        tries: ['Take 1000 samples with n = 10, then with n = 30 and with n = 100. How much more precise does ten times the effort make you?', 'Bring the spread of the passages down from 60 to 30 minutes, as on a river without locks. Before you look: will the lower graph become wider or narrower?', 'Which sample size gives a standard error of about 6 minutes?', 'Choose the traffic with two peaks (some ships sail straight in, others wait for the tide) and n = 1. Then raise n to 2, 5 and 30. When do the two peaks disappear from the lower graph?'],
        find: 'Two different questions, two different numbers. The standard deviation says how much the passages differ from each other, and it does not shrink when you note more of them. Whoever has to receive one ship needs that number. The standard error says how much your mean would differ from sample to sample, and it equals σ/√n. All these collections of means lie around the true mean: a fair sample is unbiased, even when it misses. The simulation and the formula agree, which is why you may trust the formula when you can afford only one study. The means also form a bell shape, even when the traffic does not.'
      },
      '1.3': {
        title: 'More ships cannot mend the net',
        lead: 'In one sample every passage has the same chance. The other one comes from the ships that you see on AIS, so large ships are more likely to be in it than small ones, and on this river large ships take longer. Both samples keep on growing.',
        params: { k: 'How strongly the second sample favours large ships', n: 'Passages noted so far' }, acts: { again: 'Start two new samples' },
        reads: { fair: 'Fair sample', sel: 'Selective sample', bias: 'Bias of the selective sample' },
        lab: { x: 'Passages noted (logarithmic scale)', y: 'Estimated mean duration (min)', fair: 'fair sample', sel: 'selective' },
        q: 'The selective sample has 50 passages and its mean is too high. What happens after 5000 passages?',
        why: 'More passages make the estimate steady. They do not make it right, because every extra passage goes through the same filter.',
        tries: ['Set the preference to 0. The two samples should now tell the same story.', 'Set it to 0.3 and compare the samples at 10 passages, then at 5000. At which size could you still mistake the bias for chance?'],
        find: 'More data reduce noise and leave bias untouched. The selective sample even becomes more dangerous as it grows: the estimate looks ever more certain, around the wrong value. AIS is such a filter, because many small vessels do not have to carry it. A database of accidents is another one: a study of the years 2005 to 2009 estimated that about half of all ship accidents had never been reported. A flag with many accidents in the database may have dangerous ships or honest captains. The remedy is a better sample and not a bigger one.'
      },
      '1.4': {
        title: 'Two ways to miss your position',
        lead: 'Your ship lies alongside, at a position that is known exactly. The positioning system gives one fix after another. The centre of the target is the true position, every dot is one fix, and each ring stands for 10 metres.',
        params: { bias: 'Systematic error (rings), to the east and to the north', sd: 'Random error (rings)', n: 'Number of fixes' }, acts: { again: 'Take new fixes' },
        reads: { verdict: 'This system is', off: 'Average, distance from the truth (rings)', spread: 'Spread of the fixes (rings)' },
        lab: { shot: 'one fix' },
        q: 'A system is precise and inaccurate. Which remedy works?', o: ['Take more fixes', 'Check it against another method', 'Both work equally well'],
        why: 'Repetition averages out random error. A systematic error is the same each time, so it survives any number of repetitions. You only find it when you compare with something else, such as a bearing.',
        tries: ['Make all four combinations: precise or not, accurate or not.', 'Take a large spread without bias, and go from 5 to 200 fixes. What does the average do?', 'Now add a bias of 1.8 rings and do the same.'],
        find: 'Precision is about the spread of the fixes, accuracy about the distance between their average and the true position. The two are independent. More fixes bring the average of an imprecise system closer to the truth, but they never correct a bias. If you plot a WGS84 position without correction on a paper chart with another datum, you can be more than 150 metres off, although all your fixes agree with each other. The same goes for a pressure gauge that nobody has calibrated. A small standard error is therefore a claim about precision only. (Here we call a system precise when the spread is at most one ring, and accurate when the bias puts it at most one ring from the centre. In your own work, you set that limit.)'
      },
      '9.1': {
        tab: 'Pilot transfer',
        lead: 'At each wave height from 0 to 5 metres, a number of ships ask for a pilot. You count how often the transfer goes ahead. Move the two sliders until the curve runs through the data. Then let the computer try. (The numbers are invented and do not belong to any pilot station.)',
        params: { n: 'Requests per wave height' }, acts: { again: 'Repeat the count' },
        reads: { ld: 'H50 of your curve (m)', or: 'Odds ratio per metre', ldb: 'H50 of the best fit (m)' },
        lab: { x: 'Significant wave height (m)', y: 'Proportion of transfers', pt: 'Waves of {d} m: {a} of {n} transfers went ahead', out: '{v}, outside the wave heights observed' },
        q: 'H50 is the wave height at which half of the transfers go ahead. Which quantity gives it?',
        why: 'At H50 the probability is one half, so the odds are 1 and the log-odds are 0. Solving β₀ + β₁ × height = 0 gives −β₀/β₁.',
        tries: ['Find the curve with the smallest misfit you can, and only then show the best fit.', 'Set β₀ to 6 and β₁ to −2, the values with which these data were simulated. Then raise β₀ to 8, for a tender that handles waves better. In which direction does H50 move?', 'Double both β₀ and β₁. What happens to H50, and what happens to the shape?', 'Use 5 requests per wave height and repeat the count a few times. Compare how much the best fit moves with 200 requests per wave height.'],
        find: 'Logistic regression looks for the S-curve with the smallest misfit, exactly as you did by hand. The curve can never leave the range from 0 to 1, which a straight line would do. The slope says how sharply the chance of a transfer drops: its exponent is the odds ratio, the factor that multiplies the odds for each extra metre. H50 follows from both coefficients together: −β₀/β₁. (Toxicologists call the same quantity the LD50.) It is a description and not a safe limit, because nobody sends a colleague down a pilot ladder with the toss of a coin.'
      },
      '9.2': {
        lead: 'An engine starts at the first attempt with a certain probability. You can express that chance as a probability, as odds, or as log-odds. Choose a probability, then take a step on the log-odds scale.'
      },
      '9.3': {
        opts: { fam: { normal: 'A speed' } }, words: { binomial: 'the answer is yes in {m}% of the cases' },
        q: 'You switch from a speed to a count. Which of the three parts stays the same?'
      },
      '9.4': {
        lead: 'You count the deficiencies that port state control finds per inspection, on newer ships and on older ones. The bars show the inspections, the line shows what the fitted model expects.',
        params: { l0: 'True mean, newer ships', l1: 'True mean, older ships', n: 'Inspections per group' }, acts: { again: 'Inspect other ships' },
        reads: { lo: 'Newer, mean and variance', hi: 'Older, mean and variance' },
        lab: { x: 'Deficiencies per inspection', c: 'newer ships', m: 'older ships', pt: '{y} deficiencies: {k} inspections' },
        q: 'Newer ships have 3 deficiencies on average, and the rate ratio is 2. How many do you expect on an older ship?',
        tries: ['Switch to normal errors. Which impossible numbers of deficiencies does this model expect on the newer ships?', 'Compare the mean and the variance in both groups. Which assumption of linear regression is in trouble?', 'Repeat with 30 inspections per group a few times, then with 10. How far does the estimated rate ratio move from the true one?', 'Make the two true means equal. How often does the interval of the rate ratio contain 1?'],
        find: 'In Poisson regression, effects multiply. The exponent of the coefficient is a rate ratio: the factor by which the expected count changes. The spread grows along with the mean, because the variance of a Poisson count equals its mean. A linear model assumes one spread for both groups, so it is too wide for the small counts and too narrow for the large ones, and it reserves room for negative numbers of deficiencies.'
      },
      '9.5': {
        title: 'When alarms come in bursts',
        lead: 'You count the alarms per watch in the engine room, before and after an update of the alarm system. One tripping pump sets off a whole series, so the counts vary more than a Poisson model allows. What does that do to your conclusion?',
        params: { n: 'Watches per group' }, acts: { again: 'Repeat the count' },
        lab: { c: 'before', t: 'after', y: 'Alarms per watch', pt: '{y} alarms' },
        q: 'The update changes nothing, but the counts vary far more than Poisson allows. What does the Poisson model do?',
        o: ['It finds nothing', 'It often reports a significant difference', 'It refuses to fit'],
        tries: ['Compare the two standard errors at θ = 2, and again at θ = 20. What happens to the deviance divided by its degrees of freedom?', 'Set the rate ratio to 1 and run 500 studies with θ = 1, and again with θ = 100. When may you trust the Poisson model?', 'Go back to θ = 2 and a rate ratio of 1.5. How many watches does the negative binomial model need to find the difference in most studies?'],
        find: 'The Poisson model assumes that the variance equals the mean. You can check this cheaply: the residual deviance divided by its degrees of freedom should be close to 1, and a much larger value is a warning. The negative binomial model adds one parameter, θ, and the variance becomes λ + λ²/θ (with λ for the mean). When θ is small, the Poisson model gives standard errors that are far too small, and finds differences that do not exist. When θ is large, the extra term vanishes and the two models agree. With few watches the negative binomial model also exceeds 5% a little, since θ itself has to be estimated from the data.'
      },
      '9.6': {
        tab: 'Exposure', title: 'The most dangerous ship',
        lead: 'These are real data: the number of damage incidents for five types of ship, A to E, and the number of months that these ships were in service. Start with the incidents.',
        params: { see: 'What do you compare?' }, opts: { see: { count: 'Incidents', service: 'Months of service', rate: 'Incidents per 1000 months' } }, acts: {},
        reads: { most: 'Most incidents', sea: 'Most months of service', worst: 'Highest rate', ratio: 'Rate of type E compared with type B' },
        lab: { x: 'Type of ship', y: { count: 'Incidents', service: 'Months of service (thousands)', rate: 'Incidents per 1000 months' }, most: 'highest value', ci: '95% interval (Poisson)', pt: 'Type {k}: {y} incidents in {t} months, or {r} per 1000 months', look: 'compare the rates first' },
        q: 'Type B has 253 incidents, more than the four other types together. What does this tell you about type B?',
        o: ['It is the most dangerous type', 'It is sailed by the worst crews', 'Nothing yet'], a: 2,
        why: 'A count means nothing without its exposure. As long as you do not know how long these ships were in service, you cannot compare them.',
        tries: ['Look at the months of service. Why does type B have so many incidents?', 'Now look at the rates. Which type would you avoid, and which one would a newspaper have warned you about?', 'Type C has a low rate and only 12 incidents. How wide is its interval, compared with that of type B?', 'Suppose you could also count incidents per nautical mile. For which ships would that change the picture?'],
        find: 'Type B has the most incidents and the lowest rate of all five, because it was in service far longer than the others. In a Poisson model, the exposure goes in as an offset: the logarithm of the months of service, with a fixed coefficient of 1. The model then compares rates and not counts, and it can take the year of construction and the period of operation into account at the same time. The intervals here assume Poisson counts. These data vary somewhat more than that, so the real uncertainty is larger. (Source: McCullagh and Nelder, Generalized Linear Models, 1983; in R as MASS::ships.)'
      }
    }
  });
}
