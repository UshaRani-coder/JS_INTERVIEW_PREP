// Promise Basics

// A Promise represents the eventual completion (or failure) of an asynchronous operation.

const promise = new Promise((resolve, reject) => {
  const success = true;
    if (success) {
      resolve("Promise resolved successfully!");
    } else {
      reject("Promise rejected!");
    }
});

promise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Promise execution completed.");
  });