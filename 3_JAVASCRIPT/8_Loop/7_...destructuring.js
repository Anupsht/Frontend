/* 
spread: unpacking
rest: packing
destructuring: unpacking, assigning into variables

*/


//String 
console.log("\nString");
let myStr = "Hello"
console.log(...myStr);
console.log([...myStr]);
let [s1,s2,s3,s4,s5] = myStr;
console.log("s1= ", s1);
console.log("s2= ", s2);
console.log("s3= ", s3);
console.log("s4= ", s4);
console.log("s5= ", s5);

//Array
console.log("\n Array");

let myArr = [10,2,3,4,5];
console.log(...myArr);
console.log([...myArr]);
let [a1,a2,a3,a4,a5] = myArr;
console.log("a1= ",a1);
console.log("a2= ",a2);
console.log("a3= ",a3);
console.log("a4= ",a4);
console.log("a5= ",a5);

//Set
console.log("\n Set");

let mySet = new Set([1,2,3,4,5,6,7])
console.log(...mySet);
console.log([...mySet]);
[a1,a2,a3,a4,a5,a6,a7] = mySet;
console.log("a1= ",a1);
console.log("a2= ",a2);
console.log("a3= ",a3);
console.log("a4= ",a4);
console.log("a5= ",a5);
console.log("a6= ",a6);
console.log("a7= ",a7);


//Object
console.log("\n Object");

let myObj = {'a':"apple",'b':"banana",'c':"cherry"}
console.log(...Object.entries(myObj));
console.log(...[Object.entries(myObj)]);
let [o1,o2,o3] = Object.entries(myObj);
console.log("o1= ",o1);
console.log("o2= ",o2);
console.log("o3= ",o3);


//Map
console.log("\n Map");

let myMap = new Map([['a',"apple"],['b',"banana"],['c',"cherry"]])
console.log(...myMap);
console.log([...myMap]);
let [m1,m2,m3] = myMap;
console.log("m1= ",m1);
console.log("m2= ",m2);
console.log("m3= ",m3);