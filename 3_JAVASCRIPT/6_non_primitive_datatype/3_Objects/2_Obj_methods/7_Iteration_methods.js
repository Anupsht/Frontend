function Person(fname,lname,age){
    this.firstName = fname
    this.lastName = lname
    this.age = age
}

const myFather = new Person('Anup','Shrestha',22)

//keys
console.log("\nKeys");
console.log(Object.keys(myFather));

for (const element of Object.keys(myFather)) {
    console.log(element);
    
}
console.log("\n values");
console.log(Object.values(myFather));

for (const element of Object.values(myFather)) {
    console.log(element);
    
}
console.log("\n entries");
console.log(Object.entries(myFather));

for (const element of Object.entries(myFather)) {
    console.log(element);
    
}