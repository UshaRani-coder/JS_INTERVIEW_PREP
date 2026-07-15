Promise.myAny = function (promises) {
  return new Promise((resolve, reject) => {
    const errors = [];
    let rejectedCount = 0;

    // If no promises are given, reject immediately.
    if (promises.length === 0) {
      reject(new AggregateError([], "All promises were rejected"));
      return;
    }

    for (let i = 0; i < promises.length; i++) {
      // Convert non-promises into resolved promises.
      Promise.resolve(promises[i])
        .then((value) => {
          // Resolve as soon as the first promise fulfills.
          resolve(value);
        })
        .catch((err) => {
          // Store the rejection reason at its original index.
          errors[i] = err;
          rejectedCount++;

          // Reject only if every promise has rejected.
          if (rejectedCount === promises.length) {
            reject(new AggregateError(errors, "All promises were rejected"));
          }
        });
    }
  });
};

// Example
let p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    // console.log("promise1");
    reject("Promise 1 rejected");
  }, 1000);
});

let p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    // console.log("promise2");
    reject("Promise 2 rejected");
  }, 500);
});

let p3 = new Promise((resolve,reject) => {
  setTimeout(() => {
    // console.log("promise3");
    reject("Promise 3 rejected");
  }, 3000);
});

Promise.myAny([p1, p2, p3])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err)
    console.log(err.errors);
  });