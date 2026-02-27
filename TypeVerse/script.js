document.addEventListener("DOMContentLoaded", () => {
  const typingElement = document.querySelector(".typing");

  if (typingElement) {
    let pageType = document.title.toLowerCase();

    let typingStrings = [];

    if (pageType.includes("login")) {
      typingStrings = ["Get started now.", "Improve your accuracy.", "Type like a pro!"];
    } else if (pageType.includes("register")) {
      typingStrings = ["Create your account", "Start your journey", "Type like a pro!"];
    } else if (pageType.includes("forgot")) {
      typingStrings = ["Reset it here.", "We've got you covered!", "Type smarter, worry less."];
    }

    new Typed(".typing", {
      strings: typingStrings,
      typeSpeed: 90,
      backSpeed: 50,
      loop: true,
    });
  }
});
