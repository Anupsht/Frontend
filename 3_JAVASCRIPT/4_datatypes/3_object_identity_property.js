// object identity property

/* 
each object in JS have a unique identity, inspected using the '===' operator or object.is()

*/

// Immutable
/* 
For immutable objects, identical value share the same memory address
*/

// eg: Number
let x = 10;
let y = 10;
console.log(x === y); //true

let str1 = "abc";
let str2 = "abc";
console.log(str2 === str2); //true

// mutable
/* 
mutable objects, even with the same content do not share memory
*/

// eg Array
let arr1 = [1,2,3,4,5];
let arr2 = [1,2,3,4,5];
console.log(arr1 === arr2); //false

// set
let set1 = new Set([1,2,3]);
let set2 = new Set([1,2,3]);
console.log(set1 === set2); // false

// object
let obj1 = {"name": "Anup", "age":22};
let obj2 = {"name": "Anup", "age":22};
console.log(obj1 === obj2); //false


//Map
let map1 = new Map([[1,2],[3,7],['a','apple','banana']]);
let map2 = new Map([[1,2],[3,7],['a','apple','banana']]);
console.log(map1 === map2); //false