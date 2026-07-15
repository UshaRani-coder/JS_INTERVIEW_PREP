const person = {
  name: "Usha",
};

function introduce(city, country) {
  console.log(`Hi, I'm ${this.name} from ${city}, ${country}.`);
}

Function.prototype.myBind = function (context, ...args) {
  const fn = this;

  return function (...newArgs) {
    fn.call(context, ...args, ...newArgs);
  };
};

const boundFn = introduce.myBind(person, "Chennai");

boundFn("India");

// Hi, I'm Usha from Chennai, India.