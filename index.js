//Tempature conversion function
function convertTemperature() {
  // Get the input value and selected conversion type
  const textbox = document.getElementById("textbox").value;
  const tofahrenheit = document.getElementById("toFahrenheit").checked;
  const tocelcius = document.getElementById("toCelsius").checked;
  let temp;
  if (tofahrenheit.checked) {
    temp = (textbox * 9/5) + 32;
  } else if (tocelcius.checked) {
    temp = (textbox - 32) * 5/9;
    else {
      temp = "Please select a conversion type.";
    }
  }
  document.getElementById("result").innerText = temp;
}

// Create the HTML structure