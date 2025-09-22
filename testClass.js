/*

Object oriented programming - OOP Concepts
Unlike structural, this is based on real life entities.

Class is a template to define objects.

Class - It contains variables & methods.
Object - It's an instance of class

Example:
Home blueprint is a class 
With home blue print, we can no of homes - thats Object

>Create a class 
>Create a method & class variables (this keyword)
>Create another method to use class variables
>Create an object
>Use the class methods using object

>Pass arguments to class method

>Create constructor method
>Create multiple objects using class

*/

// Create a class
/*
class MobilePhone{

    phoneDetails(){
        this.phoneName = 'Apple'; // this keyword refers to entire class 
        this.phoneStorage = 'Internal';// now is this method variables use to entire class
        this.phoneMemory = 'Internal';
    }

    phoneSpec(){

        console.log(this.phoneName,this.phoneStorage);
    }

}

let phone1 = new MobilePhone(); // Object creation
phone1.phoneDetails();
phone1.phoneSpec();
*/
/*
class MobilePhone{

    phoneDetails(pName,pStorage,pMemory){
        this.phoneName = pName; // this keyword refers to entire class 
        this.phoneStorage = pStorage;// now is this method variables use to entire class
        this.phoneMemory = pMemory
    }

    phoneSpec(){

        // console.log(this.phoneName,this.phoneStorage,this.phoneMemory);
        //console.log(this.phoneName,this.phoneStorage);
        console.log(this.phoneName);
    }

}

let phone1 = new MobilePhone(); // Object creation
phone1.phoneDetails('Apple','External','Internal');
phone1.phoneSpec();
*/
//Constractor
class MobilePhone{

    constructor(pName,pStorage,pMemory){// We can create constractor without arguments also
        this.phoneName = pName; // this keyword refers to entire class 
        this.phoneStorage = pStorage;// now is this method variables use to entire class
        this.phoneMemory = pMemory
    }

    phoneSpec(){

        console.log(this.phoneName,this.phoneStorage,this.phoneMemory);
        //console.log(this.phoneName,this.phoneStorage);
        //console.log(this.phoneName);
    }

}

let phone1 = new MobilePhone('Apple','External','Internal'); // Object creation // We can give values in object only
//phone1.phoneDetails('Apple','External','Internal');// No need when we use constractor
phone1.phoneSpec();

let phone2 = new MobilePhone('Samsung','External','Memorycard');
phone2.phoneSpec();
