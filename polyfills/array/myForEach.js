const nums = [10, 20, 30];

Array.prototype.myForEach = function (callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this[i], i, this);
  }
};

nums.myForEach((num, index) => {
  console.log(index, num);
});

// 0 10
// 1 20
// 2 30