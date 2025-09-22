/*

Controlstatements - control the flow of execution reduce the code of lines

looping statement

(Initialize, condition, increment/Decrement)

While
Do While
For 
For In
For Of

*/
/**********looping statements*********** */
//While

let a = 0;

// while(a<=5){

//     console.log(a);
//     a++;

// }

// do{

//     console.log(a);
//     a++;
// }while(a<=5);

//For is very effective loop

// for(i=0;i<=5;i++){

//     console.log(i);
// }

// for(i=5;i>0;i--){

//     console.log(i);
// }


// For In and For Of loops are used to arrays and objects

// let laptopBrand = ["Dell","Lenovo","Hp","ASUS"];

// for(let a in laptopBrand){

//     console.log(a);

// }

// let laptopBrand = ["Dell","Lenovo","Hp","ASUS"];

// for(let a in laptopBrand){

//     console.log(laptopBrand[a]);
    
// }

let laptopBrand = ["Dell","Lenovo","Hp","ASUS"];

for(let a of laptopBrand){

    console.log(a);
    
}