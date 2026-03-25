const box = document.querySelector(".color-box");
const colorPicker = document.getElementById("favcolor");

colorPicker.addEventListener("input", (e) => {
  box.style.backgroundColor = e.value;
});
