console.log("Script started");

// Variable to track the number of clicks
let clicks = 0;

// Value of each click
let clickValue = 1

//Variable to store the click display element
let clickDisplay = document.getElementById("click-display");
// Variable to store the leve display
let levelDisplay = document.getElementById("level-display");

// Set the initial of click display
clickDisplay.innerText = "Clicks: " + clicks;

// Called each time the image is clicked
function handleClick() {
    console.log("click");

    // Count the click
    clicks = clicks + clickValue;
    
    //Update display with new value
    clickDisplay.innerText = "Clicks: " + clicks;

    if (clicks == 10) {
        alert("Congrats! You've reached level 2, and clicks are now worth 2!");
        levelDisplay.innerText = "Level 2";
        clickValue = 2;
    }

}
