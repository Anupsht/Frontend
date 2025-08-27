// Methods for Defining JavaScript Objects
/*
- Using an Object literals
- Using the Object Constructor
- Using Constructor Function
- Using fromEntries object method

Note: JavaScript object can have both properties and methods. 
If a function invocation is preceded with the new keyword, the constructor invocation creates a new object. The new object inherits the properties and methods from its constructor.  
*/


//using object literals
console.log("\n Using object Literals..");
const person1 = {
    "fname":"Anup",
    "lname":"Shrestha",
    "age":22,
    fullname : function(){
        return (this.fname + " "+ this.lname)
    }
}
console.log(person1);
console.log(person1.fullname());


// Using the object constructor
console.log("\n Using object constructor");
const person2 = new Object()
person2.fname = "Anup";
person2.lname = "Shrestha";
person2.age = 22
person2.fullname = function(){
    return (this.fname + " "+ this.lname)
}

console.log(person2);
console.log(person2.fullname());


// Using a Constructor Function
console.log("\n Using Constructor Function");
function person(fname,lname,age){
    this.firstName = fname;
    this.lastName = lname;
    this.age = age;
    this.fullname = function(){
        return (this.fname + " "+ this.lname)
    }
}

const person3 = new person("Anup","Shrestha",22);
console.log(person3);
console.log(person3.fullname());


//using fromEntries object method
console.log("\n using fromEntries object method");
fruits = [["a","apple"],["b","banana"],["c","cherry"]];
const fruitObj = Object.fromEntries(fruits);
console.log(fruitObj);