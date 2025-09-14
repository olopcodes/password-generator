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
let passwordArr = [];
const passwordInput = document.getElementById("input");
const passwordEvalBoxes = document.querySelectorAll(".password-eval-box");
const passwordEvalTitle = document.getElementById("password-eval-title");
const copyButton = document.getElementById("copy-password-btn");
const modal = document.querySelector(".modal");
const modalCopyText = document.querySelector(".modal-copy");
const passwordErrorEl = document.getElementById("password-error");
const passwordErrorMsg = document.querySelector(".password-error-message");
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
  if (
    keysInFormDataObj === 1 ||
    (formDataObject.length <= 11 && keysInFormDataObj === 5)
  ) {
    handleErrorState(keysInFormDataObj === 1);
  } else {
    passwordErrorEl.classList.add("hide");
    // destructure values from object
    // aside from length, "on" value means checkbox clicked
    const { length, uppercase, lowercase, numbers, special } = formDataObject;

    let filteredArr = getFilteredArray(
      [uppercase, lowercase],
      numbers,
      special,
      characters
    );

    generatePassword(length, filteredArr);
    console.log(passwordArr);
    renderPassword(passwordArr, passwordInput);
    renderPasswordEval(keysInFormDataObj, length);
  }
});

copyButton.addEventListener("click", (e) => {
  if (passwordInput.value) copyPassword();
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
function getNumbersAndSpecials(arr) {
  return arr.filter((item) => !/[a-zA-Z]/.test(item));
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

  // uppercase, numbers, and specials checked
  else if (arr[0] && !arr[1] && hasNumbers && hasSpecial) {
    return getCaseArray("upper", arrDefault).concat(
      getNumbersAndSpecials(arrDefault)
    );
  }

  // lowercase, numbers, and specials checked
  else if (!arr[0] && arr[1] && hasNumbers && hasSpecial) {
    return getCaseArray("lower", arrDefault).concat(
      getNumbersAndSpecials(arrDefault)
    );
  }

  // numbers and special checked
  else if (!arr[0] && !arr[1] && hasNumbers && hasSpecial) {
    return getNumbersAndSpecials(arrDefault);
  }
}

function generatePassword(passwordLength, arr) {
  passwordArr = [];
  for (let i = 0; i < passwordLength; i++) {
    const index = Math.floor(Math.random() * arr.length);
    passwordArr[i] = arr[index];
  }
}

function checkPasswordStrength(keysInObj, length) {
  if (keysInObj === 2 || (keysInObj === 3 && length < 12)) {
    return "weak";
  } else if (keysInObj <= 5 && length < 16) {
    return "medium";
  } else {
    return "strong";
  }
}

function renderPassword(arr, el) {
  el.value = arr.join("");
}

function renderPasswordEval(keys, length) {
  // clear boxes before
  passwordEvalBoxes.forEach((box) => box.classList.remove("fill"));

  const strength = checkPasswordStrength(keys, length);

  if (strength === "weak") {
    passwordEvalBoxes[0].classList.add("fill");
  } else if (strength === "medium") {
    passwordEvalBoxes[0].classList.add("fill");
    passwordEvalBoxes[1].classList.add("fill");
  } else {
    passwordEvalBoxes.forEach((box) => box.classList.add("fill"));
  }
  console.log(strength);
  passwordEvalTitle.textContent = strength;
}

function copyPassword() {
  // Copy the text inside the text field
  navigator.clipboard.writeText(passwordInput.value);
  modal.classList.add("modal--show");
  setTimeout(() => modal.classList.remove("modal--show"), 750);
  modalCopyText.textContent = passwordInput.value;
}

function handleErrorState(err) {
  passwordErrorEl.classList.remove("hide");
  if (err) {
    passwordErrorMsg.textContent = "You have to check at least one box";
  } else {
    passwordErrorMsg.textContent = "Length of password must be at least 12";
  }
}

setTheme();
