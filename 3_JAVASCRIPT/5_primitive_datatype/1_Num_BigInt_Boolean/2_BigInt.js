// Define BigInt
// How to create BigInt?
/* 
=> BigInt is useful for working with vary large integers beyond the range oif the number type.
=> How to create BigInt?
# By appending n to the end of an integer literal
# usign the BigInt() constructor.

*/

// Declaration
let bigIntNum = 1234567890098765432112345n;
let bigIntConstructor = BigInt("12345678900987654321")
console.log("Appending n :", bigIntNum);
console.log("BigInt Constructor: ", bigIntConstructor);


// Operations
// Add two BigInt numbers?
// Add BigInt with Integer Numbers?
console.log("\n Operation");
console.log(10n + 20n);
// console.log(10n + 20); TypeError

