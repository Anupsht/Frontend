// Normal Addition Function
function Addition(a,b){
    return a + b
}
console.log(Addition(5,5));

// Named Expression Function
let Add = function Addition(a,b){
    return a + b
}
console.log(Add(5,5));

// Anonymous Expression Fxn
let Sub = function (a,b){
    return a - b
}
console.log(Sub(10,5));

// Arrow Function
console.log("\nArrow Function");
let mul =  (a,b) => {
    return a * b
}
console.log(mul(5,4));

// Case I:
let div = (a,b) => a / b
console.log(div(20,4));

// Case II:
let sqrt = x => x * x
console.log(sqrt(5));

// Case III:
let message = () => "Hello World"
console.log(message());