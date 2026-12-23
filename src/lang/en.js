/* English texts. To add a language: copy this file, translate everything between
   quotation marks, keep the keys and the {placeholders}, and add the file name to build.mjs.
   A text that is missing in a translation is shown in English. */
LANG.en = {
  name: 'English',
  ui: {
    title: 'Intuitive Statistics for Biologists', home: 'All modules',
    intro: 'Change a setting, watch what happens, and find out why. Each experiment belongs to a module of the course.',
    start: 'Start with module 1', part1: 'Part I: the core', part2: 'Part II: extensions',
    ready: '{n} experiments', soon: 'Not built yet', module: 'Module {n}',
    predict: 'Predict first', tryit: 'Things to try', finding: 'What you should have found', rcode: 'The same in R',
    rnote: 'This code follows your current settings. R draws other random numbers than this app, so expect the same pattern and not the same digits.',
    copy: 'Copy the code', copied: 'Copied', link: 'Copy a link to these settings', reset: 'Back to the starting values',
    prev: 'Previous', next: 'Next', right: 'Indeed.', wrong: 'Not quite.',
    offline: 'Works without an internet connection. Nothing you do here is recorded or sent anywhere.',
    simulated: 'All data in this app are simulated.'
  },
  modules: {
    1: 'Thinking statistically in biology', 2: 'Descriptive statistics', 3: 'Correlation vs. causation',
    4: 'Inferential statistics', 5: 'Choosing the right test', 6: 'Regression analysis', 7: 'Common pitfalls',
    8: 'From data to decision', 9: 'Generalized linear models', 10: 'Experimental design',
    11: 'Principal Component Analysis', 12: 'Reproducibility and open data', 13: 'Two-way ANOVA and multi-factor designs',
    14: 'Repeated measures and mixed-effects models', 15: 'Survival analysis', 16: 'Resampling: bootstrap and permutation tests'
  },
  intro: {
    1: 'You never see the whole population, only a sample of it. What does that sample tell you, and how far can it be wrong?',
    9: 'Dead or alive, present or absent, a number of mutations: such data do not follow a straight line with normal errors. How do we model them?'
  },
  exp: {
    '1.1': {
      tab: 'Sample', title: 'One lake, many catches',
      lead: 'You want the mean weight of the perch in a lake. You cannot weigh them all, so you cast a net. (The lake in the book holds 20 000 perch. This one holds 300, so that you can see each of them.)',
      params: { n: 'Fish per catch' }, acts: { again: 'Cast the net again' },
      reads: { pop: 'Mean of the lake', cur: 'Mean of this catch', off: 'This catch is off by', range: 'Catches so far, lowest to highest' },
      lab: { x: 'Mean weight (g)', lake: 'lake', catch: 'this catch', earlier: 'earlier catches', fish: 'Perch of {v} g' },
      q: 'You cast the net twice, with 30 fish each time. Will the two means be the same?',
      o: ['Yes, it is the same lake', 'Almost never', 'Only if the catches are random'], a: 1,
      why: 'The lake stays the same, but each catch holds other fish. Random sampling does not prevent this: it is what makes the differences predictable.',
      tries: ['Cast ten nets of 3 fish. Then set the catch to 60 and cast ten more. What happens to the spread of the marks?', 'Find a catch of 5 fish that is off by more than 80 g. Would you have known, without seeing the lake?'],
      find: 'The mean of the lake is a parameter: one fixed number, which you never get to see. The mean of a catch is a statistic: you know it, but another catch gives another number. This variation between samples is no mistake of yours. It is there every time you work with a sample, and larger catches make it smaller.'
    },
    '1.2': {
      tab: 'Standard error', title: 'A thousand fishing trips',
      lead: 'In reality you go fishing once. Here you can go a thousand times, write down the mean of each trip, and look at the collection of means.',
      params: { shape: 'Shape of the lake', sd: 'Spread of the fish, σ (g)', n: 'Fish per trip, n' },
      opts: { shape: { normal: 'Symmetrical', skew: 'Skewed', two: 'Two peaks' } },
      acts: { one: '1 trip', hundred: '100 trips', thousand: '1000 trips', clear: 'Start over' },
      reads: { trips: 'Trips so far', sdl: 'Spread of the fish (SD)', sdm: 'Spread of the means, simulated', se: 'Spread of the means, σ/√n' },
      lab: { x: 'Weight (g)', top: 'The fish in the lake, with your latest catch', bottom: 'The mean of every trip', theory: 'predicted by σ/√n', bar: '{k} trips with a mean of {a} to {b} g' },
      q: 'You want the means to spread half as much. How many more fish do you need per trip?',
      o: ['Twice as many', 'Four times as many', 'It depends on the shape of the lake'], a: 1,
      why: 'The sample size sits under a square root. Halving the spread takes four times the fish, whatever the lake looks like.',
      tries: ['Make 1000 trips with n = 10, then with n = 30 and with n = 100. How much more precise does ten times the effort make you?', 'Bring the spread of the fish down from 120 to 60 g. Before you look: will the lower graph become wider or narrower?', 'Which sample size gives a standard error of about 12 g?', 'Choose the lake with two peaks and n = 1. Then raise n to 2, 5 and 30. When do the two peaks disappear from the lower graph?'],
      find: 'Two different questions, two different numbers. The standard deviation says how much the fish differ from each other, and it does not shrink when you catch more of them. The standard error says how much your mean would differ from trip to trip, and it equals σ/√n. All these collections of means lie around the true mean: a fair sample is unbiased, even when it misses. The simulation and the formula agree, which is why you may trust the formula when you can afford only one trip. The means also form a bell shape, even when the lake does not.'
    },
    '1.3': {
      tab: 'Bias', title: 'More fish cannot mend the net',
      lead: 'One net catches every fish with the same chance. The other has a mesh that is too coarse, so small fish slip through. Both keep on fishing.',
      params: { k: 'How strongly the second net favours large fish', n: 'Fish caught so far' },
      acts: { again: 'Fish again' },
      reads: { mu: 'True mean', fair: 'Fair net', sel: 'Selective net', bias: 'Bias of the selective net' },
      lab: { x: 'Fish caught (logarithmic scale)', y: 'Estimated mean weight (g)', truth: 'true mean', fair: 'fair net', sel: 'selective net' },
      q: 'The selective net has caught 50 fish and its mean is too high. What happens after 5000 fish?',
      o: ['The estimate moves to the true mean', 'It settles on a wrong value', 'It keeps wandering'], a: 1,
      why: 'More fish make the estimate steady. They do not make it right, because every extra fish passes through the same net.',
      tries: ['Set the preference to 0. The two nets should now tell the same story.', 'Set it to 0.3 and compare the nets at 10 fish, then at 5000. At which size could you still mistake the bias for chance?'],
      find: 'More data reduce noise and leave bias untouched. The selective net even becomes more dangerous as it catches more: the estimate looks ever more certain, around the wrong value. This is what happened to the US magazine that mailed some ten million ballots before the presidential election of 1936. More than two million came back, but the list (telephone directories, club rosters, car registrations) did not represent the voters. The remedy is a better net and not a bigger catch.'
    },
    '1.4': {
      tab: 'Precision', title: 'Two ways to miss',
      lead: 'An instrument measures the same thing again and again. The centre of the target is the true value, and every dot is one measurement.',
      params: { bias: 'Systematic error (bias), to the right and upwards', sd: 'Random error (spread)', n: 'Number of measurements' },
      acts: { again: 'Measure again' },
      reads: { verdict: 'This instrument is', off: 'Average, distance from the truth', spread: 'Spread of the measurements' },
      verdicts: ['accurate and precise', 'precise and inaccurate', 'accurate and imprecise', 'inaccurate and imprecise'],
      lab: { mean: 'average', shot: 'one measurement' },
      q: 'An instrument is precise and inaccurate. Which remedy works?',
      o: ['Measure more often', 'Calibrate it', 'Both work equally well'], a: 1,
      why: 'Repetition averages out random error. A systematic error is the same each time, so it survives any number of repetitions.',
      tries: ['Make all four combinations: precise or not, accurate or not.', 'Take a large spread without bias, and go from 5 to 200 measurements. What does the average do?', 'Now add a bias of 1.8 and do the same.'],
      find: 'Precision is about the spread of the measurements, accuracy about the distance between their average and the truth. The two are independent. More replicates bring the average of an imprecise instrument closer to its target, but they never correct a bias. A small standard error is therefore a claim about precision only. (Here we call an instrument precise when the spread is at most one ring, and accurate when the bias puts it at most one ring from the centre. In your own work, you set that limit.)'
    },
    '9.1': {
      tab: 'Dose–response', title: 'Fit the curve by hand',
      lead: 'You expose cells to increasing doses of a drug, from 0 to 10 units, and count the survivors. Move the two sliders until the curve runs through the data. Then let the computer try.',
      params: { b0: 'Intercept, β₀', b1: 'Slope, β₁', n: 'Cells per dose' },
      acts: { fit: 'Show or hide the best fit', again: 'Repeat the experiment' },
      reads: { ld: 'LD50 of your curve', dev: 'Misfit of your curve (deviance)', best: 'Smallest possible misfit', coef: 'Best fit, β₀ and β₁', or: 'Odds ratio per unit of dose', ldb: 'LD50 of the best fit' },
      lab: { x: 'Dose (arbitrary units)', y: 'Proportion alive', you: 'your curve', fit: 'best fit', pt: 'Dose {d}: {a} of {n} cells alive', none: 'none, the curve is flat', out: '{v}, outside the doses tested', hidden: 'still hidden', sep: 'no stable fit with these data' },
      q: 'Which quantity marks the dose that kills half of the cells?',
      o: ['The intercept β₀', 'The slope β₁', 'The ratio −β₀/β₁'], a: 2,
      why: 'At the LD50 the probability is one half, so the odds are 1 and the log-odds are 0. Solving β₀ + β₁ × dose = 0 gives −β₀/β₁.',
      tries: ['Find the curve with the smallest misfit you can, and only then show the best fit.', 'Set β₀ to 3 and β₁ to −0.6, the values with which these data were simulated. Then lower β₀ to 1. In which direction does the LD50 move?', 'Double both β₀ and β₁. What happens to the LD50, and what happens to the shape?', 'Use 5 cells per dose and repeat the experiment a few times. Compare how much the best fit moves with 200 cells per dose.'],
      find: 'Logistic regression looks for the S-curve with the smallest misfit, exactly as you did by hand. The curve can never leave the range from 0 to 1, which a straight line would do. The slope says how sharply survival drops: its exponent is the odds ratio, the factor that multiplies the odds of survival for each extra unit of dose. The LD50 follows from both coefficients together: −β₀/β₁.'
    },
    '9.2': {
      tab: 'Odds', title: 'Three scales for one chance',
      lead: 'A probability, the odds, and the log-odds say the same thing on three scales. Choose a probability, then take a step on the log-odds scale.',
      params: { p: 'Probability to start from', b: 'Step in log-odds, β' }, acts: {},
      reads: { odds: 'Odds, before and after', lo: 'Log-odds, before and after', p: 'Probability, before and after', or: 'Odds ratio, exp(β)', dp: 'Change in probability' },
      lab: { p: 'probability', odds: 'odds', lo: 'log-odds', before: 'before', after: 'after', off: 'off the scale' },
      q: 'The log-odds rise by 1. By how much does the probability rise?',
      o: ['Always by the same amount', 'By an amount that depends on where you start', 'By a factor of 2.7'], a: 1,
      why: 'Near one half the same step makes a large difference, and near 0 or 1 hardly any. What stays the same is the odds ratio, exp(1) or about 2.7.',
      tries: ['Set the probability to 0.75. Why are the odds exactly 3?', 'Keep the step at 1 and start from 0.5, then from 0.95. Compare the change in probability, and then the odds ratio.', 'Try to push the probability above 1 with the step slider.'],
      find: 'A probability is locked between 0 and 1. Odds run from 0 without an upper limit, and log-odds run freely in both directions, just as a straight line does. That is why logistic regression draws its straight line on the log-odds scale. The price is in the interpretation: a coefficient β multiplies the odds by exp(β), and the change in probability depends on the starting point. An odds ratio of 2 does not mean "twice as likely".'
    },
    '9.3': {
      tab: 'Three parts', title: 'One model, three costumes',
      lead: 'Every generalized linear model does the same three things: it computes a straight line, bends it with a link function, and adds the kind of chance that suits the data.',
      params: { fam: 'What do you measure?', b0: 'Intercept, β₀', b1: 'Slope, β₁', x: 'Value of the predictor, x' }, acts: {},
      opts: { fam: { normal: 'A length', binomial: 'Yes or no', poisson: 'A count' } },
      reads: { model: 'This is called', eta: '1. Linear predictor, β₀ + β₁x', mu: '2. Expected value, after the link', mean: '3. In words' },
      models: { normal: 'linear regression', binomial: 'logistic regression', poisson: 'Poisson regression' },
      words: { normal: 'measurements scatter evenly around {m}', binomial: '{m}% of the individuals say yes', poisson: 'counts vary around {m}, never below zero' },
      lab: { s1: '1. The straight line', s2: '2. The link', s3: '3. The data you may expect', x: 'x', eta: 'linear predictor', mu: 'expected value', out: { normal: 'measured value', binomial: 'outcome', poisson: 'count' }, no: 'no', yes: 'yes', identity: 'none needed', logit: 'logit link', log: 'log link' },
      q: 'You switch from a length to a count. Which of the three parts stays the same?',
      o: ['The straight line', 'The link', 'The distribution of the data'], a: 0,
      why: 'The linear predictor β₀ + β₁x is the same in all three models. The link and the distribution change with the type of data.',
      tries: ['Choose a count and let the linear predictor be 1.6. Which count do you expect? Then choose yes or no and make it 0.4. Which probability belongs to it?', 'Give the linear predictor a negative value, then switch between the three types. Which of them allow a negative outcome?', 'Choose a count and raise x. What happens to the width of the third graph?'],
      find: 'Linear, logistic and Poisson regression are one model in three costumes. The first part is the straight line you know from module 6. The link keeps the expected value within its possible range: between 0 and 1 for a probability, above 0 for a count. The last part says how the data scatter around that expected value.'
    },
    '9.4': {
      tab: 'Counts', title: 'So many times as many',
      lead: 'You count the mutations per genome in control cells and in cells exposed to a mutagen. The bars show the genomes, the line shows what the fitted model expects.',
      params: { l0: 'True mean, control', l1: 'True mean, mutagen', n: 'Genomes per group', model: 'Fitted model' },
      opts: { model: { poisson: 'Poisson', normal: 'Normal errors' } },
      acts: { again: 'Repeat the experiment' },
      reads: { truth: 'True rate ratio', rr: 'Rate ratio, estimated (95% interval)', diff: 'Difference, estimated (95% interval)', lo: 'Control, mean and variance', hi: 'Mutagen, mean and variance' },
      lab: { x: 'Mutations per genome', c: 'control', m: 'mutagen', fpois: 'expected by the Poisson model', fnor: 'expected by a linear model with normal errors', pt: '{y} mutations: {k} genomes' },
      q: 'The control cells have 3 mutations on average, and the rate ratio is 2. How many do you expect after exposure to the mutagen?',
      o: ['5', '6', '9'], a: 1,
      why: 'A rate ratio multiplies: 2 × 3 = 6. It says "so many times as many", and not "so many more".',
      tries: ['Switch to normal errors. Which impossible numbers of mutations does this model expect in the control group?', 'Compare the mean and the variance in both groups. Which assumption of linear regression is in trouble?', 'Repeat the experiment a few times with 30 genomes per group, then with 10. How far does the estimated rate ratio move from the true one?', 'Make the two true means equal. How often does the interval of the rate ratio contain 1?'],
      find: 'In Poisson regression, effects multiply. The exponent of the coefficient is a rate ratio: the factor by which the expected count changes. The spread grows along with the mean, because the variance of a Poisson count equals its mean. A linear model assumes one spread for both groups, so it is too wide for the small counts and too narrow for the large ones, and it reserves room for negative numbers of mutations.'
    },
    '9.5': {
      tab: 'Overdispersion', title: 'When counts vary too much',
      lead: 'You count colonies in a control group and a treated group. Real counts often vary more than a Poisson model allows. What does that do to your conclusion?',
      params: { th: 'θ (small: much extra variation)', rr: 'True rate ratio', n: 'Plates per group' },
      acts: { again: 'Repeat the study', many: 'Run 500 studies' },
      reads: { pP: 'p, Poisson', pN: 'p, negative binomial', disp: 'Deviance / df of the Poisson model', se: 'Standard errors, Poisson and negative binomial', th: 'θ, estimated from the data', many: 'Out of 500 studies, significant at 0.05' },
      lab: { c: 'control', t: 'treated', y: 'Colonies per plate', x: 'Estimated rate ratio, with 95% interval', p: 'Poisson', nb: 'negative binomial', nodiff: 'no difference', pt: '{y} colonies', big: 'very large: no extra variation seen', notyet: 'press the button to find out', share: 'Poisson {a}%, negative binomial {b}%' },
      q: 'The treatment does nothing, but the counts vary far more than Poisson allows. What does the Poisson model do?',
      o: ['It finds nothing', 'It often reports a significant effect', 'It refuses to fit'], a: 1,
      why: 'The Poisson model takes the extra variation for signal. Its intervals are too narrow, so it raises the alarm far more often than the 5% it promises.',
      tries: ['Compare the two standard errors at θ = 2, and again at θ = 20. What happens to the deviance divided by its degrees of freedom?', 'Set the rate ratio to 1 and run 500 studies with θ = 1, and again with θ = 100. When may you trust the Poisson model?', 'Go back to θ = 2 and a rate ratio of 1.5. How many plates does the negative binomial model need to find the effect in most studies?'],
      find: 'The Poisson model assumes that the variance equals the mean. You can check this cheaply: the residual deviance divided by its degrees of freedom should be close to 1, and a much larger value is a warning. The negative binomial model adds one parameter, θ, and the variance becomes λ + λ²/θ (with λ for the mean). When θ is small, the Poisson model gives standard errors that are far too small, and finds effects that do not exist. When θ is large, the extra term vanishes and the two models agree. With few plates the negative binomial model also exceeds 5% a little, since θ itself has to be estimated from the data.'
    }
  }
};
