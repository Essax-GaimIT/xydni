const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const announcement = document.querySelector(".announcement");
const closeAnnouncement = document.querySelector(".announce-close");
const newsletterForm = document.querySelector(".newsletter-form");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !expanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

closeAnnouncement?.addEventListener("click", () => announcement?.remove());

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = newsletterForm.querySelector("input[type='email']");
  const message = newsletterForm.querySelector(".form-message");
  if (!email?.checkValidity()) {
    email?.reportValidity();
    return;
  }
  message.textContent = "Thanks for your interest! Newsletter sign-up will be available soon.";
  message.classList.add("is-success");
  newsletterForm.reset();
});
