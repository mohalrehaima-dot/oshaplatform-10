/* تقرير الامتثال في صفحة واحدة: صورة PNG أو PDF */
window.OSHReport=(function(){
  var W=1240,H=1754,F='"IBM Plex Sans Arabic",Tahoma,sans-serif';
  function img(src){return new Promise(function(ok){if(!src)return ok(null);var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=src})}
  function fit(c,i,x,y,w,h){if(!i)return;var s=Math.min(w/i.width,h/i.height);c.drawImage(i,x+(w-i.width*s)/2,y+(h-i.height*s)/2,i.width*s,i.height*s)}
  function txt(c,t,x,y,size,color,weight,max,align){c.font=(weight||400)+" "+size+"px "+F;c.fillStyle=color||"#17243a";c.textAlign=align||"right";c.direction="rtl";c.fillText(t,x,y,max)}
  function draw(cv,o){
    var fonts=document.fonts?Promise.all([400,700].map(function(w){return document.fonts.load(w+" 30px 'IBM Plex Sans Arabic'","تقرير A1")})):0;
    return Promise.all([img("shield.webp"),img(o.logo),fonts]).then(function(r){
      cv.width=W;cv.height=H;var c=cv.getContext("2d");
      c.fillStyle="#fff";c.fillRect(0,0,W,H);c.fillStyle="#0b2a6b";c.fillRect(0,0,W,16);
      fit(c,r[0],W-220,45,150,150);fit(c,r[1],70,45,260,150);
      txt(c,"تقرير الامتثال للسلامة المهنية",W/2,115,42,"#0b2a6b",700,660,"center");
      txt(c,"منصة الدرع الذكي",W/2,170,28,"#5b6b82",400,600,"center");
      c.fillStyle="#f4f7fb";c.fillRect(70,230,W-140,250);
      txt(c,"الموقع: "+o.site,W-100,295,34,0,700,700);
      txt(c,"التاريخ: "+new Date().toLocaleDateString("en-GB"),W-100,350,28);
      txt(c,"المشرف: "+(o.supervisor||"—"),W-100,400,28,0,400,700);
      txt(c,"مطبق "+o.n.yes+" · جزئي "+o.n.part+" · غير مطبق "+o.n.no+" · لا ينطبق "+o.n.na,W-100,450,28,0,400,760);
      txt(c,o.pct+"%",250,385,100,o.pct>=80?"#0B6B39":o.pct>=50?"#9a6700":"#b42318",700,300,"center");
      txt(c,"نسبة الامتثال",250,440,28,"#5b6b82",400,300,"center");
      txt(c,"ملخص الإجراءات المطلوبة",W-70,545,34,"#0b2a6b",700);
      if(!o.items.length)txt(c,"لا توجد إجراءات على البنود المجابة.",W-70,605,28);
      o.items.forEach(function(it,i){var y=600+i*70;
        txt(c,(i+1)+". "+it.t+(it.high?" (أولوية عالية)":""),W-70,y,26,it.high?"#b42318":0,700,W-140);
        txt(c,"الإجراء: "+(it.action||"لم يحدد"),W-110,y+32,22,"#5b6b82",400,W-200)});
      var q=qrcode(0,"M");q.addData(o.url);q.make();var n=q.getModuleCount(),m=Math.floor(200/n),x0=80,y0=1470;
      c.fillStyle="#000";for(var a=0;a<n;a++)for(var b=0;b<n;b++)if(q.isDark(a,b))c.fillRect(x0+b*m,y0+a*m,m,m);
      txt(c,"رمز التحقق: "+o.code,W-70,1550,32,"#0b2a6b",700);
      txt(c,"امسح رمز QR للتأكد من تسجيل الموقع والنسبة والتاريخ.",W-70,1600,24);
      txt(c,"فحص ذاتي استرشادي، وليس تفتيشًا رسميًا ولا شهادة اعتماد.",W-70,1645,22,"#5b6b82");
    });
  }
  function save(blob,name){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},30000)}
  function png(cv,name){cv.toBlob(function(b){save(b,name+".png")})}
  function pdf(cv,name){
    var bin=atob(cv.toDataURL("image/jpeg",.92).split(",")[1]),parts=[],off=[],len=0;
    function add(s){var u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;parts.push(u);len+=u.length}
    function obj(n,body){off[n]=len;add(n+" 0 obj\n"+body+"\nendobj\n")}
    var draw="q 595 0 0 842 0 0 cm /I Do Q";
    add("%PDF-1.4\n");
    obj(1,"<</Type/Catalog/Pages 2 0 R>>");obj(2,"<</Type/Pages/Kids[3 0 R]/Count 1>>");
    obj(3,"<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>");
    obj(4,"<</Type/XObject/Subtype/Image/Width "+cv.width+"/Height "+cv.height+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+bin.length+">>\nstream\n"+bin+"\nendstream");
    obj(5,"<</Length "+draw.length+">>\nstream\n"+draw+"\nendstream");
    var x=len,t="xref\n0 6\n0000000000 65535 f \n";for(var i=1;i<6;i++)t+=String(off[i]).padStart(10,"0")+" 00000 n \n";
    add(t+"trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n"+x+"\n%%EOF");
    save(new Blob(parts,{type:"application/pdf"}),name+".pdf");
  }
  return{draw:draw,png:png,pdf:pdf};
})();
