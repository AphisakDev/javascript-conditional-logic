//Exercise 3
// Ternary Operator
let lightBulbStatus = "Off";

//Start coding here
function LightBulb(status){
    return (status === "On")
    ? "Light bulb is On."
    : (status === "Off")
    ? "Light bulb is Off"
    : (status === "Broken")
    ? "Light bulb is broken"
    : "Please choose the correct input (On/Off/Broken)"
}

let output = LightBulb(lightBulbStatus);
console.log(output);