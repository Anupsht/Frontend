//break
console.log("\nbreak");
for (let i = 1; i <= 20; i++) {
    if(i == 10){
        break
    }
    console.log(i);
}

//continue
// WAP in JS to skip the multiplication of 5
console.log("\n continue");
for (let i = 1; i <= 20; i++) {
    if(i % 5 == 0){
        continue
    }
    console.log(i);
}