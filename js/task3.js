const imageToggle = document.querySelector(".image-toggle");
const toggleButton = document.querySelector(".toggle-button");

toggleButton.addEventListener("click", function () {
  if (imageToggle.classList.contains("hidden")) {
    toggleButton.innerHTML = "Click to hide the image";
  } else {
    toggleButton.innerHTML = "Click to show the image";
  }
  imageToggle.classList.toggle("hidden");
});
