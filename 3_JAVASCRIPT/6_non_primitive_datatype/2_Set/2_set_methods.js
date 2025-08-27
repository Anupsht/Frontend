console.log(Object.getOwnPropertyNames(Set.prototype))

/* 
constructor, size
add, delete, has, clear
forEach, keys, values, entries

*/

let mySet = new Set([1,2,3,3,4.4,5,6]);

//constructor, size
console.log(mySet.constructor);
console.log(mySet.size);

// add, delete, has, clear

mySet.add(49)
console.log(mySet);

mySet.delete(4.4)
console.log(mySet);
mySet.has(49)
console.log(mySet);
mySet.clear()
console.log(mySet);



//forEach, keys, values, entries

console.log("\n forEach");
mySet = new Set([1,2,3,3,4.4,5,6]);
mySet.forEach(element => {
    console.log(element);
});


console.log("\n keys");
for (const element of mySet.keys()) {
    console.log(element);
    
}

console.log("\n values");
for (const element of mySet.values()) {
    console.log(element);
    
}
console.log("\n entries");
for (const element of mySet.entries()) {
    console.log(element);
    
}