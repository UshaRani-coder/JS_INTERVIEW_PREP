const person = {
  name: "Usha",
};

function introduce(city, country) {
  console.log(`Hi, I'm ${this.name} from ${city}, ${country}.`);
}

Function.prototype.myCall = function (context, ...args) {
  context.fn = this;
  context.fn(...args);
  delete context.fn;
};

introduce.myCall(person, "Bengaluru", "India");

// Hi, I'm Usha from Bengaluru, India.