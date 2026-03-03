console.log("Script started");

// Variable to track the number of clicks
let clicks = 0;

//Variable to store the click display h1 element
let clickDisplay = document.getElementById("click-display");

// Set the initial text for click count h1
clickDisplay.innerText = "Clicks: " + clicks;

// Called each time the image is clicked
function handleClick() {
    console.log("click");

    // Add one to click count
    clicks = clicks + 1;
    if (clicks == 10) {
        (alert)("You have reached level 2, and clicks are now worth 2!")
    }
    
    //Update display
    clickDisplay.innerText = "Clicks: " + clicks;
}
