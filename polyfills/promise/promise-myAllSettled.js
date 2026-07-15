Promise.myAllSettled = function (promises) {
  let results = []; // Stores the outcome of each promise
  let settledCount = 0; // Counts settled promises

  return new Promise((resolve) => {
    // Handle empty array
    if (promises.length === 0) {
      resolve(results);
      return;
    }

    for (let i = 0; i < promises.length; i++) {
       Promise.resolve(promises[i])
        .then((value) => {
          // Store fulfilled result
          results[i] = { status: "fulfilled", value: value };
          settledCount++;
        })
        .catch((err) => {
          // Store rejected result
          results[i] = { status: "rejected", reason: err };
          settledCount++;
        })
        .finally(() => {
          // Resolve after all promises have settled
          if (settledCount === promises.length) {
            resolve(results);
          }
        });
    }
  });
};

let p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("promise1");
    resolve("Promise 1 resolved");
  }, 1000);
});

let p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("promise2");
    reject("Promise 2 rejected");
  }, 500);
});

let p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("promise3");
    resolve("Promise 3 resolved");
  }, 3000);
});

Promise.myAllSettled([p1, p2, p3])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });