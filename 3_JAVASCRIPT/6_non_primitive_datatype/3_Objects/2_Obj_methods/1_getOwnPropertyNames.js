// 1_getOwnPropertyNames

/* 
=> getOwnPropertyNames: Returns an array of all properties found directly on an object.

- name: Returns the name of a funx as a string 
- length: Returns the number of arguments of a funx
- prototype: used to add properties and ,method to obj constructor, which are shared across all instances.
=> getprototypeof: Returns the prototype of its parent funx/obj
*/

function Person(fname,lname,age){
    this.firstname = fname
    this.lastname = lname
    this.age = age
}

Person.prototype.address = "Bhaktapur"
Person.prototype.fullname = function(){
    return (this.firstName + " " + this.lastName)
}

const myFather = new Person('Anup','Shrestha',22)
console.log(Object.getOwnPropertyNames(Person));
console.log(Object.getOwnPropertyNames(Person.prototype));
console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(Person)));
console.log(Object.getOwnPropertyNames(Function.prototype));

