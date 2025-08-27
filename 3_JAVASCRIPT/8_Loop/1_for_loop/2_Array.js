let myArr = [1,2,3,4,5,56,6];
console.log(myArr);

//forEach
// console.log(Object.getOwnPropertyNames(Array.prototype));
console.log("\nForEach");
myArr.forEach(element => {
    console.log(element);
});

//for loop
console.log("\n For Loop");
for (let i = 0; i < myArr.length; i++) {
    console.log(i, myArr[i]);
    
}

//for In loop
console.log("\n For in Loop");
for (const i in myArr) {
    console.log(i,myArr[i]);
}


//forOf loop
console.log("\n For of Loop");
console.log(Object.getOwnPropertySymbols(Array.prototype));
for (const char of myArr) {
    console.log(char);
    
}

//keys
console.log("\nkeys");
for (const element of myArr.keys()) {
    console.log(element);
    
}
//values
console.log("\n values");
for (const element of myArr.values()) {
    console.log(element);
    
}

//entries
console.log("\n entries");
for (const element of myArr.entries()) {
    console.log(element);
    
}
