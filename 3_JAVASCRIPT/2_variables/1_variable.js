// INTRODUCTION
// Define Variable?
// How are JS variables created?
// How can you specify the data type of a variable in JS?
// How can you get the datatype of a variable in JS?

/*
A variable refers to a value tha can be changed during program execution. Variables are the names given to memory locations. 
JavaScript variables are created using `var`, `let` or `const` keyword followed by an assigment. 
JavaScript uses dynamic typing, meaning data types are automatically determined. 
Using `typeof` operator
*/

// Variable naming rules
/*
A variable name can only contain alphanumeric character, $, and _ but cannot contain special symbols. 
A variable name must start with $ or _ or an alphabet and cannot start with numbers. 
JavaScript variable names are case-sensitive. 
*/

// Multi-word variable names
// let myVariableName = "John";
// let MyVariableName = "John";
// let my_variable_name = "John";

/*
Camel Case
Pascal Case
Snake Case
*/

// Assigning multiple variables with different values in one line
let a = 'apple';
let b = 'banana';
let c = 'cat';
let d = "dog";

// let [a,b,c,d] = [1,2,3,4]
console.log(a,b,c,d)

// // Assigning multiple variables with the same value in one line
// // let a = orange;
// // let b = orange;
// // let c = orange;
// // let d = orange;

let x = y = z = w = 5;
console.log(x, y, z, w); // 5 5 5 5





// console.log("Hello World");

// In javascript, you can declare a variable in 4 ways:

/* 
1. without using any keyword.
2. var keyword, re-declared, re-assigned
3. let keyword, no re-declared, re-assigned
4. const keyword, no re-declared, no re-assigned
*/


// 1. without using any keyword
console.log("without using any keyword");
a = 10
b = 20

console.log(a,b);

// using var keyword
console.log("using var keyword");

// var c  // declaration
// c = 10 // initialization
// console.log(c);

// // using let keyword
// console.log("using let keyword");

// let d  // declaration
// d = 20 // initialization
// console.log(d);

// using const keyword
console.log("using const keyword");

const e = 30 // declaration and initialization
console.log(e);

// Variable declaration rules
/* 
Variables name can only contain alphanumeric character, _ and $.
Should only start with alphabet , _ or $.
should not contain whitespace and other special symbole.
*/