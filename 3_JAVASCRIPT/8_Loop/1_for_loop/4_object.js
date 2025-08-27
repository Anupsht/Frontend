let myObj = {'a':'apple', 'b':'banana','c':'Cherry'}
console.log(myObj);

//forEach
// console.log(Object.getOwnPropertyNames(Object.prototype));
// console.log("\nForEach");
// myObj.forEach(element => {
//     console.log(element);
// });

//for loop
console.log("\n For Loop");
for (let i = 0; i < myObj.length; i++) {
    console.log(i, myObj[i]);
    
}

//for In loop
console.log("\n For in Loop");
for (const i in myObj) {
    console.log(i, myObj[i]);
}


//forOf loop
console.log("\n For of Loop");
// console.log(Object.getOwnPropertySymbols(Object.prototype));
console.log("\n keys");
for (const char of Object.keys(myObj)) {
    console.log(char);
    
}
console.log("\n values");
for (const char of Object.values(myObj)) {
    console.log(char);
    
}
console.log("\nentries");
for (const char of Object.entries(myObj)) {
    console.log(char);
    
}


