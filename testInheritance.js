/*
Object Oriented programming - OOP Concepts

Inheritance - we can say,
> It's way for one class to extend another class
> To reuse properties & methods from another class
>Object gets the properties & methods from parent class

Parent class / Super Class / Base class
Child class / Sub class / Derived class

Need to use 'extends' keyword
Super keyword can be used only in the child class. It used to call
constructor of parent class & to get methods of parent class

Inheritance Advantage: Code Reusability,

Note: Multiple Inheritance is not supported in javascript.
// Multiple Inheritance is not supported in javascript & Python- Multiple Inheritance is supported in java.
It can lead to complex code and difficult-to-debug errors

*/

class bike{//parent class

    constructor(cc,mileage){
        this.cc = cc;
        this.mileage = mileage;
    }
    getMileage(){
        console.log(this.cc+ " CC bike gives " + this.mileage);
    }
}

// let mybike = new bike(100,50);
// mybike.getMileage();

class honda extends bike{// chiled class
    constructor(name,cc,mileage){
        super(cc,mileage);//Super keyword under constructor method
        this.name = name;
    
    }
    getName(){
        console.log("This bike name is : "+this.name);
    }

    myMileage(){
        return super.getMileage() + this.getName();// we can resue parent class method in child class method using super keyword
    }
    //Override the method
    getMileage(){
        console.log(this.name + " Bike gives " + this.mileage + " KM");// belongs to this class only
    }
}

//objects
let myhonda = new honda("shine","125",49);
myhonda.myMileage();
myhonda.getMileage();