/*

Control Statements - Control the flow of the execution

Jumping statements

Break - If you want to exit from the loop we can use break statement.
Continue - skip loop, continue from the next loop

*/

//Break Condition

// for(let i=0;i<=5;i++){

//     if( i==4 ){

//         break;
//     }

//     console.log(i);

// }

//Continue Condition

for(let i=0;i<=5;i++){

    if( i==4 ){

        continue;
    }

    console.log(i);

}


for(let i=0;i<=5;i++){

    if( i==4 || i==3 ){

        continue;
    }

    console.log(i);

}