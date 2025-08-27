console.log(Object);
console.log(Object.getOwnPropertyNames(Object));
console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(Object)));
console.log(Object.getOwnPropertyNames(Object.prototype));

/*
    'constructor',
    'hasOwnProperty',
    'isPrototypeOf',
    'propertyIsEnumerable',
    'valueOf',

    '__proto__',
    '__defineGetter__', and '__defineSetter__',
    '__lookupGetter__', and '__lookupSetter__',
  */

function Person(fname, lname, age) {
  this.firstname = fname;
  this.lastname = lname;
  this.age = age;
}

Person.prototype.address = "Bhaktapur";
Person.prototype.fullName = function () {
  return this.firstname + " " + this.lastname;
};

// Instance
console.log("\nInstance ....");
const myFather = new Person("Jack", "Jones", 40);

console.log(myFather.constructor);
console.log(myFather.hasOwnProperty("firstname"));
console.log(Person.prototype.isPrototypeOf(myFather));
console.log(myFather.propertyIsEnumerable("firstname"));
console.log(myFather.valueOf());

/*
Note:
Some, like __proto__, __defineGetter__, and __defineSetter__, are considered deprecated, but they remain supported for compatibility. Modern alternatives like Object.getPrototypeOf() and Object.defineProperty() are preferred for such tasks.
*/