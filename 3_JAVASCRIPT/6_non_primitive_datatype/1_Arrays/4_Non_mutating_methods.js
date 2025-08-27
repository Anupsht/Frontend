// 3. Non-mutating methods


// ****************** Return a new value or index *************************************
/* 
at(index)
indexOf(value), lastIndexOf(value), 
includes(value), 
find(fxn), findLast(fxn),
findIndex(fxn), findLastIndex(fxn) */

myArray = [11, 33, 55, 44, 22, 33, 77];

// at(index)
/*
=> Write a function to return the first element of any array. 
=> Write a function to return the last element of any array.
*/

res = myArray.at(0);
console.log(res);

lastElement = myArray.at(6)
console.log(lastElement);

// indexOf(value), lastIndexOf(value)
/*
=> Write a function to find the index of element '33' in the given array.
=> Write a function to find the last index of a element '33' in the given array.
*/

result = myArray.indexOf(33);
console.log(result);

result = myArray.lastIndexOf(33);
console.log(result);



// includes(value)
/*
=> Write a function that checks if element '22' exists in a given array. 
*/
check = myArray.includes(22);
console.log(check);


// find(fxn), findLast(fxn),
/*
=> Find first even number. 
=> Find the last even number. 
*/

// function evenNumber(number){
//     return number % 2 == 0;
// }
// let evenNum = number => number % 2 == 0;
console.log("Check even Number in myArray: ");

result = myArray.find(number => number % 2 == 0);
console.log(result);


function evenNumber(number){
    return number % 2 == 0;
}
result = myArray.findLast(evenNumber);
console.log(result);



// findIndex(fxn), findLastIndex(fxn)
/*
=> Find the index of first even number. 
=> Find the index of last even number. 
*/
function evenNumber(number){
    return number % 2 == 0;
}
result = myArray.findIndex(evenNumber);
console.log(result);

function evenNumber(number){
    return number % 2 == 0;
}
result = myArray.findLastIndex(evenNumber);
console.log(result);




// ************ Return new array ********************************
/*
Sorting and Slicing: slice, concat, toReversed, toSorted, toSpliced
Flattening: flat, flatMap
*/

// slice(start,end), concat()
/*
=> If numbers = [5, 10, 15, 20, 25, 30], write a JavaScript expression to:
   - Extract the subarray [15, 20, 25].
   - Create a new array that combines numbers and [35, 40, 45].
*/
numbers = [5, 10, 15, 20, 25, 30];
let sliceNumber = numbers.slice(2,5);
console.log(sliceNumber);

let newArray = [35, 40, 45];
result = numbers.concat(newArray);
console.log(result);




// toSorted, toReversed, toSpliced(index,deleteCount,item1,item2)
/* If fruits = ['Banana', 'Apple', 'Cherry', 'Mango'], write a JavaScript expression to:
   - Create a new array that is sorted alphabetically without altering the original array. 
   - Create a new array that is a reversed version of the sorted array without modifying the orginal array. 
   - Create a new array without 'Mango' and add "Dragon fruits" in its place, without modifying the original array. 
*/

fruits = ["Banana", "Apple", "Cherry", "Mango"];
fruitSorted = fruits.toSorted();
console.log(fruits);
console.log(fruitSorted);

fruitReversed = fruitSorted.toReversed();
console.log(fruitReversed);

fruitSplice = fruitSorted.toSpliced(3,1,"Dragon fruits");
console.log(fruitSplice);

// flat, flatMap(fxn)
/*
=> A data scientist is working with a dataset stored as a nested array:
[[1, 2], [3, 4,], [5,6]].
They need to flatten it to a single-level array. 

=> A movie database contains an array of objects, where each object represents a director and their movies:
    const directors = [
      { name: 'Christopher Nolan', movies: ['Inception', 'Interstellar'] },
      { name: 'Steven Spielberg', movies: ['Jaws', 'Jurassic Park'] },
      { name: 'James Cameron', movies: ['Avatar', 'Titanic'] }
    ];
You want to create a single flat array of all movie names without using loops.
*/

nested_array = [
  [1, 2],
  [3, 4],
  [5, 6],
];

flatArray = nested_array.flat();
console.log(flatArray);


const directors = [
  { name: "Christopher Nolan", movies: ["Inception", "Interstellar"] },
  { name: "Steven Spielberg", movies: ["Jaws", "Jurassic Park"] },
  { name: "James Cameron", movies: ["Avatar", "Titanic"] },
];



result = directors.flatMap(movie => movie.movies);
console.log(result);









// ********************************************** Return string representation *************************************************
// toString, join

/*
=> A developer is working with a numeric_array [10, 20, 30]. They need to send it to a logging system as a string. Which method can they use to convert the array into "10,20,30" format?
=> An e-commerce website wants to display product categories like "Clothing > Men > Shirts". How can they use the product_array ['Clothing', 'Men', 'Shirts'] and join to generate this breadcrumb-like string?
*/

numeric_array = [10, 20, 30];
stringArray = numeric_array.toString();
console.log(stringArray);


product_array = ["Clothing", "Men", "Shirts"];
category = product_array.join(" > ");
console.log(category);