const textEreaElem = document.getElementById("textarea");
const totalCounterElem = document.getElementById("total-counter");
const remainingCounterElem = document.getElementById("remaining-counter");

const maxLength = 50;
remainingCounterElem.innerText = maxLength;
totalCounterElem.innerText = 0;

textEreaElem.onkeyup = () => {
  let result = textEreaElem.value.length;
  totalCounterElem.innerText = totalChar(result);
  remainingCounterElem.innerText = charsLeft(result);
};

totalChar = (result) => result;

charsLeft = (result) => maxLength - result;
