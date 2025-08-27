// Mutating methods: Those methods that modify the original data.
/* 
unshift(items...), push(items...), 
shift(), pop(), 
splice(start,deleteCount, items...), 
fill(value, start, end), 
copyWithin(target, start, end), 
sort(compareFunction), reverse(), 
*/

myArray = ['a','b','c','d','e']
// unshift(items...), push(items...), 
// shift(), pop(),
/* 
1. Write a function that add "Hello" to the beginning and also add "World" at the last of given array.
2. Write a function that removes the first and last element from given array?
*/
myArray.unshift("Hello");
myArray.push("World");
console.log(myArray);

myArray.shift();
myArray.pop();
console.log(myArray);





// splice(start,deleteCount, items...), 
/*
3. Write a function that remove the second element from the given array.
4. Given an array, remove the third element and insert two new items (item1, item2) in its place. 
5. Write a function that replaces all the middle element(s) of an given array with value 99. 
6. Write a function that remove all the element except the first element from the given array. 
*/

myArray.splice(1,1);
console.log(myArray);

myArray.splice(2,1,'1','2');
console.log(myArray);

myArray.splice(1,3,99);
console.log(myArray);

myArray.splice(1,2);
console.log(myArray);






// fill(value, start, end), 
/*
7. An array represents temperature readings for a week:
  let temps = [22, 24, 19, 20, 18, 23, 25];
Due to a sensor issue, readings from the 3rd to the 6th day are invalid. Replace those values with null.
*/

let temps = [22, 24, 19, 20, 18, 23, 25];
temps.fill(null,2,7);
console.log(temps);



// copyWithin(target, start, end), 
/*
8. A developer is working with an array of sales data and needs to duplicate the last two months' sales values to the first two positions in the array. Given the array:
  let sales = [100, 150, 200, 250, 300];
How can they use copyWithin to copy the last two values (250, 300) to the first two positions in the array?
*/

let sales = [100, 150, 200, 250, 300];
sales.copyWithin(0,3,5);
console.log(sales);


// sort(compareFxn), reverse(), 
/*
9. Given the array fruits = ["orange", "banana", "apple", "cherry"], how can you:
  Sort the array in alphabetical order?
  Reverse the order of elements after sorting?

10. Given the array of numbers = [5,3,8,1,2,10], how can you:
  Sort the array's elements?
  Reverse the order of elements after sorting?
*/

fruits = ["orange", "banana", "apple", "cherry"]
fruits.sort();
console.log(fruits);
fruits.reverse();
console.log(fruits);



numbers = [5,3,8,1,2,10]
numbers.sort((a,b) => a - b );
console.log(numbers);



numbers.reverse();
console.log(numbers);