/* قسم اللغة الإنجليزية: اختبار تحديد المستوى (20 سؤالًا، من A1 إلى C1).
   يعتمد على محرك الاختبارات الموجود في index.html دون تعديله. */
(function () {
  "use strict";
  if (typeof EXAMS === "undefined" || typeof PXN === "undefined" || typeof osxv !== "function") return;
  var EX = 9, QS = [{"t": "She ___ a teacher.", "o": ["is", "are", "am", "be"], "a": 0, "w": "الفاعل المفرد الغائب (she) يأخذ is.", "s": "A1 · قواعد"}, {"t": "What time ___ you get up every day?", "o": ["does", "are", "is", "do"], "a": 3, "w": "مع you في المضارع البسيط نستخدم do في السؤال.", "s": "A1 · قواعد"}, {"t": "There are two ___ in the garden.", "o": ["childrens", "child", "children", "childs"], "a": 2, "w": "جمع child شاذ: children.", "s": "A1 · مفردات"}, {"t": "I ___ to the cinema yesterday.", "o": ["going", "went", "go", "gone"], "a": 1, "w": "yesterday تدل على الماضي البسيط، وماضي go هو went.", "s": "A2 · قواعد"}, {"t": "This book is ___ than that one.", "o": ["more interesting", "most interesting", "interestinger", "interesting"], "a": 0, "w": "الصفات الطويلة تأخذ more في المقارنة.", "s": "A2 · قواعد"}, {"t": "If it rains tomorrow, we ___ at home.", "o": ["stay", "stayed", "would stay", "will stay"], "a": 3, "w": "الشرط الأول: if + مضارع بسيط، والجواب will + مصدر.", "s": "A2 · قواعد"}, {"t": "She has lived here ___ 2015.", "o": ["from", "during", "since", "for"], "a": 2, "w": "since مع نقطة بداية محددة في الزمن، وfor مع المدة.", "s": "A2 · قواعد"}, {"t": "I have never ___ sushi before.", "o": ["eating", "eaten", "eat", "ate"], "a": 1, "w": "المضارع التام: have + التصريف الثالث (eaten).", "s": "B1 · قواعد"}, {"t": "I wish I ___ more free time.", "o": ["had", "have", "would have", "having"], "a": 0, "w": "بعد wish للتعبير عن أمنية في الحاضر نستخدم الماضي البسيط.", "s": "B1 · قواعد"}, {"t": "The report ___ by the manager yesterday.", "o": ["wrote", "is written", "has written", "was written"], "a": 3, "w": "الفاعل لم يقم بالفعل بل وقع عليه الفعل، فنستخدم المبني للمجهول في الماضي.", "s": "B1 · قواعد"}, {"t": "You ___ smoke here. It is against the rules.", "o": ["needn't", "may", "mustn't", "don't have to"], "a": 2, "w": "mustn't تعني المنع، أما don't have to فتعني عدم الإلزام.", "s": "B1 · قواعد"}, {"t": "She is interested ___ learning Arabic.", "o": ["for", "in", "on", "at"], "a": 1, "w": "التركيب الصحيح: interested in.", "s": "B1 · حروف جر"}, {"t": "Had I known about the meeting, I ___ earlier.", "o": ["would have arrived", "would arrive", "will have arrived", "had arrived"], "a": 0, "w": "جملة شرط ثالث بقلب الترتيب: Had + فاعل + التصريف الثالث، والجواب would have + التصريف الثالث.", "s": "B2 · قواعد"}, {"t": "By the time we reached the station, the train ___.", "o": ["already left", "has already left", "was already leaving", "had already left"], "a": 3, "w": "حدثان في الماضي، والأسبق منهما يأخذ الماضي التام.", "s": "B2 · قواعد"}, {"t": "The company decided to ___ the project because of a lack of funding.", "o": ["call up", "call for", "call off", "call on"], "a": 2, "w": "call off تعني يلغي.", "s": "B2 · مفردات"}, {"t": "Despite ___ hard, he failed the exam.", "o": ["to study", "studying", "he studied", "of studying"], "a": 1, "w": "بعد despite يأتي اسم أو مصدر بصيغة -ing.", "s": "B2 · قواعد"}, {"t": "Not only ___ late, but he also forgot the documents.", "o": ["did he arrive", "he arrived", "he did arrive", "arrived he"], "a": 0, "w": "بعد Not only في بداية الجملة يُقلب الترتيب ونستخدم did.", "s": "B2 · قواعد"}, {"t": "The findings, ___ were published last year, have been challenged.", "o": ["that", "what", "whose", "which"], "a": 3, "w": "في الجملة الموصولة غير المحددة (بين فاصلتين) نستخدم which ولا نستخدم that.", "s": "C1 · قواعد"}, {"t": "Her argument was so ___ that nobody could refute it.", "o": ["vague", "trivial", "cogent", "flimsy"], "a": 2, "w": "cogent تعني مقنعاً ومحكماً، والبقية معانيها ضعيفة أو غامضة.", "s": "C1 · مفردات"}, {"t": "Seldom ___ such a remarkable performance.", "o": ["did I seen", "have I seen", "I have seen", "I saw"], "a": 1, "w": "بعد الظرف المنفي seldom في بداية الجملة يُقلب الترتيب: have I seen.", "s": "C1 · قواعد"}];
  var BANDS = [
    { max: 3,  level: "A1", ar: "مبتدئ", msg: "ابدأ من الأساسيات: الجمل البسيطة، والأفعال الشائعة، والمفردات اليومية." },
    { max: 7,  level: "A2", ar: "أساسي", msg: "تستطيع التعامل مع مواقف يومية بسيطة. قوِّ الأزمنة الأساسية وتوسّع في المفردات." },
    { max: 12, level: "B1", ar: "متوسط", msg: "أساسك جيد. ركّز على الأزمنة المركبة والمبني للمجهول وحروف الجر." },
    { max: 17, level: "B2", ar: "فوق المتوسط", msg: "مستواك مناسب للبدء في التحضير لاختبارات مثل IELTS وTOEFL. برامج التحضير ستُضاف قريبًا." },
    { max: 20, level: "C1", ar: "متقدم", msg: "مستواك متقدم. ينفعك التدرّب على الكتابة الأكاديمية والمفردات الدقيقة قبل أي اختبار رسمي." }
  ];
  function band(s) { for (var i = 0; i < BANDS.length; i++) if (s <= BANDS[i].max) return BANDS[i]; return BANDS[BANDS.length - 1]; }

  EXAMS[EX - 1] = QS;
  PXN[EX] = "اختبار تحديد مستوى اللغة الإنجليزية";
  if (typeof PXH !== "undefined") PXH[EX] = "20 سؤالًا";

  var style = document.createElement("style");
  style.textContent = ".lgb{flex:none;width:46px;height:46px;border-radius:50%;background:#0B2E7A;color:#FFC21A;font-weight:800;display:flex;align-items:center;justify-content:center}.lgn{font-size:.85rem;color:var(--mut,#566A8F);line-height:1.7}.lgc{text-align:center;padding:6px 0 10px;font-weight:700}.lgl{font-size:2.4rem;font-weight:800;color:#1257D6;line-height:1.2}";
  document.head.appendChild(style);

  function best() { return (typeof OSB !== "undefined" && OSB["x" + EX] != null) ? " · أفضل نتيجة " + OSB["x" + EX] + "%" : ""; }
  function banner() {
    return '<button class="pshb" data-lang="1"><span class="lgb">EN</span><span><b>اللغة الإنجليزية: اختبار تحديد المستوى</b><small>20 سؤالًا · اعرف مستواك من A1 إلى C1</small></span></button>';
  }
  function block() {
    return '<div class="count">اللغة الإنجليزية</div><button class="more" style="width:100%" data-ox="' + EX + '">اختبار تحديد المستوى · 20 سؤالًا' + best() + '</button>' +
      '<div class="note">اختبار تقريبي في القواعد والمفردات من أسئلة أصلية. لا يقيس الاستماع ولا المحادثة، وليس شهادة رسمية.</div>';
  }

  function result(el, z) {
    var N = z.l.length, b = band(z.s), h;
    if (!z._cl) { z._cl = 1; z._rid = window.oshCloudResult && oshCloudResult(PXN[EX], z.s, N); }
    h = '<div class="card"><div class="lgc"><div>' + PXN[EX] + '</div><div class="lgl" dir="ltr">' + b.level + '</div>' + b.ar + '<div class="lgn">النتيجة: ' + z.s + ' / ' + N + '</div></div><p>' + esc(b.msg) + '</p>' +
      '<p class="lgn">النتيجة تقريبية: اختبار قصير في القواعد والمفردات، ولا يقيس الاستماع والمحادثة.</p>';
    z.l.forEach(function (q, i) {
      var a = z.ans[i];
      if (a != null && q.o[a].c) return;
      var c = q.o.filter(function (o) { return o.c; })[0];
      h += '<div class="expl"><p dir="ltr" style="text-align:left"><b>' + (i + 1) + '.</b> ' + esc(q.t) + '</p><p dir="ltr" style="text-align:left">' + (a == null ? "—" : esc(q.o[a].t)) + '</p><p dir="ltr" style="text-align:left"><b>✓</b> ' + esc(c.t) + '</p><p>' + esc(q.w) + '</p><p class="ai">المستوى: <span dir="ltr">' + esc(q.s) + '</span></p></div>';
    });
    h += '<button class="more" style="width:100%" data-ox="' + EX + '">أعد الاختبار</button><button class="more" style="width:100%" data-oq="1">العودة إلى الاختبارات</button></div>';
    el.innerHTML = h;
  }

  var _osxv = osxv;
  osxv = function (el, z) {
    if (z && z.ex === EX && z.done) return result(el, z);
    _osxv(el, z);
    if (z && z.ex === EX) { var qs = el.querySelectorAll("p"); for (var i = 0; i < qs.length; i++) if (qs[i].style && qs[i].style.fontSize) { qs[i].setAttribute("dir", "ltr"); qs[i].style.textAlign = "left"; } el.querySelectorAll("button.opt").forEach(function (b) { b.setAttribute("dir", "ltr"); b.style.textAlign = "left"; }); }
  };
  var _osv = osv;
  osv = function (el) { _osv(el); if (!os.q) el.insertAdjacentHTML("afterbegin", block()); };
  var _hv = homeView;
  homeView = function () {
    var h = _hv(), k = ['<section class="crs"', '<div class="tiles">'];
    for (var i = 0; i < k.length; i++) if (h.indexOf(k[i]) >= 0) return h.replace(k[i], banner() + k[i]);
    return h + banner();
  };

  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest("[data-lang]")) return;
    tab = "os"; osExam(EX); reset(); pushNav(); window.scrollTo(0, 0);
  });
  try { if (typeof render === "function" && tab === "home") render(); } catch (e) {}
})();
