// 3_getOwnPropertyDescriptor.js

/*
  'getOwnPropertyDescriptor',
  'getOwnPropertyDescriptors',
*/

// console.log(Object.getOwnPropertyNames(Object))

function Person(fname, lname, age) {
    this.firstName = fname;
    this.lastName = lname;
    this.age = age;
  }
  
  const myFather = new Person("Jack", "Jones", 40);
  
  firstNameDesc = Object.getOwnPropertyDescriptor(myFather, "firstName");
  lastNameDesc = Object.getOwnPropertyDescriptor(myFather, "lastName");
  ageDesc = Object.getOwnPropertyDescriptor(myFather, "age");
  console.log(firstNameDesc);
  console.log(lastNameDesc);
  console.log(ageDesc);
  
  console.log("\n descriptors");
  descriptors = Object.getOwnPropertyDescriptors(myFather);
  console.log(descriptors.firstName);
  console.log(descriptors.lastName);
  console.log(descriptors.age);