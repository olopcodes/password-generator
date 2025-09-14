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
let password = [];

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
  // get length of keys in formdataobject
  const keysInFormDataObj = Object.keys(formDataObject).length;
  if (keysInFormDataObj === 1) {
    console.log("error state");
  } else {
    // destructure values from object
    // aside from length, "on" value means checkbox clicked
    const { length, uppercase, lowercase, numbers, special } = formDataObject;
    console.log(length, uppercase, lowercase, numbers, special);
    console.log(formDataObject);

    let filteredArr = getFilteredArray(
      [uppercase, lowercase],
      numbers,
      special,
      characters
    );
    console.log(filteredArr);
  }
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

// for include upper, lower, and symbols
function getEverythingButNumbers(arr) {
  return arr.filter((item) => typeof item !== "number");
}

// for include numbers ONLY
function getNumbersOnly(arr) {
  return arr.filter((item) => !isNaN(item));
}

// for include uppercase and lowercase letters ONLY
function getLettersOnly(arr) {
  // using regular expression to filter out numbers and symbols
  return arr.filter((item) => /[a-zA-Z]/.test(item));
}

// for include lowercase ONLY
function getLowercaseOnly(arr) {
  return arr.filter((item) => /[a-z]/.test(item));
}

// for include uppercase only
function getUppercaseOnly(arr) {
  return arr.filter((item) => /[A-Z]/.test(item));
}

// for include numbers and symbols ONLY
function getNumbersAndSymbols(arr) {
  return arr.filter((item) => !/[a-zA-Z]/.test(item));
}

function getLowerCaseAndAll(arr) {
  const lowerCase = getLowercaseOnly(arr);
  const numsAndSymbols = getNumbersAndSymbols(arr);
  return lowerCase.concat(numsAndSymbols);
}

function getUpperCaseAndAll(arr) {
  const lowerCase = getLowercaseOnly(arr);
  const numsAndSymbols = getNumbersAndSymbols(arr);
  return lowerCase.concat(numsAndSymbols);
}

function getCaseAndAll(type, arr) {
  const caseArr =
    type === "lower" ? getLowercaseOnly(arr) : getUppercaseOnly(arr);
  const mixedArr = getNumbersAndSymbols(arr);
  return caseArr.concat(mixedArr);
}

function getCaseAndSpecial(type, arr) {
  const special = getSpecialCharacters(arr);
}

function getSpecialCharacters(arr) {
  return arr.filter((item) =>
    /[`~!@#$%^&*()_|+\-=?;:'",.<>\{\}\[\]\\\/]/.test(item)
  );
}

function getCaseArray(caseType, arr) {
  const caseArr =
    caseType === "lower" ? getLowercaseOnly(arr) : getUppercaseOnly(arr);
  return caseArr;
}

function getFilteredArray(arr, hasNumbers, hasSpecial, arrDefault) {
  // all checked
  if (arr[0] && arr[1] && hasNumbers && hasSpecial) {
    return arrDefault;
  }
  // cases and numbers checked
  else if (arr[0] && arr[1] && hasNumbers && !hasSpecial) {
    const allLettersArr = getLettersOnly(arrDefault);
    const numbersArr = getNumbersOnly(arrDefault);
    return allLettersArr.concat(numbersArr);
  }
  // cases on special characters checked
  else if (arr[0] && arr[1] && !hasNumbers && hasSpecial) {
    const lettersArr = getLettersOnly(characters);
    const specialArr = getSpecialCharacters(characters);
    return lettersArr.concat(specialArr);
  }
  // only letters checked
  else if (arr[0] && arr[1] && !hasNumbers && !hasSpecial) {
    return getLettersOnly(arrDefault);
  }
  // only uppercase checked
  else if (arr[0] && !arr[1] && !hasNumbers && !hasSpecial) {
    return getCaseArray("upper", characters);
  }

  // only lowercase checked
  else if (!arr[0] && arr[1] && !hasNumbers && !hasSpecial) {
    return getCaseArray("lower", characters);
  }
  // uppercase and numbers checked
  else if (arr[0] && !arr[1] && hasNumbers && !hasSpecial) {
    return getCaseArray("upper", characters).concat(getNumbersOnly(characters));
  }

  // uppercase and special checked
  else if (arr[0] && !arr[1] && !hasNumbers && hasSpecial) {
    return getCaseArray("upper", characters).concat(
      getSpecialCharacters(characters)
    );
  }
  // lowercase and numbers checked
  else if (!arr[0] && arr[1] && hasNumbers && !hasSpecial) {
    return getCaseArray("lower", characters).concat(getNumbersOnly(characters));
  }

  // lowercase and special checked
  else if (!arr[0] && arr[1] && !hasNumbers && hasSpecial) {
    return getCaseArray("lower", characters).concat(
      getSpecialCharacters(characters)
    );
  }

  // only numbers
  else if (!arr[0] && !arr[1] && hasNumbers && !hasSpecial) {
    return getNumbersOnly(characters);
  }
  // only special characters
  else if (!arr[0] && !arr[1] && !hasNumbers && hasSpecial) {
    return getSpecialCharacters(characters);
  }
}
setTheme();
