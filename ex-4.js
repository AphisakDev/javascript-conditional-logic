//Exercise 4
// Switch Statement
let lightBulbStatus = "On";

//Start coding here
function LightBulb(status){
    switch (status) {
    case "On":
        return "Light bulb is On"
        break
    case "Off":
        return "Light bulb is Off"
        break
    case "Broken":
        return "Light bulb is Broken"
        break
    default:
        return "Please choose the correct input (On/Off/Broken)"
}
}

