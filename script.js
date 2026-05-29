function showSection(event, sectionId) {
  if (event) {
    event.preventDefault();
  }

  const sections = document.querySelectorAll(".page-section");

  for (let i = 0; i < sections.length; i++) {
    sections[i].classList.remove("active-section");
  }

  const selectedSection = document.getElementById(sectionId);

  if (selectedSection) {
    selectedSection.classList.add("active-section");
  }

  const navLinks = document.querySelectorAll(".nav a");

  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.remove("active-nav");

    if (navLinks[i].getAttribute("href") === "#" + sectionId) {
      navLinks[i].classList.add("active-nav");
    }
  }

  if (window.location.hash !== "#" + sectionId) {
    history.pushState(null, "", "#" + sectionId);
  }

  window.scrollTo({
    top: 0,
    behavior: "auto"
  });
}

function getSectionFromHash() {
  const hash = window.location.hash.replace("#", "");

  if (hash === "home" || hash === "steam" || hash === "recommend") {
    return hash;
  }

  return "home";
}

window.addEventListener("load", function () {
  showSection(null, getSectionFromHash());
});

window.addEventListener("popstate", function () {
  showSection(null, getSectionFromHash());
});