
let p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("promise1");
    reject("Promise 1 rejected");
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

// Promise.any()
// - Takes an array of promises.
// - Returns the value of the FIRST promise that FULFILLS (resolves).
// - Ignores rejected promises.
// - Rejects only if ALL promises reject and give Aggregate error.

Promise.any([p1, p2, p3])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });