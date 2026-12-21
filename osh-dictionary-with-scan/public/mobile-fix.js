/* إخفاء الترويسة عند النزول وإظهارها عند الصعود (الجوال، خارج الرئيسية) */
(function () {
  var last = window.pageYOffset || 0, tick = false;
  function onScroll() {
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      tick = false;
      var y = window.pageYOffset || 0, d = y - last;
      if (window.innerWidth > 600 || y < 90) document.body.classList.remove("hdr-off");
      else if (d > 8) document.body.classList.add("hdr-off");
      else if (d < -8) document.body.classList.remove("hdr-off");
      last = y;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("focusin", function () { document.body.classList.remove("hdr-off"); });
})();
