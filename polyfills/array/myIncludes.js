const fruits = ["apple", "orange", "grapes", "kiwi"]

Array.prototype.myIncludes = function (value) {
  for (let i = 0; i < this.length; i++) {
    if (this[i] === value) {
      return true;
    }
  }

  return false;
};

fruits.myIncludes("kiwi")