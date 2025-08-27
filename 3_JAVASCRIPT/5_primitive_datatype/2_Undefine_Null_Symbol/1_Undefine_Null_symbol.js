// Undefine?
/* 
undefined ia a primitive datatype that represents a variable that has been declared but not assigned a value.

*/

// Example 
// Uninitilized variable
// Object properly that do not exist
// Function without return
// Function parameters that are not provide


let x;
console.log(x);

let obj = {a:"apple"};
console.log(obj.b);

function noReturn(){
    console.log(noReturn());
}

function greet(name){
    console.log(name);
}
greet();

/* 

Note: Avoid directly assigning undefined.
let myvar = undefined;
*/


// Null
// How do we define null value?
//  uses of null?


/* 
=> null is a primitive data type that represents "no value" or "Empty".
=> By explicitly assigning null object.
=> To reset or clear variable or object references.

*/

// Example
let b = null;
console.log(b); // null

let obj1 = {name: "Anup"};
obj1 = null; // clear the references to the object

// Equality and type Checking 
console.log("\n Equality and type checking");
console.log(undefined == null); //true
console.log(undefined === null); //false, differ in type


//Symbol 
// How symbol is created?
/* 
Symbols are new immutable primitive datatype introduced in ES6 version.
Symbols is cerated using the 'Symbol()' function, which returns a unique symbol value each time it is called. 
*/

//creating symbols
let symbolx = Symbol();
let symboly = Symbol("hello"); //symbol with description
let symbolz = Symbol("Hello")

console.log(symboly === symbolz); //false
console.log(symboly.description); //hello