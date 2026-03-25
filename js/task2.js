const dropdown = document.getElementById("countries");
const flagImage = document.querySelector(".flag-image");

dropdown.addEventListener("change", function () {
  if (dropdown.value == "jordan") {
    flagImage.src = "./src/Flag_of_Jordan.svg.png";
  } else if (dropdown.value == "palestine") {
    flagImage.src = "./src/Flag_of_Palestine.svg";
  } else if (dropdown.value == "iran") {
    flagImage.src = "./src/Flag_of_Iran_(official).svg.webp";
  }
});
