(function () {
  var burger = document.querySelector(".burger");
  var menu = document.getElementById("mobmenu");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }
  var drop = document.querySelector(".nav-drop");
  if (drop) {
    var btn = drop.querySelector("button");
    btn.addEventListener("click", function () {
      var open = drop.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { drop.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
  }
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && menu) { menu.classList.remove("open"); if (burger) burger.setAttribute("aria-expanded", "false"); }
  });
})();
