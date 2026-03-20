var scrollToTopButton = document.getElementById("to-top-arrow");
window.addEventListener("scroll", toggleScrollToTopButton);

function toggleScrollToTopButton() {
  if (window.pageYOffset > 100) {
    scrollToTopButton.style.display = "block";
  } else {
    scrollToTopButton.style.display = "none";
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}