const nums = [1, 3, 5, 8];

Array.prototype.mySome = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      return true;
    }
  }

  return false;
};

const hasEven = nums.mySome((num) => num % 2 === 0);

console.log(hasEven); // true