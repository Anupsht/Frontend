// Function are the first class objects(or first class citizens) in JS?

/* 
1. A function can be assign to a variable (Function Expression)
2. A function can be define inside another function (Nested Function)
3. A function can be passed as an arguments (callback function)
4. A function can be returned from other function (Closure)
5. A function can be stored in an iterable 
*/

// 1. A function can be assign to a variable (Function Expression)
/* 
This type of function is called function expression
here fxn name (addition) is optional.
The function is not accessible by its name (addition).
*/

// i. Named Expression Function
let sum = function addition(a,b){
    return a + b
}
console.log(sum(1,2));

// ii. Anonymous Expression Function
let sub = function (a,b){
    return a - b;
}
console.log(sub(5,3));


// 2. A function can be define inside another function (Nested Function)

/* This type of function is called nested function */
function outerFxn(){
    function innerFxn(){
        console.log("Inner Function");
    }
    innerFxn()
}
outerFxn()

// 3. A function can be returned from other function (Closure)
/* 
This type of funxtion are also called closure function and user define higher order function.
*/

function outerFunction(){
    function innerFunction(){
        console.log("Inner Function returned");
    }

    return innerFunction
}
let result = outerFunction()
result()


// 4. A function can be passed as an arguments (callback function)
/* 
This type of fxn are also called callback function and user define higher order function.
*/
function myFxn(arg_Fxn){
    arg_Fxn()
    
}
function normal_Fxn(){
    console.log("Normal Function");
}
myFxn(normal_Fxn)


// 5. A function can be stored in an iterable 
function Fxn1(){
    console.log("Function 1");
}
function Fxn2(){
    console.log("Function 2");
}
function Fxn3(){
    console.log("Function 3");
}

let ArrayFxn = [Fxn1,Fxn2,Fxn3];
ArrayFxn[0]()
ArrayFxn[1]()
ArrayFxn[2]()

// using loop
for(const fxn of ArrayFxn){
    fxn()
}
























