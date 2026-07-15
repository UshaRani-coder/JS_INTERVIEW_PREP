// Example
const nums = [1, 2, 3];

// Polyfill
Array.prototype.myMap = function (callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }

  return result;
};

// Testing
const doubled = nums.myMap((num) => num * 2);

console.log(doubled); // [2, 4, 6]