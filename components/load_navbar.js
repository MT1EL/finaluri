document.addEventListener("DOMContentLoaded", () => {
  const headerPlaceholder = document.getElementById("navbar-container");

  if (!headerPlaceholder) return;

  fetch("./components/navbar.html")
    .then((res) => res.text())
    .then((data) => {
      headerPlaceholder.innerHTML = data;

      setupDrawer();
      setDynamicTitle();
      highlightActiveLink();
    });
});

function setDynamicTitle() {
  const title = document.getElementById("page-title");
  const subtitle = document.getElementById("page-subtitle");
  const mobileTitle = document.getElementById("mobile-page-title");
  const mobileSubtitle = document.getElementById("mobile-page-subtitle");

  if (!title || !subtitle || !mobileTitle || !mobileSubtitle) return;

  // get file name only (index.html, users.html)
  const page = window.location.pathname.split("/").pop();

  if (page === "users.html") {
    title.textContent = "Users";
    subtitle.textContent = "Browse platform users";
    mobileTitle.textContent = "Users";
    mobileSubtitle.textContent = "Browse platform users";
  } else {
    title.textContent = "Posts";
    subtitle.textContent = "Explore our collection of posts";
    mobileTitle.textContent = "Posts";
    mobileSubtitle.textContent = "Explore our collection of posts";
  }

  if (window.innerWidth < 768) {
    subtitle.style.display = "none";
  } else {
    subtitle.style.display = "block";
  }
}

function highlightActiveLink() {
  const links = document.querySelectorAll("header nav a");
  const mobileLinks = document.querySelectorAll("#mobile-drawer  a");

  if (!links.length) return;

  const page = window.location.pathname.split("/").pop();

  links.forEach((link) => {
    const linkPage = link.getAttribute("href").replace("./", "");

    if (page === linkPage) {
      link.style.color = "green";
      link.style.textDecoration = "underline";
    }
  });

  mobileLinks.forEach((link) => {
    const linkPage = link.getAttribute("href").replace("./", "");

    if (page === linkPage) {
      link.style.color = "green";
      link.style.textDecoration = "underline";
    }
  });
}

function setupDrawer() {
  const burger = document.querySelector(".burger-menu");
  const drawer = document.getElementById("mobile-drawer");
  const overlay = document.getElementById("drawer-overlay");

  if (!burger || !drawer || !overlay) return;

  burger.addEventListener("click", () => {
    drawer.classList.add("open");
    overlay.classList.add("show");
  });

  overlay.addEventListener("click", () => {
    drawer.classList.remove("open");
    overlay.classList.remove("show");
  });
}

window.addEventListener("resize", setDynamicTitle);
