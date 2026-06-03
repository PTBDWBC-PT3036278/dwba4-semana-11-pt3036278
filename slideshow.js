let slideIndex = 0;
let slideshowTimer = null;

function showSlide(index) {
  const slides = document.getElementsByClassName("mySlides");
  const dots = document.getElementsByClassName("dot");

  if (!slides.length) {
    return;
  }

  if (index >= slides.length) {
    slideIndex = 0;
  } else if (index < 0) {
    slideIndex = slides.length - 1;
  } else {
    slideIndex = index;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex].style.display = "block";

  if (dots[slideIndex]) {
    dots[slideIndex].className += " active";
  }
}

function plusSlides(step) {
  showSlide(slideIndex + step);
}

function currentSlide(index) {
  showSlide(index - 1);
}

function startSlideshow() {
  showSlide(0);

  if (slideshowTimer) {
    clearInterval(slideshowTimer);
  }

  slideshowTimer = setInterval(function () {
    plusSlides(1);
  }, 4000);
}

document.addEventListener("DOMContentLoaded", startSlideshow);