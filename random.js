// Get all elements from HTML
const nameInput = document.getElementById("nameInput");
const numberInput = document.getElementById("numberInput");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const cardsContainer = document.getElementById("cardsContainer");

// Function to generate a random color
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// When "Generate Cards" button is clicked
generateBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const number = parseInt(numberInput.value);

  // Validation: check if user entered name and number
  if (name === "" || isNaN(number) || number <= 0) {
    alert("Please enter a valid name and number!");
    return;
  }

  // Create the number of cards entered by user
  for (let i = 0; i < number; i++) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.textContent = `Hello ${name}!`;
    card.style.backgroundColor = getRandomColor();
    cardsContainer.appendChild(card);
  }

  // Clear input fields after generating cards
  nameInput.value = "";
  numberInput.value = "";
});

// When "Clear Cards" button is clicked
clearBtn.addEventListener("click", () => {
  cardsContainer.innerHTML = "";
});
