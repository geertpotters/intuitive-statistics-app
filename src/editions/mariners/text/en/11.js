'use strict';
merge(LANG.en.intro, { 11: 'Four measurements per ship, or 500 sensor channels per engine: nobody can look at so many dimensions. How do you find the view that shows most?' });
merge(LANG.en.exp, {
  '11.1': {
    find: 'The first principal component is the direction in which the data spread most. The second one stands at a right angle to it and takes what is left. Turning the axes loses nothing, since the total variance stays the same. You only lose something when you drop the components that contribute little, and that is a bargain when the measurements are correlated, as the temperatures of the cylinders of one engine usually are. It works in the same way with 4 or 500 dimensions, only we cannot draw it any more.'
  },
  '11.2': {
    title: 'Nobody told it about the ship types', lead: 'Four measurements on each of 150 ships, or 500 sensor channels of 40 engines. PCA squeezes them into one flat picture, without knowing which ship or engine is which. (Both data sets are invented.)',
    params: { sh: 'Sensors: shift in faulty engines', k: 'Sensors: how many differ' }, opts: { data: { iris: 'Ships', genes: 'Sensors' } }, acts: { again: 'Simulate other sensors' }, reads: { top: 'Top ten sensors of PC1 that really differ' },
    lab: { pic: 'Scores of the ships or engines', gene: 'Sensor', t: 'faulty', kg: 'sensor that really differs', vars: ['Beam', 'Draught', 'Length', 'Speed'], kinds: ['bulk carrier', 'tanker', 'container ship'] },
    q: 'In the sensor data, PC1 and PC2 show only about 15% of the variation. Is the picture useless?', why: 'Most of the variation is noise that each sensor has for itself. What many sensors share ends up in the first component.',
    tries: ['Look at the ships without the groups. How many groups would you see? Then show them.', 'Take the sensors and lower the shift step by step. When do the groups melt together?', 'Which sensors weigh most in PC1? And if only 5 sensors differ?', 'Compare the bar charts of both data sets. Where is the elbow?'],
    find: 'The scores are the positions of your ships in the new picture: ships close together resemble each other. The loadings tell you which measurements make up a component. The bar chart (the scree plot) shows how much each component contributes. PCA set the container ships apart without being told, and that makes it a fine way to explore your data. Bulk carriers and tankers overlap, since their hulls look alike. But PCA is not a test, and a gap that you see is a hypothesis for the next study.'
  },
  '11.3': {
    lead: 'The same 150 ships, but you may choose the unit of one measurement: the length. No ship becomes a centimetre longer.', params: { unit: 'Unit of the length (beam and draught stay in m)' }, opts: { unit: { km: 'km', ft: 'feet' } },
    reads: { w: 'Part of PC1 made up by the length' }, lab: { pic: 'Scores of the ships' },
    q: 'You express the length in centimetres instead of kilometres, without scaling. What becomes PC1?', o: ['The same as before', 'Nearly only the length', 'Nearly only the other three'],
    why: 'The numbers become 100 000 times larger, and so does their standard deviation. PCA looks for variance, and it finds it there.',
    tries: ['Go through the four units without scaling. In which unit does the length disappear?', 'In centimetres, PC1 shows 100% of the variation. Is that good news?', 'Now switch the scaling on, and go through the units again.']
  },
  '11.4': {
    tab: 'Logger or fault', lead: 'Forty engines, healthy and faulty, were recorded with two types of data logger. The picture shows two neat groups. But groups of what?',
    params: { bat: 'Shift between the loggers (61 sensors)', bio: 'Shift between healthy and faulty (50 sensors)' }, opts: { col: { group: 'Condition', batch: 'Logger' }, lay: { cross: 'Both conditions on both loggers', same: 'Each condition on its own logger' } }, acts: { again: 'Take other engines' },
    reads: { g1: 'PC1 / PC2 explained by the condition (R²)', b1: 'PC1 / PC2 explained by the logger (R²)' }, lab: { pic: 'Scores of the engines', t: 'faulty', r1: 'logger 1', r2: 'logger 2', batch: 'the logger', bio: 'the condition' },
    q: 'The engines form two clear groups along PC1. What do you do first?', o: ['Send out the alarm', 'Colour the points by logger, ship, and date', 'Test all sensors'], why: 'PC1 shows the largest source of variation, whatever it may be. Before you call it a fault, rule out the equipment.',
    tries: ['Look at the picture coloured by condition. Then colour it by logger.', 'Where does the condition show up in the picture?', 'Remove the shift between the loggers. What does PC1 follow now?', 'Give each condition its own logger. Can any colour still help you?'],
    find: 'PCA finds the loudest signal and does not know where it comes from. Here that is the logger, and the condition of the engine only comes second. Colouring the picture by everything you know about the engines is a cheap check, and one of the best uses of PCA. If both conditions were recorded with both loggers, you can still correct for the logger. If each condition had its own logger, the two are one and the same, and no picture or model can separate them (experiment 10.1).'
  }
});
