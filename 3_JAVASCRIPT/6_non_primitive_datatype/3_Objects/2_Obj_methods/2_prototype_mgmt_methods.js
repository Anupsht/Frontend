// 2_prototype_mgmt_methods.js

/*
create, assign, setPrototypeOf
hasOwn, is
*/

const Person1 = {"address":"Bhaktapur","country":"Nepal"}
const Person2 = {"address":"Barcelona","country":"Spain"}
const education = {"program":"IT", "university":"La Trobe"}

// create
const myFather = Object.create(Person1)
myFather.firstName = "Jack";
myFather.lastName = "Jones";
myFather.age = 40;

console.log("\ncreate")
console.log(Object.getOwnPropertyNames(myFather))
console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(myFather)))

// assign
console.log("\nassign")
Object.assign(myFather,education)
console.log(Object.getOwnPropertyNames(myFather))
console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(myFather)))

//setPrototypeOf
console.log("\nsetPrototypeOf")
Object.setPrototypeOf(myFather,Person2)
console.log(Object.getOwnPropertyNames(myFather))
console.log(Object.getPrototypeOf(myFather))

// hasOwn
console.log("\n")
console.log(Object.hasOwn(myFather,"firstName"))
console.log(Object.hasOwn(myFather,"lastName"))
console.log(Object.hasOwn(myFather,"program"))
console.log(Object.hasOwn(myFather,"address"))

// is
console.log("\nis")
console.log(Object.is(myFather.address,Person1.address)) //f
console.log(Object.is(myFather.address,Person2.address)) //t
console.log(Object.is(myFather.program,education.program)) //t