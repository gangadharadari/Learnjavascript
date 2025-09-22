/*

Array Methods - Array index starts with 0

>> pop() - To remove the last element from an array
>> push() - To add the last element in array
>> shift() - To remove first element from an array
>> unshift() - To add first element to an array
>> delete - To delete an element from an array
>> toString() - To convert an array to string / join()
>> concatenate() - To join two or moore arrays
>> slice()
>> sort()

*/

// Declare an array

let mobileBrands = ["Apple","Samsung","Moto","Nokia"]
let mobileSpec = ["Apple",50000,true]

// console.log(mobileBrands.pop()); //Nokia
// console.log(mobileBrands);

// console.log(mobileBrands.push("Real me"));
// console.log(mobileBrands);

// console.log(mobileBrands.shift());
// console.log(mobileBrands);

// console.log(mobileBrands.unshift("MI"));
// console.log(mobileBrands);

// delete mobileBrands[1];
// console.log(mobileBrands);

console.log(mobileBrands.toString());//Apple,moto,nokia
console.log(mobileBrands.join("/"));

// let mobileSpec1 = [10000,50000,383673]

// console.log(mobileBrands.concat(mobileSpec));

// console.log(mobileBrands.slice(2)); // divide and print new array

// console.log(mobileBrands.sort()); //sort

// console.log(mobileSpec1.sort()); 