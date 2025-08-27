/* 
=> non-primitive, mutable, iterable data structure
=> Order and unique collection of elements; without index
=> Created by using set constructor
*/

// Creating an empty set
let emptySet = new Set()
console.log(emptySet);

// Creating non-empty set

let intSet = new Set()
intSet.add(1)
intSet.add(2)
intSet.add(3)
intSet.add(4)
console.log(intSet);

let strSet = new Set("Hello")
console.log(strSet);

let arrSet = new Set([1,2,3,4,5]);
console.log(arrSet);

let objSet = new Set()
objSet.add({'a':"apple"})
objSet.add({'b':"banana"})
console.log(objSet);

let mapSet = new Set([['a','apple'],['b','banana']])
console.log(mapSet);

// Accessing set element
let myset = new Set([1,2,3,34,45,5]);
console.log(myset[0]); //undefined
