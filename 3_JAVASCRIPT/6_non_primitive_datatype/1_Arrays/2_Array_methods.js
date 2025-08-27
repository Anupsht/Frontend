console.log(Object.getOwnPropertyNames(Array))

/*
[ 'length', 'name', 'prototype', 'isArray', 'from', 'of' ]
*/

console.log(Array.length) //1
console.log(Array.name) //Array in string
console.log(Array.prototype) //common to all its instance
console.log(Array.isArray([1,2,3,4])) //true
console.log(Array.from("Hello")) //['H','e','l','l','o']
console.log(Array.of(1,2,"Hello"))

console.log(Object.getOwnPropertyNames(Array.prototype));

let myArray = ["a", "b", "c", "d", "e"];

// 1. Basic Array Properties
/*
[ 'length', constructor]
*/

console.log(myArray.length) //5
console.log(myArray.constructor) //[Function:Array]


// 2. Mutating methods: Those methods that modify the original data.
/* 
unshift(items...), push(items...), 
shift(), pop(), 
splice(start,deleteCount, items...), 
fill(value, start, end), 
copyWithin(target, start, end), 
sort(compareFunction), reverse(), 
*/

// 3. Non-mutating methods
/*
Return a new value
at, indexOf, lastIndexOf, includes, find, findIndex, findLast, findLastIndex 

Return new array
Sorting and Slicing: slice, concat, toReversed, toSorted, toSpliced
Flattening: flat, flatMap

Return string representation: 
toString, join, toLocaleString 
*/

// 4. Iteration:
/* 
forEach, map, filter, reduce, reduceRight, some, every, 
keys, values, entries. 
*/