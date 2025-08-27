// 4. Iteration: 
/* 
map, filter, reduce, reduceRight, some, every, 
forEach, keys, values, entries. 
*/

// Questions
myArray = [1,2,3,4,5,6]


// map, filter, reduce, reduceRight
/*
Use map to create a new array by adding 5 to each number in the given myArray.
Use filter to return only the even numbers from the array the given myArray.
Use reduce to calculate the sum of the numbers in the given myArray.
Use reduceRight to reverse and concatenate the strings in the array ["a", "b", "c"]. The result should be "cba".
*/
stringArray = ['a','b','c'];

// function mapMyArray(n){
//     console.log(n + 5);
// }
// myArray.map(mapMyArray)
console.log(myArray.map(n => n + 5));

// function filterMyArray(n){
//     return n % 2 == 0;
// }
// result = myArray.filter(filterMyArray);
// console.log(result);

console.log(myArray.filter(n => n % 2 == 0));

// function reduceMyArray(a,b){
//     return a + b;
// }
// result = myArray.reduce(reduceMyArray);
// console.log(result);
console.log("Sum: ", myArray.reduce((a,b) => a + b));


console.log(stringArray.reduceRight((a,b) => a + b));




// some, every
/*
Use some to check if the given myArray contains any even numbers.
Use every to check if all numbers in the given myArray are even.
*/

console.log(myArray.some(n => n % 2 == 0));
console.log(myArray.every(n => n % 2 == 0));




// forEach, keys, values, entries
/*
=> Write a function that uses forEach to multiply each number in the given myArray by 2 and log the results in new array. 
=> If array = [10, 20, 30, 40, 50], demonstrate how to:
  Use keys() to print indices of the array. 
  Use values() to print values of the array. 
  Use entries() to print both the index and value.
*/

myArray = [10, 20, 30, 40, 50]

let newArr = [];
myArray.forEach(element => {
     newArr.push(element * 2);
});
console.log(newArr);


for (const element of myArray.keys()) {
    console.log(element);
}
for (const element of myArray.values()){
    console.log(element);
}
for (const element of myArray. entries()){
    console.log(element);
}
