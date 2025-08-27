document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector(".nav-links");

  if (hamburger && nav) {
    // Toggle on hamburger click
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = nav.classList.toggle("show");
      hamburger.classList.toggle("active", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when clicking a link
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        if (window.innerWidth < 769) {
          nav.classList.remove("show");
          hamburger.classList.remove("active");
          hamburger.setAttribute("aria-expanded", "false");
        }
      })
    );

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (
        nav.classList.contains("show") &&
        !nav.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        nav.classList.remove("show");
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  }

  console.log("Privailers Data Consult site loaded successfully.");
});
