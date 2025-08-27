// Array
// Mutable datatypes
// Enclosed within square brackets []
// Elements can be of heterogeneous data types
// Array literals are preferred over array constructor

// Creating an empty array
let arrayLiteral = []; //preferred
let arrayConstructor = new Array(); 
console.log("arrayLiteral",arrayLiteral, typeof arrayLiteral)
console.log("arrayConstructor",arrayConstructor, typeof arrayConstructor)

// Creating an array with elements
let myArrayLiteral = [1, 2, 3, 4, 5]; 
let myArrayConstructor = new Array(1,2,3,4,5)
let mixedArray = [1, 3.14, true, "Hello"];
let heterogeneous = [1, 3.14, true, "Hello", [2, 3], new Set([6, 7]), { a: "apple", b: "banana"},new Map([['a',"apple"],['b',"ball"]])];
let nestedArray = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log("\nmyArrayLiteral",myArrayLiteral,typeof myArrayLiteral)
console.log("myArrayConstructor",myArrayConstructor, typeof myArrayConstructor)

// Indexing and slicing
myArray = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t'];

// +ve indexing
console.log(myArray[0]); // 'a'
console.log(myArray[10]); // 'k'
console.log(myArray[15]); // 'p'
console.log(myArray[20]); // undefined
console.log(myArray[-1]); // undefined

// Changing array items
let arrayX = ["apple", "banana", "cat", "dog", "elephant"];
arrayX[2] = "cherry";
console.log("\n",arrayX);