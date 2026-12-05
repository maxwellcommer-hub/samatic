// The tray section's clicker. FOR and REV turn the tray one slot; the gate goes
// dark for a beat between slides, the way a projector's shutter does. Arrow keys
// work too. Without this script the six slides read as a plain list.
(function () {
  var p = document.querySelector("[data-projector]");
  if (!p) return;
  document.documentElement.classList.add("js");
  var slides = p.querySelectorAll(".slides li");
  var gate = p.querySelector(".gate");
  var count = p.querySelector("[data-count]");
  var clicker = p.querySelector(".clicker");
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var i = 0, busy = false;
  clicker.hidden = false;

  function show(n) {
    slides[i].classList.remove("on");
    i = (n + slides.length) % slides.length;
    slides[i].classList.add("on");
    count.textContent = String(i + 1).padStart(3, "0");
  }
  function turn(d) {
    if (busy) return;
    if (still) { show(i + d); return; }
    busy = true;
    gate.classList.add("dark");
    setTimeout(function () { show(i + d); gate.classList.remove("dark"); busy = false; }, 180);
  }
  slides[0].classList.add("on");
  p.querySelector("[data-for]").addEventListener("click", function () { turn(1); });
  p.querySelector("[data-rev]").addEventListener("click", function () { turn(-1); });
  p.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { turn(1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { turn(-1); e.preventDefault(); }
  });
})();
