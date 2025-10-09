/*

Object Oriented Programming  - OOP Concepts

What is prototype?// It is not available in java
It's a early version / first version of something, from which new (or)
feature versions will be developed.

With the help of prototype,
We can add new properties/methods to class/function.

When we create a object & call some method - firsr=t it will
look at the respective class/function, if ir=t not available, then it will look at the prototype only.

Prototype is  basically an object, Where we can add properties and method. Other objects which are created from class / function
also can inherit the properties / methods from prototype.

prototype based inheritance

*/

/*
// Prototype along with class
class person{
    constructor(name,id){
        this.name = name;
        this.id = id;
    }
    getname(){
        console.log("Person name is : "+this.name);
    }

}

person.prototype.status = "married";

person.prototype.getid = function(){
    console.log("Person ID is : " +this.id);
}

let myperson = new person("Ivan",100);//object
myperson.getname();
console.log("And the person is : "+myperson.status);
myperson.getid();

*/

//Prototype along with Function

function person(name,id){
    
        this.name = name;
        this.id = id;

}

person.prototype.status = "married";

person.prototype.getid = function(){
    console.log("Person ID is : " +this.id);
}

person.prototype.getname = function(){
        console.log("Person name is : "+this.name);
    }

let myperson = new person("Ivan",100);//object
myperson.getname();
console.log("And the person is : "+myperson.status);
myperson.getid();