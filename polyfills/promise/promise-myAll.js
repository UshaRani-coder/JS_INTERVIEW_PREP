Promise.myAll = function (promises) {
  return new Promise((resolve, reject) => {
    let results = []; // Stores resolved values
    let completed = 0; // Counts resolved promises

    // Handle an empty array. Since there are no promises to wait for, resolve immediately with an empty array.
    if (promises.length === 0) {
      resolve(results);
      return;
    }
    for (let i = 0; i < promises.length; i++) {
      Promise.resolve(promises[i])
        .then((value) => {
          results[i] = value; // Preserve input order
          completed++;

          // Resolve when all promises are fulfilled
          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch((err) => reject(err)); // Reject immediately if any promise fails
    }
  });
};

// Example
let p1 = new Promise((resolve) => {
  setTimeout(() => resolve("Promise 1"), 1000);
});

let p2 = new Promise((resolve) => {
  setTimeout(() => resolve("Promise 2"), 500);
});

let p3 = new Promise((resolve) => {
  setTimeout(() => resolve("Promise 3"), 3000);
});

Promise.myAll([p1, p2, p3])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });
