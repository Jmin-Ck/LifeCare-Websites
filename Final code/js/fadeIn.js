function reveal(box, observer) {
  box.forEach((entry) => {
    if (entry.isIntersecting) {
      const element = entry.target;
      if (
        element.classList.contains("info-active") ||
        element.classList.contains("company-main")
      ) {
        element.classList.add("fadeIn");
      } else {
        element.classList.add("fadeInHalf");
      }
      observer.unobserve(element);
    }
  });
}

const observer = new IntersectionObserver(reveal, {
  root: null,
  rootMargin: "0px",
  threshold: 0.4,
});

const reveals = document.querySelectorAll(".company-info");
reveals.forEach((element) => {
  observer.observe(element);
});
