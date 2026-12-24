'use strict';
merge(LANG.en.exp, {
  '6.1': {
    lead: 'A small feeder ship is worked by one crane. The longer it lies alongside, the more containers are moved. Take hold of the two blue handles and lay the line through the points as well as you can. Then ask the computer. (The numbers are invented.)',
    params: { n: 'Number of calls' }, acts: { far: 'Add or remove a strange call', again: 'Take other calls' }, reads: { line: 'Your line: moves =' },
    lab: { x: 'Time alongside (h)', y: 'Containers moved', len: 'hours', pt: '{x} h, {y} moves', left: 'Left handle, at {v} moves', right: 'Right handle, at {v} moves' },
    q: 'One ship lay alongside for 39.5 hours with a broken crane, and only 40 containers were moved. What does the best line do?', o: ['It ignores this call', 'It bends towards this call', 'It moves up'],
    why: 'The residual of that call is large, and it counts as a square. The line can lower the total a great deal by giving in to it.',
    tries: ['How close to the minimum can you get by eye?', 'Show the best line, then move one handle a little. Can you find a line with a smaller total?', 'Add the strange call and show the best line again. What happens to the slope? And with 20 calls instead of 8?']
  },
  '6.2': {
    params: { b1: 'True slope (moves per hour)', sd: 'Noise around the line (moves)', n: 'Number of calls' }, acts: { again: 'Take other calls' },
    lab: { x: 'Time alongside (h)', y: 'Containers moved', pt: '{x} h, {y} moves',
      say: {
        slope: 'The slope: every extra hour alongside goes with {b} more moves, on average. This is the effect, with its unit.', int: 'The intercept: the line predicts {a} moves for a ship that stays 0 hours. No ship does that. A negative number here fits with the time that is lost to mooring, lashing, and paperwork before the first container moves.',
        se: 'The standard error of the slope is {se}. With other calls the slope would come out a little different, somewhere between {lo} and {hi} (95% interval).', s: 'The typical distance between a call and the line: {s} moves. The band shows one residual standard error on either side.', r2: 'R² is {r}: the part of the variation in the number of moves that disappears when you replace the mean (dashed) by the line.'
      } },
    why: 'The slope belongs to the crane, the noise to the scatter around the line. More noise makes the standard error larger, not the slope itself.',
    tries: ['Press every number in the table once. Which one would you put in your report to the office?', 'Raise the noise from 40 to 150. Which numbers change, and which stay about the same?', 'Set the true slope to 0 and take other calls a few times. How large does the slope become by chance?', 'Go from 20 to 250 calls. What happens to the standard error, and what happens to R²?'],
    find: 'Of all these numbers, the slope with its interval matters most: it says how much y changes with x, in real units. The standard error tells you how precisely you know it, and t and p say whether you can tell it from zero. R² says how closely the points follow the line, so it depends on the noise and hardly on the number of calls. The intercept only means something if x = 0 is possible, as in the next experiment.'
  },
  '6.3': {
    tab: 'Calibration', title: 'Above the calibrated level, silence', lead: 'A level sensor in a tank turns the height of the liquid into a current, from 4 mA upwards. You filled the tank to seven known levels, twice each, and now you read an unknown level off the line. The shaded part is the range of your calibration. (An invented sensor.)',
    params: { c: 'True level in the tank (m)', world: 'What the sensor does above 12 m', sd: 'Measurement error (mA)' }, opts: { world: { flat: 'Saturates' } },
    reads: { a: 'Current at the unknown level', true: 'True level', in: 'Compared with the calibration' },
    lab: { x: 'Level (m)', y: 'Current (mA)', std: 'Calibration at {c} m: {a} mA', kstd: 'calibration', kest: 'your unknown level', ktrue: 'the level, in reality', kcurve: 'what the sensor really does', out: 'above the highest one' },
    q: 'The sensor gives more current than at your highest calibrated level. What do you do?', o: ['Extend the line and read off the level', 'Measure the level in another way, such as a sounding', 'Report the highest calibrated level'],
    why: 'Your calibration says nothing about that region. A second method does not depend on the line.',
    tries: ['Read a few levels below 12 m. How far do you miss the truth?', 'Now take a level of 25 m, for both kinds of sensor. Can you see from the data in which of the two you are?', 'What is the intercept here? Is that number meaningless, as with the containers?'],
    find: 'Within the range of the calibration, the line turns a current into a level without trouble. Above it, two different worlds give you the same calibration and completely different answers, and nothing in your data tells you which one you live in. So measure in another way, or extend the calibration. The intercept does mean something here: 4 mA is the signal of an empty tank. And because a healthy sensor never gives 0 mA, a broken wire shows itself at once.'
  },
  '6.5': {
    tab: 'Size and power', title: 'From launch to bulk carrier, along one line', lead: 'The power that 60 simulated ships need for the same speed of 12 knots, from 10 to 100 000 tonnes of displacement. On the raw scale, nearly all of them huddle in a corner.',
    acts: { again: 'Measure other ships' }, reads: { dbl: 'Twice the displacement: power', neg: 'Power predicted for a ship of 0 t' },
    lab: { x: 'Displacement (t)', xl: 'Displacement (t, logarithmic scale)', y: 'Power at 12 knots (kW)', yl: 'Power at 12 knots (kW, logarithmic scale)', pt: '{m} t: {r} kW', neg: 'below zero for some ships' },
    q: 'A ship becomes twice as heavy and keeps its speed. With an exponent of 0.65, what happens to the power it needs?', o: ['It doubles', 'It rises by about 57%', 'It rises by 65%'],
    why: 'Two to the power 0.65 is about 1.57. Larger ships need more power, but less per tonne.',
    tries: ['Look at the residuals on the raw scale. Which two problems of the previous experiment do you recognize?', 'Switch to log–log axes. What happens to the curve, and what happens to the cone?', 'Set the true exponent to 1. Would there still be a reason to build large ships?'],
    find: 'On the raw scale, a straight line is the wrong model: the relation bends, and the spread grows with the size of the ship. After taking logarithms on both axes, both problems disappear at once. The slope of the new line is the exponent. Naval architects have long used an exponent of two thirds for this relation, in the Admiralty formula, because the wetted surface of a hull grows more slowly than its volume. An exponent below 1 means that a tonne on a large ship travels more cheaply than a tonne on a small one. The propeller law, with its exponent of about 3 for the speed, is found in the same way.'
  },
  '6.6': {
    title: 'Holding the ship still', lead: 'Waves cost power, and so does size. Unfortunately, in your data the larger ships also sailed through the higher waves. What is the effect of the waves themselves?',
    params: { r: 'Correlation between waves and displacement', b: 'True effect of the waves', z: 'True effect of the displacement', inc: 'Displacement in the model', n: 'Number of voyages' }, acts: { again: 'Take other voyages' },
    reads: { true: 'True effect of the waves', one: 'Estimate without displacement', two: 'Estimate with displacement', size: 'Estimated effect of the displacement' },
    lab: { x: 'Wave height (0 = average, in standard deviations)', y: 'Power (× 100 kW)', yadj: 'Power, with displacement held at 50 000 t', bx: 'Estimated effect of the waves', without: 'without displacement', with: 'with displacement', small: 'small ships', large: 'large ships' },
    q: 'Larger ships met higher waves and also need more power. You leave the displacement out of the model. What happens to the effect of the waves?',
    why: 'Part of what the displacement does is credited to the waves, because the two go together.',
    tries: ['Look at the colours in the left graph, then put the displacement into the model. What do you see happen?', 'Set the true effect of the waves to 0. What would you have reported without the displacement?', 'Set the correlation to 0. Is the simple model wrong now? Compare the two intervals.', 'Raise the correlation to 0.9. What is the price for the interval of the better model?'],
    find: 'In a model with several predictors, a coefficient is the effect of one of them while the others stay the same. That corrects for a confounder (module 3), as long as you measured it and put it into the model. Even without any correlation it pays to include the displacement: it explains part of the noise, and the interval becomes narrower. When the predictors are strongly correlated, the data can hardly tell them apart and the intervals become wide. Only an experiment, in which chance decides who gets what, protects you against confounders you did not think of, and nobody can assign waves by lot.'
  },
  '6.7': {
    title: 'From fishing boat to supertanker in one line of code', lead: 'You fit a model to ships of up to 1 000 tonnes. Then you ask R how much power a supertanker of 400 000 tonnes needs for 12 knots. R does not hesitate for a moment. (Both axes are logarithmic, so a straight line on the raw scale appears as a curve. The numbers are invented.)',
    params: { top: 'Largest ship in your data (t)', at: 'Displacement for which you predict (t)', world: 'The real law, above 1 000 t' }, acts: { again: 'Measure other ships' }, reads: { in: 'This displacement is' },
    lab: { x: 'Displacement (logarithmic scale)', y: 'Power at 12 knots (kW, logarithmic scale)', outside: '{k} times your largest ship' },
    q: 'Your model has an R² of 0.95. How much does that tell you about its prediction for a supertanker?', why: 'R² describes the fit within your data. No ship in your data comes anywhere near a supertanker.',
    tries: ['Predict for 500 t, then for 1 000 t, and so on. Where does the straight line go wrong?', 'Take the better model, the line on log scale. What if the real law bends above 1 000 t? Could your data have warned you?', 'Fit your model to ships of up to 50 t only. How well does it do at 500 t?']
  }
});
