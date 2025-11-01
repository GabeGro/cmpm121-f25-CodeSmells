// CMPM 121 Smelly Code Activity

// This variable keeps track of the counter
let counter = 0;

// These constants are for button IDs and heading text
const inc = "increment", count = "counter", head = "CMPM 121 Project";

function setup() {
  // Create the HTML for the counter
  document.body.innerHTML = `
    <h1>${head}</h1>
    <p>Counter: <span id="${count}">0</span></p>
    <button id="${inc}">Click Me!</button>
    <button id="dec">Decrement</button>
    <button id="reset">Reset</button>
  `;

  const { incButton, decButton, resButton, countButton } = getButton();

  // Check if any element is missing, then exit the function
  if (!incButton || !decButton || !resButton || !countButton) return;

  // Add click event to the increment button
  addListeners(incButton, countButton, decButton, resButton);
}

function addListeners(
  incButton: HTMLElement,
  countButton: HTMLElement,
  decButton: HTMLElement,
  resButton: HTMLElement,
) {
  incButton.addEventListener("click", () => {
    // Increase the counter by 1
    counter++;
    updateHTML(countButton);
  });

  // Add click event to the decrement button
  decButton.addEventListener("click", () => {
    // Decrease the counter by 1
    counter--;
    updateHTML(countButton);
  });

  // Add click event to the reset button
  resButton.addEventListener("click", () => {
    // Reset the counter to 0
    counter = 0;
    updateHTML(countButton);
  });
}

function updateHTML(countButton: HTMLElement) {
  // Update the counter display
  countButton.innerHTML = `${counter}`;
  // Update the document title
  document.title = "Clicked " + counter;
  // Change the background color based on even/odd count
  document.body.style.backgroundColor = counter % 2 ? "pink" : "lightblue";
}

function getButton() {
  // Get the increment button element from the document
  const incButton = document.getElementById(inc);
  // Get the decrement button element from the document
  const decButton = document.getElementById("dec");
  // Get the reset button element from the document
  const resButton = document.getElementById("reset");
  // Get the counter span element from the document
  const countButton = document.getElementById(count);
  return { incButton, decButton, resButton, countButton };
}

function start() {
  // Call setup to initialize the UI
  setup();
}
// Start the counter app
start();
