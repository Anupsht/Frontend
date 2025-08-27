// Without using rest and Spread operator
/*
Given string: let myString = "Hello"; Get the following output?
Output: [ 'H', 'e', 'l', 'l', 'o' ]
*/

// String 
console.log("\n...String...");
let myString = "Hello";
// res = myString.split("");
// console.log(res);
console.log(...myString);
console.log([...myString]);


/*
Given array: 
let myArray1 = ["apple","banana","cherry"]
let myArray2 = ["orange","mango"]
Merged the two given array.
Create a shallow copy of the merged array. 
*/

//Array
console.log("\n...Array...")
let myArray1 = ["apple","banana","cherry"]
let myArray2 = ["orange","mango"]

res = myArray1.concat(myArray2);
console.log(res);

console.log(...res);
console.log([...res]);

let shallowCopy = [...res]
console.log(shallowCopy);

// console.log(Object.getOwnPropertyNames(Array.prototype));

// let shallowCopy = Array.from(res);
// shallowCopy.pop();
// console.log(res);
// console.log(shallowCopy);





/*
Given set:
let mySet = new Set(["apple","banana","cherry"])
Convert it into array. 
*/

// Set
console.log("\n...Set...")
let mySet = new Set(["apple","banana","cherry"])

console.log(...mySet);
console.log([...mySet]);

// res = Array.from(mySet);
// console.log(res);




/*
object: Object <=> Array, Shallow copying and merging arrays
Given object: 
let myObject1 = {'a':"apple",'b':"banana",'c':"cherry"}
let myObject2 = {'o':"orange",'m':"mango"}
Merged the two given object, 
Created a shallow copy of the merged object.  
*/

//Object
console.log("\n...Object...")
let myObject1 = {'a':"apple",'b':"banana",'c':"cherry"}
let myObject2 = {'o':"orange",'m':"mango"}

// res = Object.assign(myObject1,myObject2);
// console.log(res);

let empObj = {...myObject1, ...myObject2}
console.log(empObj);

let shallowObj = [...Object.entries(empObj)]
console.log(shallowObj);



// console.log(Object.getOwnPropertyNames(Object));
// console.log(Object.getOwnPropertyNames(Object.prototype));

// const emptyObj = {}
// shallowCopy = Object.assign(emptyObj,res)
// shallowCopy.o = "oooooo"
// console.log(res);
// console.log(shallowCopy);






/*
Map: 
let myMap = new Map([['a',"apple"],['b',"banana"],['c',"cherry"]])
Convert it into array. 
*/

//Map
console.log("\n...Map...")
let myMap = new Map([['a',"apple"],['b',"banana"],['c',"cherry"]])

// res = Array.from(myMap);
// console.log(res);
console.log([...myMap]);