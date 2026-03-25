const hello = document.querySelector(".hello");

hello.addEventListener("mouseenter", function () {
  hello.classList.add("hover");
});

hello.addEventListener("mouseleave", function () {
  hello.classList.remove("hover");
});
