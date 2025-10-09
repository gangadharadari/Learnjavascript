/*
Objext Oriented Programming - OOP Concepts

Polymorphism - Many forms

A variable, a function, or an object that can be created
with more than one form. That is Polymorphism

Main advantage: Dynamic behavior

Polymorphism can be achieved by below
>Method Overriding
>Method Overloading//Javascript does not support method overloading

Anyway JS doesn't support method overloading.

Inheritance & Method overriding - Must know OOPs Concept

*/
/*
a = 5;
a = "Five";
console.log(a);

//Method Overriding
function add(a,b){
    console.log("The addition of value is:"+(a+b));
}

add(4,5);

*/
//Method overloading does not support javascript

/*
a = 5;
a = "Five";//Overriding the variable value
console.log(a);

function add(a,b,c){//method overloading
    console.log("The addition of value is:"+(a+b+c));
}

add(4,5);
*/
/*
a = 5;
a = "Five";//Overriding the variable value
console.log(a);

function add(a,b,c){//method overloading
    console.log("The addition of value is:"+(a+b+c));
}

add(4,5,6);// If we give one more value to this it will work its a overriding
*/

//Inheritance with method overriding

class addition{
    add(a,b){
        console.log(a+b);
    }
}

class myaddition extends addition{//method is overloaded
    add(a,b){
        console.log("The added values are :"+(a+b));
    }
}

let madd = new addition()//Object
madd.add(8,5);

let addi = new myaddition();
addi.add(9,6);