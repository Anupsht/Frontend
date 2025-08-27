// Define operators and operand?
// Types of operators?

/*
Operators are symbols that tell the computer to perform certain mathematical and logical operations. 
The data items or values on which operators perform operations are called operands.
Arithmetic, Assignment, Relational, Logical, Bitwise, Identity, and Membership operators.
*/

// Arithmetic operators
// Assignment operators
// Relational operators
// Logical operators
// Bitwise operators
// Identity operators
// Membership operators

/*
+ - * / % **
= += -= *= /= %= **=
< > <= >= != ==
&& || !
& | ^
=== !==
includes(), indexOf()
*/

// Arithmetic operator
console.log("\nArithmetic operator")
let x = 5;
let y = 2;

console.log(x + y); // 7
console.log(x - y); // 3
console.log(x * y); // 10
console.log(x / y); // 2.5
console.log(Math.floor(x / y)); // 2 (Integer division equivalent)
console.log(x % y); // 1
console.log(x ** y); // 25

// Assignment operator
console.log("\nAssignment operator")
x = 5;
x += 4;
console.log(x); // 9


// Relational operator
console.log("\nRelational operator")
x = 3;
y = 5;

console.log(x < y); // true
console.log(x > y); // false
console.log(x <= y); // true
console.log(x >= y); // false
console.log(x != y); // true
console.log(x == y); // false
console.log(x === y); // false



// Logical operator
console.log("\nLogical operator")
x = 5;

console.log(x > 10 && x < 15); // false
console.log(!(x > 10 && x < 15)); // true

console.log(x > 10 || x < 15); // true
console.log(!(x > 10 || x < 15)); // false

// Bitwise operator
console.log("\nBitwise operator")
console.log(4 & 5); // 4
console.log(4 | 5); // 5


// Strict Equality operator(Relational operator)
console.log("\nStrict Equality operator");
let xx = 1
let yy = xx
let zz = 1
console.log(xx === yy); //true
console.log(xx === zz); //true
console.log(Object.is(xx,yy));
let a =[1,2,3]
let b = a
let c = [1,2,3]
console.log(a === b); //true
console.log(a === c); //false
console.log(Object.is(a,b));


// membership Operator
/* 
'includes' in string and array
'has' in set/map 
'in' in object
*/

console.log("\n Membership in JS");
let text = "Coding is in my blood"
console.log(text.includes("blood"));

let fruits = ['apple','banana','mango']
console.log(fruits.includes('apple'));

let set = new Set([1,2,3,4,5])
console.log(set.has(3));
console.log(set.has(7));

let person = {"name":"Anup","age":20}
console.log("name" in person);
console.log("age" in person);





