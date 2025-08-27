// 5_Protection_methods.js

/*
preventExtensions: Allows edit and delete, prevent extension
seal: Allows edit, prevent deletion and extension
freeze: prevent all 

isExtensible:
isSealed:
isFrozen:
*/
function Person(fname,lname,age){
    this.firstName = fname;
    this.lastName = lname;
    this.age = age;
 }
 
 const myFather = new Person('Jack','Jones',40)
 const myMother = new Person('Vero','Moda',40)
 const mySister = new Person('meters','Bonwe',40)
 
 // preventExtensions:
 Object.preventExtensions(myFather)
 myFather.phone = "98798798"
 myFather.firstName = "New Jack"
 delete myFather.age
 console.log(myFather)
 
 // seal:
 Object.seal(myMother)
 myMother.firstName = "New Vero"
 delete myMother.age;
 myMother.phone = "9879876896"
 console.log(myMother)
 
 // freeze:
 Object.freeze(mySister)
 mySister.firstName = "New Meter";
 delete mySister.age;
 mySister.phone = "987987987"
 console.log(mySister)
 
 // isExtensible:
 // isSealed:
 // isFrozen:
 
 console.log(Object.isExtensible(myFather)) //f
 console.log(Object.isSealed(myMother)) //t
 console.log(Object.isFrozen(mySister)) //t