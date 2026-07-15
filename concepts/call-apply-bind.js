
// call(), apply(), and bind()
// These methods are used to explicitly set the value of `this`.

const person = {
  name: "Usha",
};

function introduce(city, country) {
  console.log(
    `Hi, I'm ${this.name} from ${city}, ${country}.`
  );
}


// call()
// Invokes the function immediately.
// Arguments are passed individually.

introduce.call(person, "Bengaluru", "India");

// Output:
// Hi, I'm Usha from Bengaluru, India.


// apply()
// Invokes the function immediately.
// Arguments are passed as an array.

introduce.apply(person, ["Hyderabad", "India"]);

// Output:
// Hi, I'm Usha from Hyderabad, India.



// bind()

// Returns a new function.
// Does NOT invoke immediately.
// Can also pre-fill (partially apply) arguments.

const boundFn = introduce.bind(person, "Chennai"); // "chennai" prefilled

boundFn("India");

// Output:
// Hi, I'm Usha from Chennai, India.