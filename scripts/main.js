// // Store a reference to the <h1> in a variable
// const myHeading = document.querySelector("h1");
// // Update the text content of the <h1>
// myHeading.textContent = "Hello world!";


// Make the list items interactive
const listItems = document.querySelectorAll("li");
function toggleDone(e) {
  if (!e.target.className) {
    e.target.className = "done";
  } else {
    e.target.className = "";
  }
}
listItems.forEach((item) => {
  item.addEventListener("click", toggleDone);
});



// Alternate between two images when the user clicks on them
const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/obolus-logogrisnbg.png") {
    myImage.setAttribute("src", "images/obolus-logonbg.png");
  } else {
    myImage.setAttribute("src", "images/obolus-logogrisnbg.png");
  }
});


// Add the button and change
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

// Get the user's name and store it in localStorage, then showing a message
function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Glad to see you, ${myName}!`;
  }
}


    // Check if the user's name is already stored in localStorage, if not, ask for it
if (!localStorage.getItem("name")) {
    setUserName();
} else {
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `Glad to see you, ${storedName}!`;
}

// When the user clicks the button, ask for their name again
myButton.addEventListener("click", () => {
  setUserName();
});






