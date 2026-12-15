/* شهادات اجتياز الاختبارات — معهد أكاديمية الزرقاء العالي للتدريب × الدرع الذكي */
(function () {
  var CERT = {
    institute: "معهد أكاديمية الزرقاء العالي للتدريب",
    app: "الدرع الذكي للصحة والسلامة المهنية",
    director: "د. محمد الرحيمة آدم إبراهيم",
    directorTitle: "مدير المعهد",
    center: "",            // اكتب هنا اسم «مركز الاستجابة السريعة» الرسمي ليظهر في الشهادة
    accredited: false,     // اجعلها true بعد موافقة المعهد رسميًا على اعتماد الشهادة
    passPct: 70,
    signatureImg: "director-signature.png"  // ضع توقيعك PNG بخلفية شفافة بهذا الاسم في مجلد public
  };
  var W = 1754, H = 1240, NAVY = "#0B1F3A", GOLD = "#B8893B", CREAM = "#FBF8F0", CYAN = "#0E8FB5";
  function img(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  function txt(c, t, x, y, size, color, w) { c.font = (w || 500) + " " + size + "px Tajawal, Arial, sans-serif"; c.fillStyle = color; c.fillText(t, x, y); }
  function fit(c, t, x, y, size, color, w, max) { while (size > 28) { c.font = (w || 500) + " " + size + "px Tajawal, Arial, sans-serif"; if (c.measureText(t).width <= max) break; size -= 4; } txt(c, t, x, y, size, color, w); }
  function corner(c, x, y, sx, sy) {
    c.save(); c.translate(x, y); c.scale(sx, sy); c.strokeStyle = GOLD; c.lineWidth = 5;
    c.beginPath(); c.moveTo(0, 150); c.lineTo(0, 0); c.lineTo(150, 0); c.stroke();
    c.lineWidth = 2; c.beginPath(); c.moveTo(20, 110); c.lineTo(20, 20); c.lineTo(110, 20); c.stroke();
    c.beginPath(); c.arc(0, 0, 14, 0, 7); c.fillStyle = GOLD; c.fill(); c.restore();
  }
  function qr(c, url, x, y, size) {
    var q = qrcode(0, "M"); q.addData(url); q.make();
    var n = q.getModuleCount(), m = size / n;
    c.fillStyle = "#fff"; c.fillRect(x - 8, y - 8, size + 16, size + 16); c.fillStyle = NAVY;
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(x + k * m, y + r * m, Math.ceil(m), Math.ceil(m));
  }
  function draw(o) {
    return Promise.all([img("zarqaa-logo.webp"), img("shield.webp"), img(CERT.signatureImg), document.fonts ? document.fonts.load("800 40px Tajawal") : 0, img("logo.webp")]).then(function (r) {
      var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var c = cv.getContext("2d");
      c.direction = "rtl"; c.textAlign = "center"; c.textBaseline = "alphabetic";
      c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
      c.fillStyle = CREAM; c.fillRect(40, 40, W - 80, H - 80);
      c.strokeStyle = GOLD; c.lineWidth = 6; c.strokeRect(60, 60, W - 120, H - 120);
      c.lineWidth = 2; c.strokeRect(78, 78, W - 156, H - 156);
      corner(c, 78, 78, 1, 1); corner(c, W - 78, 78, -1, 1); corner(c, 78, H - 78, 1, -1); corner(c, W - 78, H - 78, -1, -1);
      /* ترويسة */
      c.fillStyle = NAVY; c.fillRect(140, 120, W - 280, 190);
      c.fillStyle = GOLD; c.fillRect(140, 310, W - 280, 6);
      /* الشعارات الثلاثة: أكاديمية الزرقاء، الدرع الذكي، وهوية المنصة */
      if (r[0]) { var s0 = Math.min(205 / r[0].width, 112 / r[0].height); c.drawImage(r[0], W - 260 - r[0].width * s0, 154, r[0].width * s0, r[0].height * s0); }
      if (r[1]) { var s1 = Math.min(108 / r[1].width, 108 / r[1].height); c.drawImage(r[1], 790, 154, r[1].width * s1, r[1].height * s1); }
      if (r[4]) { var s4 = Math.min(112 / r[4].width, 112 / r[4].height); c.drawImage(r[4], 190, 150, r[4].width * s4, r[4].height * s4); }
      txt(c, CERT.institute, W / 2, 205, 48, "#fff", 800);
      txt(c, CERT.app, W / 2, 264, 30, "#7FD6EE", 700);
      /* العنوان */
      txt(c, CERT.accredited ? "شهادة اجتياز اختبار معتمدة" : "شهادة اجتياز اختبار", W / 2, 408, 80, NAVY, 800);
      c.fillStyle = GOLD; c.fillRect(W / 2 - 160, 432, 320, 5);
      txt(c, "تشهد إدارة " + CERT.institute + (CERT.center ? " بالتعاون مع " + CERT.center : "") + " بأن", W / 2, 490, 34, "#334", 500);
      fit(c, o.name, W / 2, 600, 92, CYAN, 800, W - 420);
      c.fillStyle = GOLD; c.fillRect(W / 2 - 420, 628, 840, 3);
      txt(c, "قد اجتاز/ت بنجاح اختبار", W / 2, 698, 36, "#334", 500);
      fit(c, "«" + o.title + "»", W / 2, 786, 54, NAVY, 700, W - 360);
      txt(c, "بنتيجة " + ar(o.score) + " من " + ar(o.max) + " (" + ar(o.pct) + "٪)", W / 2, 858, 40, "#334", 700);
      /* التذييل */
      var y = 930;
      c.strokeStyle = NAVY; c.lineWidth = 2;
      c.beginPath(); c.moveTo(W - 560, y + 95); c.lineTo(W - 200, y + 95); c.stroke();
      if (r[2]) { var ss = 100 / r[2].height; c.drawImage(r[2], W - 380 - r[2].width * ss / 2, y - 10, r[2].width * ss, 100); }
      else { c.save(); c.font = "italic 700 52px Georgia, serif"; c.direction = "ltr"; c.fillStyle = "#1a3a7a"; c.fillText("M. Al-Raheema", W - 380, y + 70); c.restore(); }
      fit(c, CERT.director, W - 380, y + 138, 28, NAVY, 700, 380);
      txt(c, CERT.directorTitle + " · توقيع إلكتروني", W - 380, y + 172, 24, "#556", 500);
      /* ختم */
      c.save(); c.translate(W / 2, y + 70); c.strokeStyle = GOLD; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 78, 0, 7); c.stroke();
      c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 66, 0, 7); c.stroke();
      txt(c, "الدرع الذكي", 0, -4, 22, GOLD, 800); txt(c, "ناجح", 0, 30, 26, GOLD, 700); c.restore();
      /* تفاصيل */
      var vu = location.origin + "/verify.html?s=" + o.serial;
      txt(c, "رمز التحقق السريع", 330, y + 4, 22, NAVY, 800);
      txt(c, "امسح الرمز للتحقق من أصالة الشهادة", 330, y + 190, 17, "#556", 500);
      qr(c, vu, 262, y + 22, 136);
      txt(c, "التاريخ: " + o.date, 640, y + 40, 26, NAVY, 700);
      txt(c, "الرقم التسلسلي", 640, y + 82, 22, "#556", 500);
      c.direction = "ltr"; txt(c, o.serial, 640, y + 120, 26, NAVY, 800); c.direction = "rtl";
      fit(c, "للتحقق: " + location.host + "/verify.html", 640, y + 156, 20, "#556", 500, 300);
      txt(c, "صحة هذه الشهادة تُعتمد من سجل الإصدار عبر رمز QR أو الرقم التسلسلي، وأي نسخة معدّلة لا تطابق السجل.", W / 2, H - 98, 21, "#667", 500);
      return cv;
    });
  }
  function dl(cv, o) { var a = document.createElement("a"); a.download = "certificate-" + o.serial + ".png"; a.href = cv.toDataURL("image/png"); a.click(); }
  function pr(cv) {
    var w = window.open("", "_blank"); if (!w) return;
    w.document.write("<title>شهادة</title><style>@page{size:A4 landscape;margin:0}body{margin:0}img{width:100vw;display:block}</style><img src='" + cv.toDataURL("image/png") + "'>");
    w.document.close(); w.onload = function () { w.focus(); w.print(); };
  }
  var MSG = {
    not_authenticated: "سجّل الدخول من «حسابي» وانضم إلى معهدك، ثم أعد الاختبار لتُسجَّل نتيجتك وتُصدر شهادتك.",
    result_not_found: "لم تُسجَّل نتيجتك على الخادم بعد. تأكد من الاتصال بالإنترنت وأنك داخل حسابك ومعهدك، ثم أعد المحاولة.",
    below_pass_mark: "النتيجة أقل من حد النجاح (70٪).",
    invalid_name: "اكتب اسمك الكامل (3 أحرف على الأقل).",
    rate_limited: "بلغت الحد اليومي لإصدار الشهادات. حاول غدًا."
  };
  function errText(e) {
    var m = (e && (e.message || "")) + " " + (e && e.code || "");
    for (var k in MSG) if (m.indexOf(k) >= 0) return MSG[k];
    if (/PGRST202|issue_certificate/.test(m)) return "خدمة الشهادات غير مفعّلة بعد على الخادم (ملف 006_certificates.sql).";
    return "تعذر إصدار الشهادة الآن. حاول لاحقًا.";
  }
  function issue(d, name) {
    if (!window.OSHCloud || !OSHCloud.client() || !(OSHCloud.getState().session)) return Promise.reject({ message: "not_authenticated" });
    if (!d.rid) return Promise.reject({ message: "result_not_found" });
    var go = function () { return OSHCloud.client().rpc("issue_certificate", { p_result_id: d.rid, p_name: name }); };
    var f = window.OSHData && OSHData.flush ? OSHData.flush().catch(function () {}) : Promise.resolve();
    return f.then(go).then(function (r) { if (r.error) throw r.error; var x = r.data && r.data[0]; if (!x) throw { message: "x" }; return x; });
  }
  function open(d) {
    var ov = document.createElement("div");
    ov.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(5,12,25,.92);overflow:auto;padding:16px;direction:rtl;font-family:Tajawal,sans-serif;color:#fff";
    var saved = ""; try { saved = (window.PF && PF.p && PF.p.n) || localStorage.getItem("osh_cert_name") || ""; } catch (e) {}
    ov.innerHTML = '<div style="max-width:900px;margin:0 auto"><h3 style="margin:0 0 8px">شهادة اجتياز الاختبار</h3>'
      + '<label style="display:block;margin:6px 0">اسمك الكامل كما سيُسجَّل في الشهادة (لا يمكن تغييره بعد الإصدار)</label>'
      + '<input id="cert-n" value="' + saved.replace(/"/g, "&quot;") + '" style="width:100%;padding:12px;font-size:1.1rem;border-radius:10px;border:0;box-sizing:border-box">'
      + '<div style="margin:10px 0"><button id="cert-mk" style="padding:12px 18px;border-radius:10px;border:0;background:#B8893B;color:#fff;font-weight:700">إصدار الشهادة</button> '
      + '<button id="cert-x" style="padding:12px 18px;border-radius:10px;border:1px solid #fff;background:none;color:#fff">إغلاق</button></div>'
      + '<p id="cert-m" style="color:#ffd37a;margin:6px 0"></p><div id="cert-out"></div></div>';
    document.body.appendChild(ov);
    var m = ov.querySelector("#cert-m");
    ov.querySelector("#cert-x").onclick = function () { ov.remove(); };
    ov.querySelector("#cert-mk").onclick = function () {
      var nm = ov.querySelector("#cert-n").value.trim(); if (nm.length < 3) { m.textContent = MSG.invalid_name; return; }
      m.textContent = "جارٍ إصدار الشهادة وتسجيلها…";
      issue(d, nm).then(function (x) {
        try { localStorage.setItem("osh_cert_name", x.c_name); } catch (e) {}
        var o = { name: x.c_name, title: x.c_title, score: Number(x.c_score), max: Number(x.c_max), pct: x.c_pct, date: ar(new Date(x.c_issued).toLocaleDateString("en-GB")), serial: x.c_serial };
        return draw(o).then(function (cv) {
          m.textContent = "";
          var out = ov.querySelector("#cert-out"); out.innerHTML = "";
          cv.style.cssText = "width:100%;border-radius:8px;margin-top:8px"; out.appendChild(cv);
          var b = document.createElement("div"); b.style.margin = "10px 0";
          b.innerHTML = '<button id="cert-d" style="padding:12px 18px;border-radius:10px;border:0;background:#0E8FB5;color:#fff;font-weight:700">تنزيل صورة</button> <button id="cert-p" style="padding:12px 18px;border-radius:10px;border:0;background:#fff;color:#0B1F3A;font-weight:700">طباعة / حفظ PDF</button>';
          out.appendChild(b);
          b.querySelector("#cert-d").onclick = function () { dl(cv, o); }; b.querySelector("#cert-p").onclick = function () { pr(cv); };
        });
      }).catch(function (e) { m.textContent = errText(e); });
    };
    if (saved.length >= 3) ov.querySelector("#cert-mk").click();
  }
  /* زر الشهادة: يظهر فقط عند 70٪ فأكثر */
  function btn(title, score, max, rid) {
    var pct = Math.round(score * 100 / max); if (pct < CERT.passPct) return "";
    return '<button class="more" style="width:100%;background:#B8893B;color:#fff;font-weight:700" data-cert="1" data-ct="' + String(title).replace(/"/g, "&quot;") + '" data-cs="' + score + '" data-cm="' + max + '" data-cr="' + (rid || "") + '">🎓 احصل على شهادة الاجتياز</button>';
  }
  window.OSHCert = { config: CERT, open: open, btn: btn, draw: draw };
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-cert]"); if (!b) return;
    open({ title: b.dataset.ct, score: +b.dataset.cs, max: +b.dataset.cm, rid: b.dataset.cr });
  });
})();
