(function(){
var TO=window.MAILTO||"",TEL=window.TEL||"";
var mb=document.querySelector("[data-menu]"),mn=document.querySelector(".mnav");
if(mb&&mn)mb.addEventListener("click",function(){var o=mn.hidden;mn.hidden=!o;mb.setAttribute("aria-expanded",o?"true":"false")});
var FAM={belt:"Belt conveyors",screw:"Screw conveyors",chain:"Chain conveyors",boiler:"Complete coal and ash handling plant",feeders:"Apron feeders"};
var q=new URLSearchParams(location.search),want=q.get("product");
document.querySelectorAll("form.rfq").forEach(function(f){
 if(want&&f.product){var w=FAM[want]||want;[].forEach.call(f.product.options,function(o){if(o.text.toLowerCase()===w.toLowerCase())f.product.value=o.text});
  if(want==="boiler"&&f.application)f.application.value="Boiler ash removal"}
 f.addEventListener("submit",function(e){e.preventDefault();var g=function(n){return f[n]&&f[n].value?String(f[n].value).trim():""},bad=[];
  ["company","name","phone"].forEach(function(n){var ok=!!g(n);if(f[n])f[n].classList.toggle("bad",!ok);if(!ok)bad.push(n)});
  var note=f.querySelector("[data-note]");
  if(bad.length){note.className="fnote err";note.textContent="Please add your company, your name and a phone number.";f[bad[0]].focus();return}
  var L=["Hi Conveyor and Steel Engineering,","","Please quote on the following.","","Company: "+g("company"),"Contact: "+g("name"),"Phone: "+g("phone")];
  if(g("email"))L.push("Email: "+g("email"));
  L.push("","Equipment: "+g("product"),"Application: "+g("application"));
  [["material","Material"],["capacity","Capacity or throughput"],["length","Length or centres"],["lift","Lift or incline"],["size","Belt width or size"],["site","Site location"],["timeline","Timeline"]].forEach(function(x){if(g(x[0]))L.push(x[1]+": "+g(x[0]))});
  if(f.install)L.push("Installation on site: "+(f.install.checked?"yes, please include":"no, supply only"));
  L.push("","Duty and notes: "+(g("notes")||"(I will explain on the phone)"),"","Drawings or photos: attached (if I have them).");
  location.href="mailto:"+TO+"?subject="+encodeURIComponent("RFQ: "+g("product")+" for "+g("company"))+"&body="+encodeURIComponent(L.join("\n"));
  note.className="fnote ok";note.textContent="Your email app should now be open with the request ready. Attach drawings or photos and press send. No email app? Call "+TEL+"."});
});
var grid=document.querySelector("[data-grid]");
document.querySelectorAll(".filters button").forEach(function(b){b.addEventListener("click",function(){
 document.querySelectorAll(".filters button").forEach(function(x){x.classList.toggle("on",x===b)});
 var c=b.dataset.f;grid.querySelectorAll(".gi").forEach(function(g){g.hidden=!(c==="all"||g.dataset.cat.split(" ").indexOf(c)>=0)})})});
var lb=document.querySelector("[data-lbox]");
if(lb&&lb.showModal){document.querySelectorAll("[data-lb]").forEach(function(b){b.addEventListener("click",function(){lb.querySelector("img").src=b.dataset.lb;lb.querySelector("img").alt=b.dataset.cap;lb.querySelector("p").textContent=b.dataset.cap;lb.showModal()})});
 lb.addEventListener("click",function(e){if(e.target===lb||e.target.hasAttribute("data-close"))lb.close()})}
else document.querySelectorAll("[data-lb]").forEach(function(b){b.addEventListener("click",function(){window.open(b.dataset.lb,"_blank")})});
})();
