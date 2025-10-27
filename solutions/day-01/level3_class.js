class stats {
  constructor(data) {
    if (Array.isArray(data)) {
      this.data = data.filter((ele) => !isNaN(ele)).sort((a, b) => a - b);
    }
  }
  countData() {
    return this.data.length;
  }
  sum() {
    return this.data.length > 0 && this.data.reduce((acc, pos) => acc + pos);
  }
  min() {
    return Math.min(...this.data);
  }
  max() {
    return Math.max(...this.data);
  }
  range() {
    return Math.max(...this.data) - Math.min(...this.data);
  }
  mean() {
    return this.data.reduce((acc, pos) => acc + pos) / this.data.length;
  }
  median() {
    let data = this.data;
    data.sort((a, b) => a - b);
    let mid = Math.floor(data.length / 2);

    return data.length % 2 === 0 ? (data[mid] + data[mid - 1]) / 2 : data[mid];
  }
  mode() {
    let frequencyMap = {};
    let mode = 0;
    let currentHigh = 0;
    this.data.forEach((element) => {
      frequencyMap[element] = (frequencyMap[element] || 0) + 1;
      if (frequencyMap[element] > currentHigh) {
        currentHigh = frequencyMap[element];
        mode = element;
      }
    });
    return mode;
  }
  variance() {
    let mean = this.mean();
    let differenceFromMean = this.data.reduce((acc, curr) => {
      return acc + (curr - mean);
    });
    let diffSquared = differenceFromMean * differenceFromMean;
    let variance = diffSquared / this.data.length;
    return variance;
  }
  std() {
    let variance = this.variance();
    let standardDeviation = Math.sqrt(variance);
    return standardDeviation;
  }
  freqDistribution() {
    let frequencyMap = {};

    this.data.forEach((ele) => {
      frequencyMap[ele] = (frequencyMap[ele] || 0) + 1;
    });

    return frequencyMap;
  }
}
let stat = new stats([3, 3, 4, 4, 4]);
console.log(stat.freqDistribution());
