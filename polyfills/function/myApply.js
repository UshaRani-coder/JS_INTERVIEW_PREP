const person = {
  name: "Usha",
};

function introduce(city, country) {
  console.log(`Hi, I'm ${this.name} from ${city}, ${country}.`);
}

Function.prototype.myApply = function (context, args=[]) {
  context.fn = this;
  context.fn(...args);
  delete context.fn;
};

introduce.myApply(person, ["Hyderabad", "India"]);

// Hi, I'm Usha from Hyderabad, India.