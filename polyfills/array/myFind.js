const nums = [5, 8, 12, 15];

Array.prototype.myFind = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      return this[i];
    }
  }

  return undefined;
};

const value = nums.myFind((num) => num > 10);

console.log(value); // 12