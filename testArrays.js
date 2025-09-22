/*

Array - Variable, That can hold more than one value
>Multiple values can be stored in a single array variable

Array variable can store variable types like number, String, boolean, object

Variable of different type also can be stored in array
Array can store objects also

Array index starts with 0

Find length of array - Very useful while looping

*/

//Declare an array There are the two ways we canm declare array

/*
let mobileBrands = ["Apple","samsung","moto","Realme"]
let mobileBrand = new Array("Apple","Samsung","Moto","Nokia")

console.log(mobileBrands);
console.log(mobileBrand);
*/
/*
let mobileBrands = ["Apple","samsung","moto","Realme"]
let mobileSpec = ["Apple",50000,true]

console.log(mobileBrands);
console.log(mobileSpec);
console.log(mobileSpec[0]);
console.log(mobileSpec[1]);*/

/*

//Array can store objects also

let mobileBrands = ["Apple","samsung","moto","Realme"]
let mobileSpec = ["Apple",50000,true]

let mobile1 = {

    "Name" : "Samsung",
    "Price" : "20000",
}

let mobile2 = {

    "Name" : "Apple",
    "Price" : "50000",
}

let mobile = [mobile1,mobile2]

console.log(mobile);
console.log(mobile[1]);

*/

//Find length of array - Very useful while looping

let mobileBrands = ["Apple","samsung","moto","Realme"]
let mobileSpec = ["Apple",50000,true]

console.log(mobileBrands.length);
console.log(mobileSpec.length);

// for (let i=0;i<=mobileBrands.length-0;i++){ //for loop

//     console.log(mobileBrands[i]);
// };

// for (let i=0;i<=mobileSpec.length-0;i++){

//     console.log(mobileSpec[i]);
// };

for (i in mobileBrands){  // For in loop

    console.log(mobileBrands[i]);
};

for (i of mobileSpec){  //for of loop

    console.log(i);
};