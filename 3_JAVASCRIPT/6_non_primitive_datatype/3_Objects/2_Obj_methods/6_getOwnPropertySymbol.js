// 6_getOwnPropertySymbol.js

let sym1 = Symbol("key1")
let sym2 = Symbol("key2")
let sym3 = Symbol("key3")

myObject = {
    'a' : "avacado",
    'b' : "beetroot",
    'c' : "chayote",
    [sym1] : "value1",
    [sym2] : "value2",
    [sym3] : "value3",
}

console.log(myObject.a) //avacado
console.log(myObject.b) 
console.log(myObject.c)

console.log(myObject[sym1]) 
console.log(myObject[sym2]) 
console.log(myObject[sym3]) 

console.log(myObject)
console.log(Object.getOwnPropertyNames(myObject))
console.log(Object.getOwnPropertySymbols(myObject))

console.log("\n")
console.log(Object.getOwnPropertySymbols(Object))
console.log(Object.getOwnPropertySymbols(Object.prototype))
console.log(Object.getOwnPropertySymbols(Object.getPrototypeOf(Object)))