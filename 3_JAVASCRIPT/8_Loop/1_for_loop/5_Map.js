let myMap = new Map([['a',"avacado"],['b',"beetroot"],['c',"chayote"]])
console.log(myMap);

//forEach
console.log(Object.getOwnPropertyNames(Map.prototype));
console.log("\nForEach");
myMap.forEach(element => {
    console.log(element);
});

//for loop
console.log("\n For Loop");
for (let i = 0; i < myMap.length; i++) {
    console.log(i, myMap[i]);
    
    
}

//for In loop
console.log("\n For in Loop");
for (const i in myMap) {
    console.log(i,myMap[i]);
}


//forOf loop
console.log("\n For of Loop");
console.log(Object.getOwnPropertySymbols(Map.prototype));
for (const char of myMap) {
    console.log(char);
    
}

//keys
console.log("\nkeys");
for (const element of myMap.keys()) {
    console.log(element);
    
}
//values
console.log("\n values");
for (const element of myMap.values()) {
    console.log(element);
    
}

//entries
console.log("\n entries");
for (const element of myMap.entries()) {
    console.log(element);
    
}
