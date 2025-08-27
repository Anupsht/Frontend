//Scope
/* function myFunction() {
  
    var pizzaName = "Margarita";
    // Code here can use pizzaName
    
    console.log(pizzaName)


  }
  myFunction() */

  // Code here can't use pizzaName




// Callback
// const isEven = (n) => {
//   return n % 2 == 0;
// }

// let printMsg = (evenFunc, num) => {
//   const isNumEven = evenFunc(num);
//   console.log(`${num} is an even number: ${isNumEven}.`)

// }

// Pass in isEven as the callback function
// printMsg(isEven, 4); 
// => The number 4 is an even number: True.



// const promise = new Promise((resolve, reject) =>{
//   let res = true;
//   if (res){
//     resolve("Resolved")
//   }else {
//     reject("Error");
//   }
// });
// promise.then((res) => console.log(res), (err) => console.log(err));


// function myFunction(){
//   const prom = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//       resolve("Resolved");
//     },1000);
//   });
// }

// async function myFxn() {
//   try{
//     const data = await myFunction();
//     console.log(data);
//     console.log("processing data.....");
//     console.log("Displaying data......");
//   }catch(error){
//     console.error(error);
    
//   };  
// }

// myFxn();


// var http = require('http');

// http.createServer(function(req,res){
//   res.writeHead(200,{'Content-type':'text/html'});
//   res.end('Hello World!');
// }).listen(8080);








let queryParameter = "username=Anup; email=abc@gmail.com"

let queryParam = new URLSearchParams(queryParameter);
console.log(queryParam)
let queryName = queryParam.get("username");
let queryEmail = queryParam.get("email")
console.log(queryName)
console.log(queryEmail)

console.log(Object.getOwnPropertyNames(Map.prototype))
console.log(Object.getOwnPropertyNames(URLSearchParams.prototype))
// elementName.textContent = "Username: " + queryName;
// elementEmail.textContent = "Your Email is : " + queryEmail;




















  


