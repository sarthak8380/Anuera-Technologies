document.addEventListener("DOMContentLoaded", function () {

  window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 80) {
      navbar.classList.add("shrink");
    } else {
      navbar.classList.remove("shrink");
    }
  });

  const dropdowns = document.querySelectorAll(".dropdown > a");

  dropdowns.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const parent = this.parentElement;

      document.querySelectorAll(".dropdown").forEach(item => {
        if (item !== parent) {
          item.classList.remove("active");
        }
      });

      parent.classList.toggle("active");
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".dropdown")) {
      document.querySelectorAll(".dropdown").forEach(item => {
        item.classList.remove("active");
      });
    }
  });

  const searchIcon = document.querySelector(".search-icon");
  const searchBar = document.querySelector(".search-bar");
  const closeSearch = document.querySelector(".close-search");

  searchIcon.addEventListener("click", function () {
    searchBar.classList.add("active");
  });

  closeSearch.addEventListener("click", function () {
    searchBar.classList.remove("active");
  });

});
