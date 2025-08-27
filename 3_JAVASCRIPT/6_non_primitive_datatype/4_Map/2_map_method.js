// 1_Map_methods.js

/*
constructor, size
get, set
delete, has, clear
forEach, keys,values, entries
*/

const myMap = new Map([['a',"avacado"],['b',"beetroot"],['c',"chayote"]])

// constructor, size
console.log("\nConstrucor, size")
console.log(myMap.constructor)
console.log(myMap.size)

// get, set
console.log("\nget, set")
console.log(myMap.get('a'))
console.log(myMap.get('b'))
console.log(myMap.get('c'))

myMap.set('d',"dragon fruits")
console.log(myMap)

// delete, has, clear
console.log("\ndelete, has, clear")
myMap.delete('d')
console.log(myMap)

console.log(myMap.has('d'))

myMap.clear()
console.log(myMap)

// forEach, keys,values, entries

const vegFruits = new Map([['a',"avacado"],['b',"beetroot"],['c',"chayote"]])

console.log("\nforEach")
vegFruits.forEach(element => {
    console.log(element)
});

console.log("\nkeys")
for (const element of vegFruits.keys()) {
    console.log(element)
}

console.log("\nvalues")
for (const element of vegFruits.values()) {
    console.log(element)
}

console.log("\nentries")
for (const element of vegFruits.entries()) {
    console.log(element)
}