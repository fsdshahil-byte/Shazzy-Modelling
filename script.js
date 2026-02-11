document.addEventListener("DOMContentLoaded", () => {

  // ---------- Fade / Animate on Scroll ----------
  const fadeElements = document.querySelectorAll('.fade-up, .section-tag, .section-title, .cinematic-right, .circle-wrapper, .service-title');
  
  const animateOnScroll = () => {
    const windowHeight = window.innerHeight;

    fadeElements.forEach(el => {
      const rect = el.getBoundingClientRect();

      // Fade / translate effect
      if (rect.top < windowHeight - 100) {
        el.style.opacity = 1;
        el.style.transform = "translateY(0)";
        el.classList.add('animate'); // for IntersectionObserver animations
      } else {
        // Reset if needed
        el.style.opacity = 0;
        el.style.transform = "translateY(20px)";
        el.classList.remove('animate');
      }
    });

    // ---------- About Image Zoom ----------
    const aboutImage = document.querySelector('.about-image');
    if (aboutImage) {
      const rect = aboutImage.getBoundingClientRect();
      if (rect.top < windowHeight && rect.bottom > 0) {
        const visible = 1 - rect.top / windowHeight;
        const zoomFactor = 1.5; // adjust for faster/slower zoom
        const scale = 1 + visible * zoomFactor;
        aboutImage.style.transform = `scale(${scale})`;
        aboutImage.style.transition = "transform 0.1s ease-out";
      }
    }
  };

  // Run on scroll and on page load
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll();

  // ---------- IntersectionObserver for extra animations ----------
  const observerElements = document.querySelectorAll(".section-tag, .section-title, .cinematic-right");
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
      } else {
        entry.target.classList.remove("animate"); // replay if needed
      }
    });
  }, { threshold: 2 });

  observerElements.forEach(el => observer.observe(el));

});

// ---------- Scroll To Top ----------
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Scroll reveal */
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
},{ threshold: 0.15 });

reveals.forEach(el => observer.observe(el));

/* Lightbox */
function openLightbox(el) {
  document.getElementById("lightbox-img").src =
    el.querySelector("img").src;
  document.getElementById("lightbox").style.display = "flex";
}
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
