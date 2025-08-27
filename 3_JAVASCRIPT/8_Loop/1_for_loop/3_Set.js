let mySet = new Set([1,2,3,4,45,5]);
console.log(mySet);

//forEach
console.log(Object.getOwnPropertyNames(Set.prototype));

console.log("\nForEach");
mySet.forEach(element => {
    console.log(element);
});

//for loop
console.log("\n For Loop");
for (let i = 0; i < mySet.length; i++) {
    console.log(i, mySet[i]);
    
}

//for In loop
console.log("\n For in Loop");
for (const i in mySet) {
    console.log(i,mySet[i]);
}


//forOf loop
console.log("\n For of Loop");
console.log(Object.getOwnPropertySymbols(Set.prototype));
for (const char of mySet) {
    console.log(char);
    
}

//keys
console.log("\nkeys");
for (const element of mySet.keys()) {
    console.log(element);
    
}
//values
console.log("\n values");
for (const element of mySet.values()) {
    console.log(element);
    
}

//entries
console.log("\n entries");
for (const element of mySet.entries()) {
    console.log(element);
    
}
