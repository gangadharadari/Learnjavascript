/*

Encapsulation-
Bringing together data and the methods

When we have the data and related methods in a single unit (Class),
we can control how is it accessed outside the unit.
This process is called Encapsulation.

-- Restrict direct access to data, methods

For Example, let's take laptop

Brand          Start()
Color          Shutdown()
Memory         extendMemory()

*/

class laptop{
    //data

    constructor(brand,color,memory){
        this.brand = brand;
        this.color  = color;
        this.memory = memory;
    }
    extendMemory(){//method
        return this.memory + 4;
    }// Both data and method is inside a single class is called encapsulation
}

let mylaptop = new laptop("dell","Black",85);
console.log(mylaptop.extendMemory());// If we want access the data we need to create a object in encapsulation
//After creating object only we can access the data.