// Here’s a list of basic JavaScript functions commonly used in day-to-day programming:

// 1. Output/Logging Functions
/*
console.log(value): Logs output to the browser console.
alert(message): Displays a popup alert box.
document.write(content): Writes directly to the HTML document (rarely used).a// Four types of user define function
/*
with argument, with return type
with argument, with no return type
with no argument, with return type
with no argument, with no return type
*/

// with argument, with return type
function addition(a,b){
    return a + b
}
console.log("Addition ",addition(4,5)) 

// with arugment, with no return type
function subtraction(a,b){
    console.log("Subtraction ",a-b)
}
subtraction(6,3)

// with no argument, with return type
function multiplication(){
    let a = 4, b = 5
    return a * b 
}
console.log("Multiplication ",multiplication())

// with no argument, with no return type
function division(){
    let a=10,b =2
    console.log("Division",a/b)
}

division()


// 2. Input Functions
/*
prompt(message): Displays a dialog box to get input from the user.
confirm(message): Displays a dialog box with "OK" and "Cancel" options, returns true if OK is clicked.
*/

// 3. Constructor function
/*
Number(value): Converts a value to a number.
Boolean(value): Converts a value to a boolean.
String(value): Converts a value to a string.
Array(): Similar to Python's `list()`.
Set(): Similar to Python's `set()`.
Object(): Equivalent to Python's `dict()`.
*/