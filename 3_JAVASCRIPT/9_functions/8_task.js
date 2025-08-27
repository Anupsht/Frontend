// Positional arguments

// Write a function calculateArea(length, width) to return the area of a rectangle. Call it with positional arguments and print the result.

function calculateArea(length,width){
    console.log("length: ",length);
    console.log("width: ",width);
    console.log("Area of rectangle: ", length * width)
}
calculateArea(10,5)


// Write a function 'swap(x,y)' that swaps the values of two variables and prints them. Call this function with positional arguments. 

function Swap(a,b){
    console.log("\nBefore Swapping:");
    console.log("a= ",a);
    console.log("b= ",b);
    console.log("After Swapping ");
    // a = a + b;
    // b = a - b;
    // a = a - b;
    [a,b] = [b,a]
    console.log("a= ",a);
    console.log("b= ",b);
    // console.log(a,b);

}
Swap(1,2);




// Object arguments
// Write a function person(fname, lname, age) that prints a person's fname, lname, and age. Call this function using object arguments.
function person({fname,lname,age}){
    console.log("\nfirst name: ",fname);
    console.log("last name: ",lname);
    console.log("Age: ",age);
}
person({fname:"Anup",lname:"Shrestha",age:22})


// Default argument

// Write a js program that calculate the total price after adding tax with the default tax = 0.5, given the calling function as below. 
// print(total_price(500))
// print(total_price(500,0.1))
function calcTotalPrice(price, tax = 0.5){
     Tprice = price*tax;
     console.log("\nTotal price after adding tax: ",Tprice + price)

}
calcTotalPrice(500)
calcTotalPrice(500,0.1)


// The arguments Object
// Write a function sumAll that returns the sum of all the numbers passed to it using "The arguments Objects". i. sumAll(1,2,3,4,5) ii. sumAll(1,2,3,4,5,6,7,8,9,10)
function sumAll(){
    let  s = 0;
    for (const element of arguments) {
        // console.log(element);
        s = s + element;
    }
    console.log("Sum: ",s);

}
sumAll(1,2,3,4,5);
sumAll(1,2,3,4,5,6,7,8,9,10)



// ...spread arguments
// Write a function sumOfArray that takes 5 positional arguments a,b,c,d,e. Find the sum of given array, myArray = [10,20,30,40,50] using ...spread. 
function sumOfArray(a,b,c,d,e){
    console.log(a+b+c+d+e);
    
}
let myArray = [10,20,30,40,50]
sumOfArray(...myArray);
 

// ...rest arguments 
// Write a function sumOfNumbers that will find sum of given numbers, 10,20,30,40,50,60 using rest argument.
function sumOfNumbers(...rest){
    console.log(rest);
    let sum = 0;
    for (const element of rest) {
        sum = sum + element;
    }
    console.log("Sum: ",sum);

}
myArray = [10,20,30,40,50]
sumOfNumbers(...myArray)

