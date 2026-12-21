/* مواد دورة تنمية مهارات العاملين: المعاينة عامة، والملفات الكاملة بعد تسجيل الدخول */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-material]");
    if (!btn) return;
    var cloud = window.OSHCloud;
    if (!cloud) { alert("تعذر الاتصال بالخادم. تحقق من الإنترنت."); return; }
    btn.disabled = true;
    cloud.refreshSession().then(function (session) {
      if (!session) {
        alert("سجّل الدخول للاطلاع على المادة كاملة.");
        var launcher = document.getElementById("osh-cloud-launcher");
        if (launcher) launcher.click();
        return;
      }
      return cloud.client().storage.from("course-materials")
        .createSignedUrl(btn.getAttribute("data-material"), 300)
        .then(function (r) {
          if (r.error) throw r.error;
          location.href = r.data.signedUrl;
        });
    }).catch(function () {
      alert("تعذر فتح الملف. تأكد من الاتصال ثم حاول مرة أخرى.");
    }).then(function () { btn.disabled = false; });
  });
})();
