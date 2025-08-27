// Boolean
// What is the Boolean Datatype in JS?
//  Which operations give Boolean results?

/* 

Booleans are a primitive data  type with two possible values: true or false where true represent '1' and false represent '0'.
Relational, logical, strict equality operation and membership operation give Boolean results.
*/

// Relational Operation
// What is the result of the following operations?

console.log(10 > 9);
console.log(10 == 9);
console.log(10 < 9);

/* 
true 
false 
false

*/

// logical Operation
// What is the result of the following logical operations?

console.log(true && true);
console.log(true || false);
console.log(!true);

/* 
true
true
false

*/

// Strict equality Operation
// What is the result of following strict equality operation?
console.log(true == true);
console.log(true !== false);

/* 
true
true
*/

// Membership Operation
// What is the result of the following membership Operation?
console.log('a'.includes('a')); //true
console.log('aeiou'.includes('j')); //false

/* 
"Note: JS does not have a direct 'in' or 'not in' operator like python.
Instead, we use methods like includes() on strings or arrays to perform membership checks. "
*/

