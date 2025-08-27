// immutable
/* 
that are not changed after creation
eg: Number, BigInt, Boolean,undefine,  null, symbol, String, frozen Object
*/
// example 1
let n1 = 1;
// let n2 = 3.1415
// console.log(n1,n2);
let n3 = n1;
n1 = 2
console.log(n3);

  

// example 2
let str1 = "ANUP";
str2 = str1
str1 = str1.toLowerCase()


// console.log(str3);
console.log(str2);
console.log(str1);


// mutable
/* 
that can be changed after creation.
eg: array, set, Object, Map

*/


// Example 1
let myArr = [1,2,3,4,5]
let arr = myArr;
a = arr.pop()
// b = myArr.pop()
console.log(a);
// console.log(b);
console.log(myArr);
console.log(arr);


// example 2
let myset = new Set(['a','b','c','d']);
my_set = myset
myset.delete('c');
console.log(myset);
console.log(my_set);

//example 3
const my_Obj = {"name":"Anup","age":22};
o = my_Obj;
my_Obj["name"] = "Anup Shrestha";
console.log(my_Obj);
console.log(o);

//example 4
console.log("\nEX-4");
let my_Map = new Map([[1,2],[3,7],['a','apple','banana']]);
m = my_Map;
my_Map.set(3,10);
my_Map.set('b','bananas')
console.log(my_Map);
console.log(m);
console.log(my_Map);