import d3 from 'd3';
import { compose } from 'lodash';
import colorbrewer from 'colorbrewer';

let log =
  (something) => console.log(something);


// SCALES

let linearScale =
  d3.scale
    .linear()
    .domain([0, 1])
    .range([0, 100]);

[0, 0.5, 2]
  .map(compose(log, linearScale));


let ordinalScale =
  d3.scale
    .ordinal()
    .domain(['D', 'R', 'U', 'G'])
    .range(['Dolnośląski', 'Ruby', 'User', 'Group']);

['D', 'R', 'U', 'H']
  .map(compose(log, ordinalScale));


let thresholdScale =
  d3.scale
    .threshold()
    .domain([0])
    .range(colorbrewer['YlOrRd'][2])

[-1, 0, 2]
  .map(compose(log, thresholdScale));


// DRAWING

d3.select



// d3.select('body').append('svg')
// append
// attr


// redner
// selectAll data enter