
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

// Promise.race()
// - Takes an array of promises.
// - Returns the result of the FIRST promise that SETTLES.
// - "Settles" means either resolves or rejects.
// - Remaining promises continue executing, but their results are ignored(the resolve or reject statements are not printed).

Promise.race([p1, p2, p3])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });