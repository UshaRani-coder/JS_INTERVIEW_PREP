const nums = [1, 2, 3, 4, 5, 6];

Array.prototype.myFilter = function (callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }

  return result;
};

const evenNumbers = nums.myFilter((num) => num % 2 === 0);

console.log(evenNumbers); // [2, 4, 6]