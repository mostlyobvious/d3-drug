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
    .domain([0, 1])
    .range(colorbrewer['YlOrRd'][3]);

[-1, 0.5, 2]
  .map(compose(log, thresholdScale));


// DRAWING

let svg =
  d3.select('body')
    .append('svg')
    .attr('width',  600)
    .attr('height', 300)

// svg.selectAll('rect')
//   .data([1, 2, 3])
//   .enter()
//   .append('rect')
//   .attr('x', (x) => linearScale(x))
//   .attr('y', 10)
//   .attr('width', 10)
//   .attr('height', 10)
//   .attr('fill', 'black')

// DRAWING ENTER

let render =
  (data, color) => {
    svg.selectAll('rect')
    .data(data)
    .enter()
    .append('rect')
    .attr('x', linearScale)
    .attr('y', 10)
    .attr('width', 10)
    .attr('height', 10)
    .attr('fill', color)
  }

// render([1, 2, 3], 'red')
// render([1, 2, 3, 4, 5], 'blue')
// render([1], 'yellow')


// DRAWING ALL PHASES

svg =
  d3.select('body')
    .append('svg')
    .attr('width',  600)
    .attr('height', 300)

render =
  (data, color) => {
    let rects =
      svg.selectAll('rect')
        .data(data)



    // exit
    rects
      .remove();

          // enter
    rects.enter()
      .append('rect')
      .attr('y', 10)
      .attr('width', 10)
      .attr('height', 10);

  }

render([1, 2, 3], 'magenta')
setTimeout(() =>
  render([1, 2, 3, 4, 5], 'yellow'), 1000);
setTimeout(() =>
  render([1], 'cyan'), 2000);

