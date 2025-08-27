// Types of argument in JS function

/* 
1. Positional Argument : Argument based in order
2. Keyword Argument: Function can accept objects
3. Default Argument: Arguments with default values
4. The argument Object: Deprecated for new code, not available in arrow functions
5. ...spread, ...rest arguments : unpacking and packing 

*/


//Positional Argument
console.log("\nPositional Argument");
function myFather(fname,lname,age){
    console.log("First name: ", fname);
    console.log("Last name: ", lname);
    console.log("Age: ", age);
}

myFather("Shyam Krishna","Shrestha",53);

//Object Argument
console.log("\Object Argument");
function myMother({fname,lname,age}){
    console.log("First name: ", fname);
    console.log("Last name: ", lname);
    console.log("Age: ", age);
}

myMother({fname:"Krishna Laxmi", lname:"Shrestha",age:51});


//Default Argument
console.log("\nDefault Argument");
function mySister(fname,lname,age,address="Madhyapur Thimi"){
    console.log("First name: ", fname);
    console.log("Last name: ", lname);
    console.log("Age: ", age);
    console.log("Address: ",address);
}
mySister("Anjali","Shrestha",28)


//The Argument Object
console.log("\nThe Argument Object");
function sumOfArgument(){
    console.log(arguments);
    for (const element of arguments) {
        console.log(element);
        
    }
}
sumOfArgument(10,20,30,40,50)


// ...spread, ...rest arguments


console.log("\n...spread");
function sumOfNumbers(a,b,c,d,e){
    console.log(a,b,c,d,e);
}
let arr = [11,22,33,44,55]
console.log(...arr); //unpacking, spread

console.log("\n ...rest");
function sumOfArgs(...args){ //packing, rest
    console.log(args);
}
sumOfArgs(10,20,30,40,50)
sumOfArgs(10,20,30,40,50,74,83,983);

console.log("\n...spread, ...rest");
function sumOfParameter(a,b,...rest){
    console.log(a,b);
    console.log(rest);
}

let myArray = [1,2,3,4,5,6,7]
sumOfParameter(...myArray) //unpacking,spread