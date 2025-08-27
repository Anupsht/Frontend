/* 
=> Non-primitive, mutable, iterable data structure having keys and values
=> unlike objects, keys and values  can be any data types
=> Map are created using map constructor

*/


// creating an empty map
const emptyMap = new Map()
console.log(emptyMap, typeof emptyMap)

// creating non-empty map
const strMap = new Map([['a',"avacado"],['b',"beetroot"],['c',"chayote"]])
const mixMap = new Map([[1,100],[true,200],[undefined,300],[null,400]])
console.log(strMap)
console.log(mixMap)

// accessing values
console.log(strMap.a)