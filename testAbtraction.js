/*
Object Oriented programming - OOP Concepts

Abstaction - // Abstract method directly not in Javascript / it there in java and typescript
Hide the implementation & show only required details

Abstract class can't be instantiated.
- Means can't create object for an abstract class directly
- But another class can inherit from abstract class

Abstract method: It contains no implementation details

uses:
It's useful for stracture the code & to enforce behavior


*/
/*
class product{
    constructor(name,price){
        this.name = name;
        this.price = price;
    }

    getGST(){
        return this.price * 0.18;
    }
    getFinalPrice(){// this is an abstract method
        //
    }
}

let myproduct = new product("Dell",5000);
console.log(myproduct.getGST());

class dell extends product{
    constructor(name,price){
        super(name,price);
    }
    getFinalPrice(){
        return this.price + super.getGST();// that method is created and used in child class
    }
    }
}

let mdell = new dell("mouse",2000);
console.log(mdell.getFinalPrice());

*/

class product{
    constructor(name,price){
        this.name = name;
        this.price = price;
        if( this.constructor == product){
            throw new Error ("It's an Abstract class");
        }
    }

    getGST(){
        return this.price * 0.18;
    }
    getFinalPrice(){// this is an abstract method
        //
    }
}


// let myproduct = new product("Dell",5000);
// console.log(myproduct.getGST());

class dell extends product{
    constructor(name,price){
        super(name,price);
    }
    getFinalPrice(){
        return this.price + super.getGST();
}
}

let mdell = new dell("mouse",2000);
console.log(mdell.getFinalPrice());
console.log(mdell.getGST());