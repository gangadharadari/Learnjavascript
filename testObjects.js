/*
Object is an entity which has own properties and methods

For Example, Bike is an Object

Properties                          Methods
                               
bike.name = "Enfiled"             bike.start()
bike.colour = "Black"             bike.drive()
bike.weight = "150kg"             bike.stop()
bike.mailage = "35kmpl"

Once the Object is created, We can access the values in object
For Example, read / add / update / delete

Object should be ends with semicolon;

*/

// Object Creation
/*
let mybike = {

    "Name" : "Honda",
    "Colour" : "Black",
    "Mailage" : "38kmpl"
};

console.log(mybike.Name); // Honda / This is one type of get output
console.log(mybike["Colour"]); // This is one type of get output

mybike["Weight"] = "160kg"; //add
mybike["Colour"] = "Grey"; //update

// console.log(mybike["Weight"]);
// console.log(mybike["Colour"]);

delete mybike["Colour"];
console.log(mybike["Colour"]);

*/

let mybike = {

    "Name" : "Honda",
    "Colour" : "Black",
    "Mailage" : "38kmpl",
    "availablePetrol" : 8 ,

    totalMailage: function(){

        return this.availablePetrol * 38;

    }
};

console.log(mybike.totalMailage()); //190