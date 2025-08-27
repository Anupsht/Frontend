// IIFE - Immediately Invoked Function Expression

/* 
- An IIFE is a function that is executed immediately after it is defined without explicitly calling it.
*/

// syntax 
/* 
An IIFE is wrapped in parentheses to make it an expression, and it is immediately followed by parenthesis to invoke it.
*/

// Normal Addition Function
(function Addition(a,b){
    console.log( a + b);
})(1,2);


// Named Expression Function
 (function Addition(a,b){
    console.log(a + b);
})(5,7);


// Anonymous Expression Fxn
(function (a,b){
    console.log(a - b); 
})(10,5);


// Arrow Function
console.log("\nArrow Function");
((a,b) => {
    console.log(a * b); 
})(5,4);


// Case I:
((a,b) => console.log(a / b))(20,4);


// Case II:
console.log((x => x * x)(5));


// Case III:
console.log((() => "Hello World")());
