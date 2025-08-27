// iterable (string, array, set, map)
/*
=> object that can be looped over 
=> object that has an [Symbol.iterator]() method which returns an iterator

*/

// iterator 
/*
=> object with a next() method that returns {value, done}.
*/

// String : iterable; [ Symbol(Symbol.iterator) ]
console.log("\nString")
console.log(Object.getOwnPropertySymbols(String.prototype))

let myString = "Hello";

let iterator = myString[Symbol.iterator]();

while(true){
    let result = iterator.next()
    if (result.done) {
        break;
    }
    console.log(result.value)
}

// Array : iterable; [ Symbol(Symbol.iterator) ]
console.log("\nArray")
console.log(Object.getOwnPropertySymbols(Array.prototype))

let myArray = [10,20,30,40,50];

iterator = myArray[Symbol.iterator]();

while(true){
    let result = iterator.next()
    if (result.done) {
        break;
    }
    console.log(result.value)
}

// Set : iterable; [Symbol(Symbol.iterator)]
console.log("\n Set");
console.log(Object.getOwnPropertySymbols(Set.prototype));

let mySet = new Set([1,2,3,4,5,6,7,9])
let setIterator = mySet[Symbol.iterator]();

while(true){
    let result = setIterator.next()
    if (result.done) {
        break;
    }
    console.log(result.value)
}

// Object : is not iterable; 
console.log("\n Object");
console.log(Object.getOwnPropertySymbols(Object.prototype));


// Map : iterable; [Symbol(Symbol.iterator)]
console.log("\n Map");
console.log(Object.getOwnPropertySymbols(Map.prototype));

let myMap = new Map([['a',"avacado"],['b',"beetroot"],['c',"chayote"]])
let mapIterator = myMap[Symbol.iterator]();

while(true){
    let result = mapIterator.next()
    if (result.done) {
        break;
    }
    console.log(result.value)
}