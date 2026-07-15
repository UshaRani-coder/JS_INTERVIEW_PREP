
let p1 = new Promise((resolve, reject) => {
  // Wait for 1 second
  setTimeout(() => {
    console.log("promise1"); // Executes after 1 second
    resolve("Promise 1 resolved"); // Resolve the promise
  }, 1000);
});


let p2 = new Promise((resolve, reject) => {
  // Wait for 0.5 seconds
  setTimeout(() => {
    console.log("promise2"); // Executes after 0.5 seconds
    resolve("Promise 2 resolved"); // Resolve the promise
  }, 500);
});


let p3 = new Promise((resolve, reject) => {
  // Wait for 3 seconds
  setTimeout(() => {
    console.log("promise3"); // Executes after 3 seconds
    resolve("Promise 3 resolved"); // Resolve the promise
  }, 3000);
});

// Promise.all()
// - Takes an array of promises.
// - Waits until ALL promises are fulfilled.
// - If every promise resolves, it returns an array of their resolved values.
// - If any one promise rejects, it immediately rejects.(doesn’t wait for another resolve or reject)

Promise.all([p1, p2, p3])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });