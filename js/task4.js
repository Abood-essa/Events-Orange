const textBox = document.getElementById("textBox");

const fontFamily = document.getElementById("fontFamily");
const fontSize = document.getElementById("fontSize");

const boldBtn = document.getElementById("boldBtn");
const underlineBtn = document.getElementById("underlineBtn");

fontFamily.addEventListener("change", function () {
  textBox.style.fontFamily = fontFamily.value;
});

fontSize.addEventListener("change", function () {
  textBox.style.fontSize = fontSize.value;
});

boldBtn.addEventListener("click", function () {
  if (textBox.style.fontWeight === "bold") {
    textBox.style.fontWeight = "normal";
  } else {
    textBox.style.fontWeight = "bold";
  }
});

underlineBtn.addEventListener("click", function () {
  if (textBox.style.textDecoration === "underline") {
    textBox.style.textDecoration = "none";
  } else {
    textBox.style.textDecoration = "underline";
  }
});
