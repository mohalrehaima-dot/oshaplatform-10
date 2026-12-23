/* شريط تنقل موحد وانتقال سلس بين الصفحات */
(function(){
  var pages=[["index.html","الرئيسية"],["about.html","من نحن"],["register.html","التسجيل"],["compliance.html","لوحة الامتثال"],["institution.html","بوابة المعاهد"]];
  var here=(location.pathname.split("/").pop()||"index").replace(".html","");
  var st=document.createElement("style");
  st.textContent="@view-transition{navigation:auto}.oshnav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:10px;background:#0b2a6b;direction:rtl}.oshnav a{color:#fff;text-decoration:none;font-weight:700;padding:7px 14px;border-radius:20px}.oshnav a[aria-current]{background:#ffcf2e;color:#0b2a6b}@media print{.oshnav{display:none}}";
  document.head.appendChild(st);
  var n=document.createElement("nav");n.className="oshnav";
  pages.forEach(function(p){var a=document.createElement("a");a.href=p[0];a.textContent=p[1];if(p[0].replace(".html","")===here)a.setAttribute("aria-current","page");n.appendChild(a)});
  document.body.insertBefore(n,document.body.firstChild);
})();
