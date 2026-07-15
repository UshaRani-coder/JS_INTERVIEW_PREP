// async & await

function fetchUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Usha");
    }, 2000);
  });
}

async function getUser() {
  console.log("Fetching user...");

  const user = await fetchUser();

  console.log(user);
  console.log("Done");
}

getUser();

// async await with error handling

function fetchData() {
  return new Promise((resolve, reject) => {
    const success = false;

    setTimeout(() => {
      if (success) {
        resolve("Data fetched");
      } else {
        reject("Something went wrong");
      }
    }, 1000);
  });
}

async function getData() {
  try {
    const result = await fetchData();
    console.log(result);
  } catch (err) {
    console.log(err);
  }
}

getData();