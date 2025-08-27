// Type Conversion
// Types of Type Conversion

/*
The process of converting a variable from one data type to another.
1. Implicit type conversion
2. Explicit type conversion
*/

// Implicit Type Conversion
/*
JavaScript automatically converts one data type to another during operations.
*/

console.log("\nImplicity type conversion");
console.log("Float, Boolean, String");
console.log(10 + 3.14); // 13.14 (integer => float)
console.log(10 + true); // 11 (true is converted to 1)
console.log(10 + "5"); //105 (number => string, concatenation)
console.log(10 - "3"); //7 (string => number)
console.log(10 * "4"); //40 (string => number)
console.log(10 / "2"); //5 (string => number)

// Explicit Type Conversion (Casting)
/*
Explicit type conversion, or casting, is done manually by the programmer using JavaScript built-in functions like:
Number(), BigInt(), Boolean(),  undefined(), null(), Symbol(), String()
*/

console.log("\nExplicity type conversion");
console.log("Integer");
console.log(Number(10)); //10
console.log(Number(10n)); //10
console.log(Number(true)); //1
console.log(Number("123")); //123
console.log(Number(undefined)); //NaN
console.log(Number(null)); //0

console.log("\nBigInt");
console.log(BigInt(10)); //10n
console.log(BigInt(10n)); //10n
console.log(BigInt(true)); //1n
console.log(BigInt("123")); //123n

console.log("\nBoolean");

console.log(Boolean(10)); //true
console.log(Boolean(true)); //true
console.log(Boolean("123")); //true
console.log(Boolean(0)); //false
console.log(Boolean("")); //false

console.log("\nString");
console.log(String("Hello World!!!")); //Hello World!!!
console.log(String(12345)); //12345
console.log(String(12345n)); //12345
console.log(String(true)); //true
console.log(String(undefined)); //undefine
console.log(String(null)); //null