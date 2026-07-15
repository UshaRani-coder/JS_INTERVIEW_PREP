Promise.myRace = function (promises) {
  return new Promise((resolve, reject) => {
    // Loop through all promises. The first one to settle (resolve/reject) will settle the returned promise.
    for (let i = 0; i < promises.length; i++) {
      // Convert normal values into promises
      Promise.resolve(promises[i])
        .then((value) => resolve(value)) // First fulfilled promise wins
        .catch((err) => reject(err)); // First rejected promise wins
    }

    // If the array is empty, the loop never runs. So the returned promise remains pending forever, matching the native Promise.race() behavior.
  });
};

let p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("promise1");
    resolve("Promise 1 resolved");
  }, 2000);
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

Promise.myRace([p1, p2, p3])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });
