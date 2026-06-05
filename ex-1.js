//Exercise 1
let lightBulbStatus = "On";

// Start coding here.
function LightBulb(status){
    if (status === "On") {
        return "Light bulb is On."
    } else if (status === "Off") {
        return "Light bulb is Off"
    }
}

let output = LightBulb(lightBulbStatus);
console.log(output)