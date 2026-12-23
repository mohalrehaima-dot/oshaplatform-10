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
    trialTitle: "دبلوم السلامة والصحة المهنية", // شهادة تجريبية بلا حساب لهذا الاختبار فقط
    signatureImg: "director-signature.png"  // ضع توقيعك PNG بخلفية شفافة بهذا الاسم في مجلد public
  };
  var W = 1754, H = 1240, NAVY = "#0B1F3A", GOLD = "#B8893B", CREAM = "#FBF8F0", CYAN = "#0E8FB5";
  function img(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  var GOLD2 = "#C99A2E", GOLDL = "#F3D98B", INK = "#0B2A5B";
  function gold(c, x0, y0, x1, y1) { var g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, GOLD2); g.addColorStop(.5, GOLDL); g.addColorStop(1, "#B8862B"); return g; }
  function txt(c, t, x, y, size, color, w) { c.font = (w || 500) + " " + size + "px 'IBM Plex Sans Arabic', Arial, sans-serif"; c.fillStyle = color; c.fillText(t, x, y); }
  function fit(c, t, x, y, size, color, w, max) { while (size > 26) { c.font = (w || 500) + " " + size + "px 'IBM Plex Sans Arabic', Arial, sans-serif"; if (c.measureText(t).width <= max) break; size -= 3; } txt(c, t, x, y, size, color, w); }
  function octa(c, inset, cut) {
    c.beginPath(); c.moveTo(inset + cut, inset); c.lineTo(W - inset - cut, inset); c.lineTo(W - inset, inset + cut); c.lineTo(W - inset, H - inset - cut);
    c.lineTo(W - inset - cut, H - inset); c.lineTo(inset + cut, H - inset); c.lineTo(inset, H - inset - cut); c.lineTo(inset, inset + cut); c.closePath();
  }
  function frame(c) {
    c.fillStyle = "#0A2556"; c.fillRect(0, 0, W, H);
    octa(c, 14, 118); c.fillStyle = "#fff"; c.fill();
    [[26, 108, 5], [42, 92, 2.5]].forEach(function (p) { octa(c, p[0], p[1]); c.strokeStyle = gold(c, 0, 0, W, H); c.lineWidth = p[2]; c.stroke(); });
    /* لمسة ذهبية على الزوايا الكحلية */
    c.strokeStyle = gold(c, 0, 0, W, H); c.lineWidth = 3;
    [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]].forEach(function (k) {
      c.beginPath(); c.moveTo(k[0] + k[2] * 30, k[1] + k[3] * 62); c.lineTo(k[0] + k[2] * 62, k[1] + k[3] * 30); c.stroke();
    });
  }
  function banner(c, cx, cy, w, h, cream) {
    var x = cx - w / 2, y = cy - h / 2, n = h * .62;
    function path(i) {
      c.beginPath(); c.moveTo(x + n + i, y + i); c.lineTo(x + w - n - i, y + i);
      c.bezierCurveTo(x + w - n * .4 - i, y + i, x + w - n * .62 - i, y + h * .3, x + w - i, cy);
      c.bezierCurveTo(x + w - n * .62 - i, y + h * .7, x + w - n * .4 - i, y + h - i, x + w - n - i, y + h - i);
      c.lineTo(x + n + i, y + h - i);
      c.bezierCurveTo(x + n * .4 + i, y + h - i, x + n * .62 + i, y + h * .7, x + i, cy);
      c.bezierCurveTo(x + n * .62 + i, y + h * .3, x + n * .4 + i, y + i, x + n + i, y + i); c.closePath();
    }
    c.save(); c.shadowColor = "rgba(8,32,74,.22)"; c.shadowBlur = 12; c.shadowOffsetY = 4;
    path(0); c.fillStyle = gold(c, x, y, x + w, y + h); c.fill(); c.restore();
    path(6); var g = c.createLinearGradient(0, y, 0, y + h);
    if (cream) { g.addColorStop(0, "#FFFFFA"); g.addColorStop(1, "#FBF0D0"); } else { g.addColorStop(0, "#15408F"); g.addColorStop(1, "#081F4D"); }
    c.fillStyle = g; c.fill();
    path(13); c.strokeStyle = cream ? "rgba(201,154,46,.55)" : "rgba(243,217,139,.5)"; c.lineWidth = 1.6; c.stroke();
    [[cx, y - 1], [cx, y + h + 1]].forEach(function (p) { c.save(); c.translate(p[0], p[1]); c.rotate(Math.PI / 4); c.fillStyle = gold(c, -8, -8, 8, 8); c.fillRect(-8, -8, 16, 16); c.restore(); });
  }
  function arcWords(c, words, cx, cy, r, spread, top, size) {
    var n = words.length;
    words.forEach(function (w, i) {
      var a = (spread * (n - 1) / 2 - i * spread) * (top ? 1 : -1);
      c.save(); c.translate(cx, cy); c.rotate(a); c.textAlign = "center"; txt(c, w, 0, top ? -r : r, size, "#1D4FBF", 800); c.restore();
    });
  }
  function seal(c, x, y, r, logo) {
    c.save(); c.translate(x, y);
    c.fillStyle = "rgba(255,255,255,.9)"; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
    c.strokeStyle = "#1D4FBF"; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r - 3, 0, 7); c.stroke();
    c.lineWidth = 2; c.beginPath(); c.arc(0, 0, r - 14, 0, 7); c.stroke(); c.restore();
    arcWords(c, ["معهد", "أكاديمية"], x, y, 58, .95, true, 22);
    arcWords(c, ["الزرقاء", "للتدريب"], x, y, 86, 1.05, false, 19);
    if (logo) { var lw = 104, lh = lw * logo.height / logo.width; c.drawImage(logo, x - lw / 2, y - lh / 2 - 2, lw, lh); }
    c.fillStyle = "#1D4FBF"; [-1, 1].forEach(function (k) { c.beginPath(); c.arc(x + k * (r - 26), y + 6, 4, 0, 7); c.fill(); });
  }
  function scribble(c, x, y) {
    c.save(); c.translate(x, y); c.strokeStyle = "#1a3fb0"; c.lineWidth = 3.2; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath();
    c.moveTo(0, 70); c.bezierCurveTo(30, 10, 60, 0, 70, 40); c.bezierCurveTo(78, 80, 40, 90, 20, 60);
    c.moveTo(70, 70); c.lineTo(88, 5); c.lineTo(100, 75); c.lineTo(116, 8); c.lineTo(128, 72); c.lineTo(146, 20); c.lineTo(156, 64);
    c.bezierCurveTo(190, 50, 210, 70, 250, 66); c.stroke(); c.restore();
  }
  function qr(c, url, x, y, size) {
    var q = qrcode(0, "M"); q.addData(url); q.make();
    var n = q.getModuleCount(), m = size / n;
    c.fillStyle = "#fff"; c.fillRect(x - 6, y - 6, size + 12, size + 12); c.fillStyle = "#000";
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(x + k * m, y + r * m, Math.ceil(m), Math.ceil(m));
  }
  function latin(n) { return String(n); }
  function draw(o) {
    return Promise.all([img("zarqaa-logo.webp"), img("shield.webp"), img(CERT.signatureImg), document.fonts ? Promise.all(["500", "700", "800"].map(function (w) { return document.fonts.load(w + " 40px 'IBM Plex Sans Arabic'"); })) : 0]).then(function (r) {
      var zq = r[0], sh = r[1], sg = r[2];
      var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var c = cv.getContext("2d");
      c.direction = "rtl"; c.textAlign = "center"; c.textBaseline = "alphabetic";
      frame(c);
      /* ترويسة: الدرع الذكي | الزرقاء */
      if (sh) { var hs = 190 / sh.height; c.drawImage(sh, 330, 62, sh.width * hs, 190); }
      txt(c, "الدرع الذكي", 700, 158, 54, INK, 800);
      c.direction = "ltr"; txt(c, "SMART SHIELD", 700, 210, 28, INK, 700); c.direction = "rtl";
      c.fillStyle = INK; c.fillRect(540, 201, 42, 3); c.fillRect(818, 201, 42, 3);
      c.fillStyle = gold(c, 0, 0, 0, 200); c.fillRect(903, 78, 3, 180);
      if (zq) { var zw = 640, zh = zw * zq.height / zq.width; c.drawImage(zq, 960, 150 - zh / 2, zw, zh); }
      /* العنوان */
      banner(c, W / 2, 335, 900, 112);
      txt(c, o.trial ? "شهادة اجتياز تجريبية" : CERT.accredited ? "شهادة اجتياز اختبار معتمدة" : "شهادة اجتياز اختبار", W / 2, 360, 66, "#fff", 800);
      txt(c, o.trial ? "نموذج للتجربة، يبيّن أن المتدرب/ة:" : "يشهد " + CERT.institute + (CERT.center ? " بالتعاون مع " + CERT.center : "") + "، بأن المتدرب/ة:", W / 2, 465, 38, INK, 700);
      banner(c, W / 2, 570, 1060, 124, true);
      fit(c, o.name, W / 2, 598, 90, INK, 800, 880);
      txt(c, "قد اجتاز بنجاح", W / 2, 700, 42, INK, 800);
            banner(c, W / 2, 805, 1180, 124);
      fit(c, o.title, W / 2, 828, 66, "#fff", 800, 940);
      txt(c, "وذلك بعد اجتياز الاختبار بنتيجة " + ar(o.score) + " من " + ar(o.max) + " (" + ar(o.pct) + "٪)،", W / 2, 925, 36, INK, 700);
      txt(c, o.trial ? "شهادة غير معتمدة وغير قابلة للتحقق." : "وفقًا للضوابط المعتمدة لدى المعهد.", W / 2, 972, 36, INK, 700);
      /* النسخة التجريبية: علامة مائية، بلا توقيع ولا ختم ولا QR */
      if (o.trial) {
        c.save(); c.translate(W / 2, H / 2); c.rotate(-.42); c.globalAlpha = .17;
        txt(c, "نسخة تجريبية – غير معتمدة", 0, 0, 122, "#B00020", 800); c.restore();
        txt(c, "تاريخ الاجتياز:", W / 2, 1075, 30, "#7a5a14", 700);
        c.direction = "ltr"; txt(c, o.dateL + " م", W / 2, 1125, 34, INK, 800); c.direction = "rtl";
        return cv;
      }
      /* التذييل: توقيع | ختم | بيانات + QR */
      var y0 = 1030;
      txt(c, CERT.directorTitle, 330, y0, 34, INK, 700);
      c.strokeStyle = gold(c, 130, 0, 530, 0); c.lineWidth = 3; c.beginPath(); c.moveTo(150, y0 + 16); c.lineTo(510, y0 + 16); c.stroke();
      if (sg) { var ss = 98 / sg.height; c.drawImage(sg, 330 - sg.width * ss / 2, y0 + 20, sg.width * ss, 98); } else scribble(c, 215, y0 + 26);
      fit(c, CERT.director, 330, y0 + 140, 26, INK, 700, 390);
      seal(c, W / 2, 1086, 104, zq);
      var vu = location.origin + "/verify.html?s=" + o.serial;
      c.fillStyle = "#fff"; c.strokeStyle = gold(c, 0, 0, 200, 200); c.lineWidth = 4;
      c.beginPath(); c.roundRect ? c.roundRect(1440, 975, 200, 200, 18) : c.rect(1440, 975, 200, 200); c.fill(); c.stroke();
      qr(c, vu, 1470, 1005, 140);
      txt(c, "رقم الشهادة:", 1235, 1050, 28, "#7a5a14", 700);
      c.direction = "ltr"; txt(c, o.serial, 1235, 1092, 29, INK, 800); c.direction = "rtl";
      txt(c, "تاريخ الإصدار:", 1235, 1148, 28, "#7a5a14", 700);
      c.direction = "ltr"; txt(c, o.dateL + " م", 1235, 1190, 30, INK, 800); c.direction = "rtl";
      return cv;
    });
  }
  function dlBlob(blob, name) { var a = document.createElement("a"); a.download = name; a.href = URL.createObjectURL(blob); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }
  function dl(cv, o) { cv.toBlob(function (b) { dlBlob(b, "certificate-" + o.serial + ".png"); }, "image/png"); }
  /* PDF حقيقي بصفحة A4 أفقية: يحتوي صورة الشهادة (JPEG) دون مكتبات خارجية */
  function pdfBlob(jpeg, w, h) {
    var enc = new TextEncoder(), parts = [], off = [], len = 0;
    function add(x) { var b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); len += b.length; }
    add("%PDF-1.4\n");
    off[1] = len; add("1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n");
    off[2] = len; add("2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n");
    off[3] = len; add("3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 842 595]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>endobj\n");
    off[4] = len; add("4 0 obj<</Type/XObject/Subtype/Image/Width " + w + "/Height " + h + "/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " + jpeg.length + ">>stream\n"); add(jpeg); add("\nendstream\nendobj\n");
    var cs = "q 842 0 0 595 0 0 cm /Im0 Do Q"; off[5] = len; add("5 0 obj<</Length " + cs.length + ">>stream\n" + cs + "\nendstream\nendobj\n");
    var xr = len; add("xref\n0 6\n0000000000 65535 f \n" + [1, 2, 3, 4, 5].map(function (i) { return String(off[i]).padStart(10, "0") + " 00000 n \n"; }).join("") + "trailer<</Size 6/Root 1 0 R>>\nstartxref\n" + xr + "\n%%EOF");
    return new Blob(parts, { type: "application/pdf" });
  }
  function pdf(cv, o) {
    cv.toBlob(function (b) { b.arrayBuffer().then(function (ab) { dlBlob(pdfBlob(new Uint8Array(ab), cv.width, cv.height), "certificate-" + o.serial + ".pdf"); }); }, "image/jpeg", .94);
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
    var why = e && (e.detail ? (typeof e.detail === "string" ? e.detail : (e.detail.message || JSON.stringify(e.detail))) : "");
    var tag = " [" + (why ? why + " · " : "") + String(e && e.rid || "").slice(0, 8) + "]";
    for (var k in MSG) if (m.indexOf(k) >= 0) return MSG[k] + (k === "result_not_found" ? tag : "");
    if (/PGRST202|issue_certificate/.test(m)) return "خدمة الشهادات غير مفعّلة بعد على الخادم (ملف 006_certificates.sql).";
    return "تعذر إصدار الشهادة الآن. حاول لاحقًا. [" + String((e && e.message) || "").slice(0, 80) + "]";
  }
  function issue(d, name) {
    if (!window.OSHCloud || !OSHCloud.client() || !(OSHCloud.getState().session)) return Promise.reject({ message: "not_authenticated" });
    /* إن وصلت النافذة بلا معرّف نتيجة نُنشئ نتيجة جديدة ونحفظها الآن */
    var rid = d.rid || (window.oshCloudResult ? oshCloudResult(d.title, d.score, d.max) : "");
    if (!rid) return Promise.reject({ message: "result_not_found", detail: "no_rid" });
    d.rid = rid;
    var flush = function () { return window.OSHData && OSHData.flush ? OSHData.flush().catch(function () {}) : Promise.resolve(); };
    var go = function () { return OSHCloud.client().rpc("issue_certificate", { p_result_id: rid, p_name: name }); };
    function notFound(r) { return r && r.error && /result_not_found/.test(String(r.error.message || "")); }
    return flush().then(go).then(function (r) {
      if (!notFound(r)) return r;
      /* لم تصل النتيجة للخادم: نعيد حفظها بالمعرّف نفسه ثم نكرر الإصدار مرة واحدة */
      if (!(window.OSHData && OSHData.saveResult)) return r;
      return OSHData.saveResult({ id: rid, name: d.title, score: d.score, max: d.max, details: { source: "app", retry: 1 } })
        .then(function (sv) { if (sv && sv.error) { r.error.detail = sv.error; return r; } return flush().then(go); });
    }).then(function (r) {
      if (r.error) { r.error.rid = rid; throw r.error; }
      var x = r.data && r.data[0]; if (!x) throw { message: "x" }; return x;
    });
  }
  /* حد تنزيل الشهادة التجريبية: PDF والصورة يُحسبان معًا على هذا الجهاز */
  var TRIAL_MAX = 3, TRIAL_KEY = "osh_trial_cert_dl", trialMem = 0;
  function trialUsed() { var n = 0; try { n = parseInt(localStorage.getItem(TRIAL_KEY), 10) || 0; } catch (e) {} return Math.max(n, trialMem); }
  function trialTake() { var n = trialUsed(); if (n >= TRIAL_MAX) return false; trialMem = n + 1; try { localStorage.setItem(TRIAL_KEY, String(trialMem)); } catch (e) {} return true; }
  var ISSUED = {}, AUTO = {};
  function signedIn() { return !!(window.OSHCloud && OSHCloud.client() && OSHCloud.getState().session); }
  function isTrial(d) { return d.title === CERT.trialTitle && d.score * 100 / d.max >= CERT.passPct && !signedIn(); }
  function today() { var t = new Date(); return t.getFullYear() + "/" + String(t.getMonth() + 1).padStart(2, "0") + "/" + String(t.getDate()).padStart(2, "0"); }
  function open(d) {
    if (document.getElementById("cert-ov")) return;
    var ov = document.createElement("div"); ov.id = "cert-ov";
    ov.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(5,12,25,.92);overflow:auto;padding:16px;direction:rtl;font-family:'IBM Plex Sans Arabic',sans-serif;color:#fff";
    var saved = ""; try { saved = (window.PF && PF.p && PF.p.n) || localStorage.getItem("osh_cert_name") || ""; } catch (e) {}
    ov.innerHTML = '<div style="max-width:900px;margin:0 auto"><h3 style="margin:0 0 4px">🎉 مبارك! اجتزت الاختبار</h3><p style="margin:0 0 8px;color:#f3d98b">' + String(d.title || "").replace(/</g, "&lt;") + ' — ' + ar(Math.round(d.score * 100 / d.max)) + '٪</p>'
      + '<label style="display:block;margin:6px 0">اكتب اسمك الكامل كما تريده في الشهادة، وراجعه جيدًا قبل التأكيد (لا يمكن تغييره بعد الإصدار)</label>'
      + '<input id="cert-n" value="' + saved.replace(/"/g, "&quot;") + '" style="width:100%;padding:12px;font-size:1.1rem;border-radius:10px;border:0;box-sizing:border-box">'
      + '<div style="margin:10px 0"><button id="cert-mk" style="padding:12px 18px;border-radius:10px;border:0;background:#B8893B;color:#fff;font-weight:700">تأكيد الاسم وإصدار الشهادة</button> '
      + '<button id="cert-x" style="padding:12px 18px;border-radius:10px;border:1px solid #fff;background:none;color:#fff">إغلاق</button></div>'
      + '<p id="cert-m" style="color:#ffd37a;margin:6px 0"></p><div id="cert-out"></div></div>';
    document.body.appendChild(ov);
    var m = ov.querySelector("#cert-m");
    var trial = isTrial(d);
    if (trial) {
      ov.querySelector("label").textContent = "اكتب اسمك الكامل. هذه شهادة تجريبية غير معتمدة ولا يمكن التحقق منها؛ للشهادة المعتمدة سجّل من «حسابي» وأعد الاختبار.";
      ov.querySelector("#cert-mk").textContent = "إنشاء الشهادة التجريبية";
    }
    function show(x) {
      var ni = ov.querySelector("#cert-n"), mk = ov.querySelector("#cert-mk"); ni.value = x.c_name; if (!x.trial) { ni.disabled = true; mk.style.display = "none"; }
        var o = { name: x.c_name, title: x.c_title, score: Number(x.c_score), max: Number(x.c_max), pct: x.c_pct, date: ar(new Date(x.c_issued).toLocaleDateString("en-GB")), dateL: (function (d) { return d.getFullYear() + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + String(d.getDate()).padStart(2, "0"); })(new Date(x.c_issued)), serial: x.c_serial, trial: !!x.trial };
      return draw(o).then(function (cv) {
        m.textContent = "";
        var out = ov.querySelector("#cert-out"); out.innerHTML = "";
        cv.style.cssText = "width:100%;border-radius:8px;margin-top:8px"; out.appendChild(cv);
        var b = document.createElement("div"); b.style.margin = "10px 0";
        b.innerHTML = '<button id="cert-p" style="padding:12px 18px;border-radius:10px;border:0;background:#B8893B;color:#fff;font-weight:700">تنزيل PDF</button> <button id="cert-d" style="padding:12px 18px;border-radius:10px;border:0;background:#0E8FB5;color:#fff;font-weight:700">تنزيل صورة</button>';
        out.appendChild(b);
        var bd = b.querySelector("#cert-d"), bp = b.querySelector("#cert-p"), left = document.createElement("p");
        function refresh() {
          var r = Math.max(0, TRIAL_MAX - trialUsed());
          left.textContent = r ? "المتبقي من نسخ التجربة: " + ar(r) + " من " + ar(TRIAL_MAX) : "استنفدت نسخ التجربة الثلاث. للشهادة المعتمدة سجّل من «حسابي» وأعد الاختبار.";
          bd.disabled = bp.disabled = !r; bd.style.opacity = bp.style.opacity = r ? "1" : ".45";
        }
        function save(fn) { if (o.trial && !trialTake()) return refresh(); fn(cv, o); if (o.trial) refresh(); }
        bd.onclick = function () { save(dl); }; bp.onclick = function () { save(pdf); };
        if (o.trial) { cv.oncontextmenu = function (e) { e.preventDefault(); }; b.appendChild(left); refresh(); }
      });
    }
    ov.querySelector("#cert-x").onclick = function () { ov.remove(); };
    ov.querySelector("#cert-mk").onclick = function () {
      var nm = ov.querySelector("#cert-n").value.trim(); if (nm.length < 3) { m.textContent = MSG.invalid_name; return; }
      if (trial) {
        /* تُصنع على الجهاز فقط: لا تُرسل ولا تُسجَّل في السحابة */
        try { localStorage.setItem("osh_cert_name", nm); } catch (e) {}
        show({ trial: true, c_name: nm, c_title: d.title, c_score: d.score, c_max: d.max, c_pct: Math.round(d.score * 100 / d.max), c_issued: new Date(), c_serial: "TRIAL-" + today().replace(/\//g, "") })
          .catch(function () { m.textContent = "تعذر إنشاء الشهادة. أعد المحاولة."; });
        return;
      }
      m.textContent = "جارٍ إصدار الشهادة وتسجيلها…";
      issue(d, nm).then(function (x) {
        try { localStorage.setItem("osh_cert_name", x.c_name); } catch (e) {}
        if (d.rid) ISSUED[d.rid] = x;
        return show(x);
      }).catch(function (e) { m.textContent = errText(e); });
    };
    /* لا إصدار تلقائي: يكتب المتدرب اسمه ويؤكده بنفسه بعد كل اختبار */
    var prev = d.rid && ISSUED[d.rid]; if (prev) show(prev);
    else setTimeout(function () { var i = ov.querySelector("#cert-n"); if (i) { i.focus(); i.select(); } }, 50);
  }
  /* زر الشهادة: يظهر فقط عند 70٪ فأكثر */
  function btn(title, score, max, rid) {
    var pct = Math.round(score * 100 / max); if (pct < CERT.passPct) return "";
    /* عند النجاح تُفتح نافذة الشهادة تلقائيًا مرة واحدة لكل نتيجة */
    if (rid && !AUTO[rid]) { AUTO[rid] = 1; setTimeout(function () { open({ title: title, score: score, max: max, rid: rid }); }, 600); }
    return '<button class="more" style="width:100%;background:#B8893B;color:#fff;font-weight:700" data-cert="1" data-ct="' + String(title).replace(/"/g, "&quot;") + '" data-cs="' + score + '" data-cm="' + max + '" data-cr="' + (rid || "") + '">🎓 احصل على شهادة الاجتياز</button>';
  }
  window.OSHCert = { config: CERT, open: open, btn: btn, draw: draw, pdfBlob: pdfBlob };
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-cert]"); if (!b) return;
    open({ title: b.dataset.ct, score: +b.dataset.cs, max: +b.dataset.cm, rid: b.dataset.cr });
  });
})();
