const menuButton = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  nav.classList.toggle("show");
});

nav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    nav.classList.remove("show");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    feedback.textContent = "모든 항목을 입력해 주세요.";
    return;
  }

  if (!emailPattern.test(email)) {
    feedback.textContent = "이메일 형식을 확인해 주세요.";
    return;
  }

  feedback.textContent = "메시지가 전송되었습니다. 감사합니다!";
  contactForm.reset();
});