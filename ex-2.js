//Exercise 2
let lightBulbStatus = "Broken";

// Start coding here.
function LightBulb(status){
    if (status === "On") {
        return "Light bulb is On."
    } else if (status === "Off") {
        return "Light bulb is Off"
    } else if (status === "Broken") {
        return "Light bulb is Broken"
    } else {
        return "Please choose the correct input (On/Off/Broken)"
    }
}

let output = LightBulb(lightBulbStatus);
console.log(output);
