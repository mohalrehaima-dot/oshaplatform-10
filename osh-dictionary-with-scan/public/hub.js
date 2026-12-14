/* الدرع الذكي — زر موحّد بقائمة منبثقة (v27).
   يجمع: بوابة المعاهد والمؤسسات + الحساب السحابي + مساعدي، بدل ثلاثة عناصر تغطي المحتوى.
   العناصر الأصلية تبقى في الصفحة مخفية، والقائمة تستدعيها كما هي، فلا تتغير وظائفها. */
(function () {
  "use strict";
  if (document.getElementById("vt-hub")) return;

  var ICON = {
    gate: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 8v2h20V8L12 3zM4 11v7H2v2h20v-2h-2v-7h-2v7h-3v-7h-2v7h-2v-7H9v7H6v-7H4z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.4 10.1A7 7 0 0 0 5.9 8.6 5 5 0 0 0 6.5 18.5h12a4 4 0 0 0 .9-8.4z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3zm-1 14-3.5-3.5 1.4-1.4L11 13.2l4.1-4.1 1.4 1.4L11 16z"/></svg>',
    chev: '<svg class="vh-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14l5-5 5 5z"/></svg>'
  };

  var wrap = document.createElement("div");
  wrap.id = "vt-hub";
  wrap.innerHTML =
    '<div class="vh-menu" id="vhMenu" role="menu" aria-label="بوابة المعاهد والخدمات" hidden>' +
      '<a class="vh-i" role="menuitem" href="institution.html"><span class="vh-ic g1">' + ICON.gate + '</span><span class="vh-tx"><b>بوابة المعاهد والمؤسسات</b><small>الدورات وإدارة المعهد</small></span></a>' +
      '<button class="vh-i" role="menuitem" type="button" data-vh="cloud"><span class="vh-ic g2">' + ICON.cloud + '</span><span class="vh-tx"><b>الحساب السحابي</b><small>تسجيل الدخول والمزامنة</small></span></button>' +
      '<button class="vh-i" role="menuitem" type="button" data-vh="tools"><span class="vh-ic g3">' + ICON.shield + '</span><span class="vh-tx"><b>مساعدي</b><small>تحدي اليوم وأدواتك المهنية</small></span></button>' +
    '</div>' +
    '<button class="vh-btn" id="vhBtn" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="vhMenu"><span class="vh-ic g1">' + ICON.gate + '</span><span>بوابة المعاهد</span>' + ICON.chev + '</button>';
  document.body.appendChild(wrap);

  var btn = wrap.querySelector("#vhBtn"), menu = wrap.querySelector("#vhMenu");

  function setOpen(o) {
    menu.hidden = !o;
    btn.setAttribute("aria-expanded", String(o));
    wrap.classList.toggle("open", o);
    if (o) { var f = menu.querySelector(".vh-i"); if (f) f.focus({ preventScroll: true }); }
  }
  function say(t) { if (typeof toast === "function") toast(t); }

  btn.addEventListener("click", function (e) { e.stopPropagation(); setOpen(menu.hidden); });
  document.addEventListener("click", function (e) { if (!menu.hidden && !wrap.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setOpen(false); btn.focus(); } });

  menu.addEventListener("click", function (e) {
    var b = e.target.closest("[data-vh]");
    if (!b) { setOpen(false); return; }  // رابط البوابة: يفتح الصفحة بشكل طبيعي
    var k = b.dataset.vh;
    setOpen(false);
    if (k === "cloud") {
      var c = document.getElementById("osh-cloud-launcher");
      if (c) c.click(); else say("الحساب السحابي غير متاح الآن.");
    } else if (k === "tools") {
      var t = document.querySelector('#nav [data-n="tools"]');
      if (t) t.click(); else say("المساعد غير متاح الآن.");
    }
  });
})();
