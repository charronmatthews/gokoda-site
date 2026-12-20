// Show the sticky download bar once the hero has scrolled away, hide it again
// over the final CTA and footer, and let people dismiss it for the visit.
(function () {
  var bar = document.getElementById("sticky");
  var hero = document.querySelector(".hero");
  var end = document.querySelector(".final");
  if (!bar || !hero || !end || !("IntersectionObserver" in window)) return;
  var dismissed = false;
  try { dismissed = sessionStorage.getItem("gk-sticky") === "off"; } catch (e) {}
  var heroVisible = true, endVisible = false;
  function update() { bar.hidden = dismissed || heroVisible || endVisible; }
  new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }).observe(hero);
  new IntersectionObserver(function (e) { endVisible = e[0].isIntersecting; update(); }, { rootMargin: "0px 0px 200px 0px" }).observe(end);
  bar.querySelector(".sticky__close").addEventListener("click", function () {
    dismissed = true;
    try { sessionStorage.setItem("gk-sticky", "off"); } catch (e) {}
    update();
  });
})();
