// console.log(Object.getOwnPropertyNames(String.prototype))

let mysentence = "abcdefghijklmnopqrstuvwxyz";

// 1. String Properties
console.log("\nString Properties ");
/*
length: Returns the length of the string.
constructor: Refers to the function that created the string's prototype.
*/
// Example
console.log(mysentence.length);
console.log(mysentence.constructor);

// 1. Indexing 
console.log("\nIndexing...")
/*
charAt(index): Returns the character at the specified index. (ES1,empty,legacy)
at(index): Returns the character at the specified index. (ES2022,-ve,undefine)

charCodeAt(index): Returns the Unicode value of the character at the specified index.(😊,surrogate pairs)
codePointAt(index): Returns the Unicode code point of a character.(😊, Unicode)
*/
// Example
console.log(mysentence.charAt(6)); //g
console.log(mysentence.at(2)); //c
console.log(mysentence.charCodeAt(0)); // 97
console.log(mysentence.codePointAt(0)); //97

// 3. Slicing:
console.log("\nExtracting Substrings ");
/*
slice(start, end): Extracts a section of a string. (accept -ve)
substring(start, end): Extracts a substring between indices. (if start?>end, swaps)
substr(start, length): Extracts a substring (deprecated but still used).
split(separator[, limit]): Splits the string into an array.
*/

console.log(mysentence.slice(0,5));
console.log(mysentence.substring(0,19));
console.log(mysentence.substr(8,10));
let sentence = "codding is in my blood"
console.log(mysentence.split("m"));





// 3. Searching
console.log("\nSearching ");
/*
indexOf(searchValue[, fromIndex]): Finds the index of the first occurrence of a substring.
lastIndexOf(searchValue[, fromIndex]): Finds the index of the last occurrence of a substring.

includes(searchValue[, start]): Checks if the substring exists in the string.
startsWith(searchValue[, start]): Checks if the string starts with the given substring.
endsWith(searchValue[, length]): Checks if the string ends with the given substring.
*/
mysentence = "abcdefghijklmnopqrstuvwxyz";
console.log(mysentence.indexOf('a'));
console.log(mysentence.lastIndexOf('u'));
console.log(mysentence.includes('u'));
console.log(mysentence.startsWith('a'));
console.log(mysentence.endsWith('z'));



// 4. String Modification
console.log("\nString Modification ");
mysentence = "  abcxyzabcxyz  "
/*
concat(string1, string2, ...): Concatenates strings. (+, interpolation)

toUpperCase(): Converts the string to uppercase.
toLowerCase(): Converts the string to lowercase.

replace(searchValue, replaceValue): Replaces the first occurrence of a substring.
replaceAll(searchValue, replaceValue): Replaces all occurrences of a substring.

repeat(count): Repeats the string a specified number of times.

padStart(targetLength[, padString]): Pads the start of the string.
padEnd(targetLength[, padString]): Pads the end of the string.

trim(): Removes whitespace from both ends of the string.
**trimStart() / trimLeft(): Removes whitespace from the start of the string.
**trimEnd() / trimRight(): Removes whitespace from the end of the string.
*/

let string1 = '  Hello World   '
let string2 = 'Happy Coding!!!'
console.log(string1.concat(" ", string2));
console.log(`${string1} ${string2}`);
console.log(string1 + string2);
console.log(string1.replace('H','P'));
console.log(string2.repeat(2));
console.log(string1.padStart(15,"*"));
console.log(string2.padEnd(30,"*"));
console.log(string1.trim());
console.log(string1.trimStart());
console.log(string1.trimEnd());
