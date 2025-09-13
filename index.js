// <i class="fa-solid fa-sun"></i>
// <i class="fa-regular fa-moon"></i>
// characters to be used for passwords
const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];

// const rangeInput = document.querySelector('input[type="range"]');

// rangeInput.addEventListener("input", (event) => {
//   const value = event.target.value;
//   const min = event.target.min || 0;
//   const max = event.target.max || 20;
//   const percentage = ((value - min) / (max - min)) * 100;
//   event.target.style.setProperty("--progress", `${percentage}%`);
// });

// // Initialize the progress on page load
// rangeInput.dispatchEvent(new Event("input"));

const btnTheme = document.getElementById("btn-theme");
const body = document.querySelector("body");
const submitButton = document.getElementById("submit-btn");
const form = document.getElementById("password-form");
const lengthText = document.getElementById("password-length-value");
const lengthRangeInput = document.getElementById("password-length-range");
// events =====================================
btnTheme.addEventListener("click", (e) => {
  if (body.dataset.theme === "light") {
    body.dataset.theme = "dark";
    saveTheme("dark");
  } else if (body.dataset.theme === "dark") {
    body.dataset.theme = "light";
    saveTheme("light");
  }
});

lengthRangeInput.addEventListener("change", (e) => {
  updateCharacterLength(lengthRangeInput.value);
});

// add submit to the form, not the button
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // pass form data through constructor
  const formData = new FormData(form);
  // store entries with values in an array
  const formDataArr = [...formData.entries()];
  // create an object from array values
  const formDataObject = Object.fromEntries(formDataArr);
  console.log(formDataObject);
});
// functions ===================================
function saveTheme(theme) {
  localStorage.setItem("theme", theme);
}

function setTheme() {
  const theme = localStorage.getItem("theme");
  if (theme) {
    body.dataset.theme = theme;
  }
}

function updateCharacterLength(length) {
  lengthText.textContent = length;
}
setTheme();
