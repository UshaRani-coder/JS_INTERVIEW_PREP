const nums = [2, 4, 6, 8];

Array.prototype.myEvery = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (!callback(this[i], i, this)) {
      return false;
    }
  }

  return true;
};

const allEven = nums.myEvery((num) => num % 2 === 0);

console.log(allEven); // true