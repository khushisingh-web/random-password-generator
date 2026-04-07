const passwordBox = document.querySelector("#inputbox");
const length = 15;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "!@#$%^&*()*+-{}><?=";

const allChars = upperCase + lowerCase + number + symbol;

function createPassword() {
  let inputbox = "";
  inputbox += upperCase[Math.floor(Math.random() * upperCase.length)];
  inputbox += lowerCase[Math.floor(Math.random() * lowerCase.length)];
  inputbox += number[Math.floor(Math.random() * number.length)];
  inputbox += symbol[Math.floor(Math.random() * symbol.length)];

  while (length > inputbox.length) {
    inputbox += allChars[Math.floor(Math.random() * allChars.length)];
  }
  passwordBox.value = inputbox;
}
