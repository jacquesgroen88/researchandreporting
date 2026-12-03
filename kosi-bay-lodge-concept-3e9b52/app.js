(function(){
var NB="https://book.nightsbridge.com/15586",WA="27832624865";
function iso(d){return d.toISOString().slice(0,10)}
document.querySelectorAll("form.bk").forEach(function(f){
  var t=new Date();t.setDate(t.getDate()+14);var o=new Date(t);o.setDate(o.getDate()+2);
  if(f.ci&&!f.ci.value){f.ci.value=iso(t);f.co.value=iso(o);f.ci.min=iso(new Date())}
  f.addEventListener("submit",function(e){e.preventDefault();window.open(NB,"_blank","noopener")});
  var w=f.querySelector("[data-wa]");if(w)w.addEventListener("click",function(){var u=f.unit?f.unit.value:"";var m="Hi Kosi Bay Lodge, I'd like to check availability"+(u?" for "+u:"")+": "+(f.ci.value||"?")+" to "+(f.co.value||"?")+", "+f.g.value+".";window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(m),"_blank","noopener")});
});
document.querySelectorAll("[data-wa-unit]").forEach(function(a){a.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Hi Kosi Bay Lodge, I'd like to check availability for "+a.dataset.waUnit+". My dates are: ")});
})();
(function(){
var d=document.documentElement,nav=document.querySelector(".nav"),mbar=document.querySelector(".mbar");
function onScroll(){var y=window.scrollY||0;if(nav)nav.classList.toggle("scrolled",y>40);if(mbar)mbar.classList.toggle("on",y>320)}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
if(!("IntersectionObserver" in window))return;
var sel=["main section:not(.hero):not(.cta) .eyebrow","main section:not(.hero) h2","main section:not(.hero):not(.phero) .wrap>p","main section:not(.hero):not(.phero) .intro>div>p",".split>div>p",".ctas:not(.hero .ctas)",".facts>div",".unit",".tile",".q",".scores>div",".collage img",".food img",".uframe>*",".card",".faq details",".info>*",".alert",".map"];
var els=[];sel.forEach(function(s){try{document.querySelectorAll(s).forEach(function(e){if(els.indexOf(e)<0&&!e.closest(".hero,.phero"))els.push(e)})}catch(x){}});
d.classList.add("js");
els.forEach(function(e){e.classList.add("rv");if(e.tagName==="IMG")e.classList.add("img-rv");
  var p=e.parentElement,i=Array.prototype.indexOf.call(p.children,e);e.style.setProperty("--d",Math.min(i,6)*0.09+"s")});
var fired=false,io=new IntersectionObserver(function(en){fired=true;en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.08});
els.forEach(function(e){io.observe(e)});
setTimeout(function(){if(!fired)els.forEach(function(e){e.classList.add("in")})},1500);
})();
