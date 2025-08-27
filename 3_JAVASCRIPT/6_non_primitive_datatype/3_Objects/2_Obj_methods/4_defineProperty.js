//4_defineProperty.js

/*
  'defineProperty',
   'defineProperties',
*/


function Person(fname,lname,age){
    this.firstName = fname;
    this.lastName = lname;
    this.age = age;
 }
 
 const myFather = new Person('Jack','Jones',40)
 const myMother = new Person("Vero","Moda",40)
 
 Object.defineProperty(myFather,"firstName",{writable:false})
 Object.defineProperty(myFather,"lastName",{enumerable:false})
 Object.defineProperty(myFather,"age",{configurable:false})
 
 myFather.firstName = "New Jack";
 delete myFather.age;
 console.log(myFather)
 
 Object.defineProperties(myMother,
     {
         firstName:{writable:false},
         lastName:{enumerable:false},
         age:{configurable:false},
 }
 )
 
 myMother.firstName = "New Vero";
 delete myMother.age;
 console.log(myMother)