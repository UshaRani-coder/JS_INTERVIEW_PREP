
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

// Promise.allSettled()
// - Takes an array of promises.
// - Waits until ALL promises are either fulfilled or rejected.
// - It never rejects.
// - Returns an array of objects with status ("fulfilled" or "rejected") and value(for resolve)/reason(for reject).

Promise.allSettled([p1, p2, p3])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err); // This won't execute because allSettled never rejects.
  });