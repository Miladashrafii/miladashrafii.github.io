const header = document.querySelector("[data-header]");
const darkSections = [...document.querySelectorAll("[data-header='dark']")];

if (header && darkSections.length) {
  const syncHeader = () => {
    const line = 72;
    const onDark = darkSections.some((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top < line && rect.bottom > line;
    });
    header.classList.toggle("is-dark", onDark);
  };
  syncHeader();
  document.addEventListener("scroll", syncHeader, { passive: true });
}

const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector("#nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

const clock = document.querySelector("#tehran-time");
if (clock) {
  const format = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tehran",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit"
  });
  const tick = () => {
    clock.textContent = format.format(new Date());
    clock.setAttribute("datetime", new Date().toISOString());
  };
  tick();
  setInterval(tick, 1000);
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const form = document.querySelector("#contact-form");
const status = document.querySelector(".form-status");
if (form && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) {
      status.textContent = "Add your name, email, and a message.";
      return;
    }
    const subject = encodeURIComponent("Hello from " + name);
    const body = encodeURIComponent(message + "\n\n— " + name + "\n" + email);
    window.location.href = "mailto:miladgmil@gmail.com?subject=" + subject + "&body=" + body;
    status.textContent = "Your email app should open with this message.";
  });
}
