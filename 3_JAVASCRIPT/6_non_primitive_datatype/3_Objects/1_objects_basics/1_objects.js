// 1_Objects.js

// Object in js
/*
=> Non-primitive, mutable, non-iterable data structure
=> Created by using curly brackets or using object constructor having keys and values. 
=> Keys should be either string or symbol data types; values can be any data types; if keys are not string, they are implicitly converted into string
=> We can enclose key (string) in single quotation or double quotation or without quotation marks. 

*/

// Creating an empty object
const emptyObjLiterals = {}
const emptyObjConstructor = new Object()
console.log(emptyObjLiterals, typeof emptyObjLiterals)
console.log(emptyObjConstructor, typeof emptyObjConstructor)

// Creating non-empty object
const sym1 = Symbol("key1")
const strObject = {'a':"apple","b":"banana",c:"cherry"}
const mixObject = {1:100,true:200,null:300,undefined:400,[sym1]:"value1"}
console.log(strObject)
console.log(mixObject)

// Accessing object
const fruits = {'a':"apple",'b':"banana",'c':"cherry",1:"400"}
console.log(fruits.a)
console.log(fruits['b'])
console.log(fruits['c'])
console.log(fruits['1'])

fruits.a = "avacado";
fruits['1'] = 401;
console.log(fruits)