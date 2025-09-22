/*

Function - Reuseable block of code, Can be used many times by calling / Invoking it

When we call the function inside code will be executed

Some Examples:

>Function with no parameter, No return value
>Function with no parameter, return value
>Function with parameter, No return value
>Function with parameter, return value

*/

/***************Function with no parameter, No return value**************** */

// function helloQa(){

//     console.log("Hello JS QA");

// }

// helloQa();

//Function with no parameter, return value

// function helloQa(){

//     return("Hello JS Se QA ");

// }

// let output = helloQa();
// console.log(output);

//Function with parameter, No return value

// function multiply(x,y){

//     console.log(x**y);

// }

// multiply(10,10);


//Function with parameter, return value


function multiply(x,y){

    return(x*y);

}

let output = multiply(3,8);
console.log(output);