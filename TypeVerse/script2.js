
  // Typed.js Initialization
  var typed = new Typed(".typing", {
    strings: ["To TypeVerse.", "Learn Fast.", "Type Smarter!"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
  });

  // Video elements
  const video1 = document.getElementById("background-video");
  const video2 = document.getElementById("video2");
  const video3 = document.getElementById("video3");

  // Scroll logic
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Remove all active classes first
    video1.classList.remove("active");
    video2.classList.remove("active");
    video3.classList.remove("active");

    // Add based on scroll
    if (scrollY < 400) {
      video1.classList.add("active");
    } else if (scrollY >= 400 && scrollY < 2000) {
      video2.classList.add("active");
    } else {
      video3.classList.add("active");
    }
  });
