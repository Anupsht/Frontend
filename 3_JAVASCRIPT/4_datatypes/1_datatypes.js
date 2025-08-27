// Datatype
/* 
datatypes define the characteristics of variables.
*/

// types of datatypes
/* 
primitive datatype
non-primitive datatype
*/

// primitive datatype
/* 
primitive datatype are fundamental datatypes that are not derived from not any datatype and helps in the formation of non-primitive datatype. 
eg: Number, bigint, boolean, undefined, null, Symbol, string 

*/
let a = 12, b = 3.14;
let c = BigInt(123456789);
let d = true;
let u;
let e = null;
let f = Symbol('adsd');
let g = "asdfg";

console.log(a,b,c,d,u,e,f,g);

// Non-primitive Datatype
/* 
derived from primitive datatype that are complex in nature.
eg: array,  set, object, map
*/

let myarray = [1,2,3,4,5];

let mySet = new Set(['a','b','c','d']);
const myObj = {"name":"Anup","age":22};
let myMap = new Map([[1,2],[3,4],['a','apple','banana']])
console.log(myarray);
console.log(myFreeze);
console.log(mySet);
console.log(myObj);
console.log(myMap);













