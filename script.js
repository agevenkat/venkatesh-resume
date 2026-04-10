const resume = document.getElementById("main-content");
const profilePhoto = document.getElementById("profilePhoto");
const photoFallback = document.getElementById("photoFallback");
const printBtn = document.getElementById("printBtn");
const animatedElements = document.querySelectorAll(
  ".metric-band article, .card, .timeline-item, .accordion-item, .section-title"
);

const possiblePhotos = [
  "photo.jpg",
  "photo.jpeg",
  "photo.png",
  "profile.jpg",
  "profile.jpeg",
  "profile.png",
  "venkatesh.jpg",
  "venkatesh.jpeg",
  "venkatesh.png",
];

function tryLoadPhoto(index = 0) {
  if (index >= possiblePhotos.length) {
    return;
  }

  const candidate = possiblePhotos[index];
  const testImage = new Image();

  testImage.onload = () => {
    profilePhoto.src = candidate;
    profilePhoto.style.display = "block";
    photoFallback.style.display = "none";
  };

  testImage.onerror = () => {
    tryLoadPhoto(index + 1);
  };

  testImage.src = candidate;
}

function setupScrollAnimations() {
  animatedElements.forEach((element, index) => {
    element.setAttribute("data-animate", "");
    element.style.setProperty("--delay", `${(index % 4) * 60}ms`);
  });

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    animatedElements.forEach((element) => {
      element.classList.add("in-view");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  animatedElements.forEach((element) => observer.observe(element));
}

window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("is-ready");
  tryLoadPhoto();
  setupScrollAnimations();
  if (resume) {
    requestAnimationFrame(() => {
      resume.classList.add("revealed");
    });
  }
});

if (printBtn) {
  printBtn.addEventListener("click", () => {
    window.print();
  });
}
