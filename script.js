/* MOBILE MENU */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

/* THEME TOGGLE + LOGO */
const themeToggle = document.getElementById("themeToggle");
const logo = document.getElementById("siteLogo");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("light-theme")) {
    themeToggle.textContent = "☀️";
    logo.src = "assets/lightlogo.png";
  } else {
    themeToggle.textContent = "🌙";
    logo.src = "assets/logo.png";
  }
});

/* SCROLL BUTTONS */
document.getElementById("exploreBtn")?.addEventListener("click", () => {
  document.getElementById("what-we-do")?.scrollIntoView({ behavior: "smooth" });
});


document.getElementById("contactBtn")?.addEventListener("click", () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
});
/* WHAT WE DO – subtle hover emphasis */
document.querySelectorAll('.whatwedo-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.borderLeftWidth = '6px';
  });
  card.addEventListener('mouseleave', () => {
    card.style.borderLeftWidth = '3px';
  });
});
/* List tile micro interaction */
document.querySelectorAll('.whatwedo-card li').forEach(item => {
  item.addEventListener('mousedown', () => {
    item.style.transform = 'scale(0.98)';
  });
  item.addEventListener('mouseup', () => {
    item.style.transform = '';
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});
document.querySelectorAll('.contact-card .btn').forEach(btn => {
  btn.addEventListener('mousedown', () => {
    btn.style.transform = 'scale(0.97)';
  });
  btn.addEventListener('mouseup', () => {
    btn.style.transform = '';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});
