const modules = require('./my-module.js');

var ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];

var threshold = 200;

console.log(modules.mergeTimeRanges(ranges, threshold));


ranges = [
  [0, 10],
  [15, 20],
  [25, 30]
];

threshold = 4;

console.log(modules.mergeTimeRanges(ranges, threshold));

ranges = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
];

threshold = 3;

console.log(modules.mergeTimeRanges(ranges, threshold));




