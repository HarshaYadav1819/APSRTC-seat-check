let seatInput = document.getElementById("seatInput");
let ageInput = document.getElementById("ageInput");
let adharInput = document.getElementById("adharInput");
let outputDiv = document.getElementById("output");

let seatAvailable = "";
let ageValue = 0;
let adharAvailable = "";

document.getElementById("seatBtn").addEventListener("click", function () {
    seatAvailable = seatInput.value.toLowerCase();

    if (seatAvailable === "yes") {
        document.getElementById("ageSection").style.display = "block";
    } else {
        outputDiv.innerHTML = "Seat is not available";
    }
});
document.getElementById("ageBtn").addEventListener("click", function () {
    ageValue = parseInt(ageInput.value);

    if (ageValue > 40) {
        document.getElementById("adharSection").style.display = "block";
    } else {
        outputDiv.innerHTML = "Seat is Available,but your age is below 40";
    }
});
document.getElementById("adharBtn").addEventListener("click", function () {
    adharAvailable = adharInput.value.toLowerCase();

    if (adharAvailable === "yes" || adharAvailable === "no") {
        document.getElementById("submitSection").style.display = "block";
    }
});


document.getElementById("submitBtn").addEventListener("click", function () {
    let output = "";

    if (seatAvailable === "yes") {
        output += "Seat is available";

        if (ageValue > 40) {
            output += ",Age is above 40";

            if (adharAvailable === "yes") {
                output += ",Have Aadhaar.";
            } else {
                output += "Don't have Aadhaar";
            }
        } else {
            output += ",Age is below 40";
        }
    } else {
        output += "Seat is not available";
    }

    outputDiv.innerHTML = output;
});
