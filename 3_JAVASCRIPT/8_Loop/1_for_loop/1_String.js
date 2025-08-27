let myStr = "Hello";
console.log(myStr);

//forEach


//for loop
console.log("\n For Loop");
for (let i = 0; i < myStr.length; i++) {
    console.log(i, myStr[i]);
    
}

//for In loop
console.log("\n For in Loop");
for (const i in myStr) {
    console.log(i,myStr[i]);
}


//forOf loop
console.log("\n For of Loop");
console.log(Object.getOwnPropertySymbols(String.prototype));
for (const char of myStr) {
    console.log(char);
    
}


