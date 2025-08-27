/* 
A movie database contains an array of objects, where each object represents a director and their movies:
    const directors = [
      { name: 'Christopher Nolan', movies: ['Inception', 'Interstellar'] },
      { name: 'Steven Spielberg', movies: ['Jaws', 'Jurassic Park'] },
      { name: 'James Cameron', movies: ['Avatar', 'Titanic'] }
    ];
You want to create a single flat array of all movie names without using loops.
*/

const directors = [
    { name: 'Christopher Nolan', movies: ['Inception', 'Interstellar'] },
    { name: 'Steven Spielberg', movies: ['Jaws', 'Jurassic Park'] },
    { name: 'James Cameron', movies: ['Avatar', 'Titanic'] }
  ];

  // using flatmap
  newMovies = directors.flatMap(Movie => Movie.movies)
  console.log(newMovies);  
  

let empMovie = [];
for (const element of directors.map(Movie => Movie.movies)) {
    empMovie.push(...element);
}
console.log(empMovie);

// using forof and spread
let film = [];
for (const element of directors) {
    film.push(...element.movies);
}
console.log(film);

//using forof and flat
let film1 = [];
for (const element of directors) {
    film1.push(element.movies)
}
console.log(film1.flat());


//using map and flat
let film2 = directors.map(Film => Film.movies);
console.log(film2.flat());

//String

/*  
1. Write a program that checks if a string is a palindrome.  
2. Write a program that takes a sentence as input and prints the number of words in that sentence.  
3. Write a program that takes a string as input and counts the number of uppercase letters in the string.  
4. Write a program that takes a string as input and counts the number of vowels in it.  
*/







// Array
/*  
1. Generate an array of numbers from 1 to 10 using a for loop and array methods.  
2. Given an array, return a new array with only the even numbers.  
   let myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];  
3. Find the second largest element in an array.  
   let myArray = [10, 20, 5, 7, 3];  
4. Remove duplicates from an array.  
   let myArray = [1, 2, 2, 3, 4, 4, 5];  
5. Write a program to count the occurrences of each element in an array.  
   let myArray = ['a', 'b', 'b', 'c', 'd', 'd', 'd'];  
*/

/*  
1. Generate an array of numbers from 1 to 10 using a for loop.  
2. Given an array, return a new array with only the odd numbers.  
   let myArray = [1,2,3,4,5,6,7,8,9,10];  
3. Given the array myArray = [1, 2, 3, 2, 4, 2, 5],  
   write code to find how many times the number 2 appears and its first index.  
*/


//set
/*  
1. Generate a Set of numbers from 1 to 10 using a for loop.  
2. Given a Set, return a new Set with only the prime numbers.  
   let mySet = new Set([1,2,3,4,5,6,7,8,9,10]);  
3. Create a Set, add an element to it, and then remove an element.  
   Print the Set after each operation.  
*/


//Object
/*  
1. Generate an object where the keys are numbers from 1 to 10  
   and the values are their squares using a for loop.  
2. Given an object, return a new object with only the properties  
   where the value is greater than 50.  
   let myObject = {a:100, b:20, c:60, d:80, e:40, f:30, g:10, h:70};  
*/
