/*

control statements - controls the flow of execution

conditional statements

If
Else If
Else

Switch

*/

/*****************conditional statements****************** */

/*
let batteryPower = 71;

if (batteryPower == 100){

   console.log("Laptop is turned ON At 100%");

}
else if (batteryPower == 75){

    console.log("Laptop is turned ON At 75%");
}
else if (batteryPower == 50){

    console.log("Laptop is turned ON At 50%");
}
else if (batteryPower == 25){

    console.log("Laptop is turned ON At 25%");

}
else {

    console.log("Laptop is turned OFF");
}
*/

//Switch
let keyToPress = 1;

switch(keyToPress){
    case 1:
        console.log("Key 1 is pressed");
        break;
    case 2:
        console.log("Key 2 is pressed");
        break;
    case 3:
        console.log("Key 3 is pressed");
        break;
    default:
        console.log("Press enter valid key");

}