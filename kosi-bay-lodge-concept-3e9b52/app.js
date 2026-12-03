/* Kosi Bay Lodge concept v2 */
(function(){
var NB="https://book.nightsbridge.com/15586",WA="27832624865",D=document,K="kbl-dates";
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function iso(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(x<10?"0":"")+x}
function parse(s){var p=(s||"").split("-");return p.length===3?new Date(+p[0],p[1]-1,+p[2]):null}
function nice(s){var d=parse(s);return d?d.getDate()+" "+MON[d.getMonth()]+" "+d.getFullYear():"?"}
var st={};try{st=JSON.parse(sessionStorage.getItem(K))||{}}catch(e){}
function save(){try{sessionStorage.setItem(K,JSON.stringify(st))}catch(e){}}
function valid(){var a=parse(st.ci),b=parse(st.co);return a&&b&&b>a}
function nbUrl(rtid){var u=NB,q=[];if(valid()){q.push("startdate="+st.ci,"enddate="+st.co)}if(rtid)q.push("rtid="+rtid);return q.length?u+"?"+q.join("&"):u}
function waText(unit){var m="Hi Kosi Bay Lodge, I'd like to book"+(unit?" "+unit:"")+".";if(valid())m+=" Dates: "+nice(st.ci)+" to "+nice(st.co)+(st.g?", "+st.g:"")+".";return "https://wa.me/"+WA+"?text="+encodeURIComponent(m)}
function sync(){
  D.querySelectorAll('a[href^="'+NB+'"]').forEach(function(a){a.href=nbUrl(a.getAttribute("data-rtid"))});
  D.querySelectorAll('a[href*="wa.me/'+WA+'"]').forEach(function(a){a.href=waText(a.getAttribute("data-unit")||a.getAttribute("data-wa-unit"))});
}
D.querySelectorAll("form.bk").forEach(function(f){
  var t=new Date();t.setDate(t.getDate()+14);var o=new Date(t);o.setDate(o.getDate()+2);
  var today=iso(new Date());
  if(!st.ci||st.ci<today){st.ci=iso(t);st.co=iso(o)}if(!valid()){var c2=parse(st.ci);c2.setDate(c2.getDate()+2);st.co=iso(c2)}
  f.ci.value=st.ci;f.co.value=st.co;f.ci.min=today;f.co.min=iso(new Date(parse(st.ci).getTime()+864e5));
  if(st.g&&f.g)f.g.value=st.g;
  var err=f.querySelector(".err");
  function check(){var ok=f.co.value>f.ci.value;f.co.classList.toggle("bad",!ok);if(err)err.classList.toggle("on",!ok);return ok}
  f.ci.addEventListener("change",function(){
    var a=parse(f.ci.value);if(!a)return;var n=new Date(a);n.setDate(n.getDate()+1);f.co.min=iso(n);
    if(!(f.co.value>f.ci.value)){var c=new Date(a);c.setDate(c.getDate()+2);f.co.value=iso(c)}
    st.ci=f.ci.value;st.co=f.co.value;save();check();sync()});
  f.co.addEventListener("change",function(){if(check()){st.co=f.co.value;save();sync()}});
  if(f.g)f.g.addEventListener("change",function(){st.g=f.g.value;save();sync()});
  f.addEventListener("submit",function(e){e.preventDefault();if(!check()){f.co.focus();return}st.ci=f.ci.value;st.co=f.co.value;save();sync();
    var u=f.unit&&f.unit.value?f.unit.selectedOptions[0].getAttribute("data-rtid"):null;window.open(nbUrl(u),"_blank","noopener")});
  var w=f.querySelector("[data-wa]");if(w)w.addEventListener("click",function(){st.ci=f.ci.value;st.co=f.co.value;var u=f.unit?f.unit.value:"";window.open(waText(u),"_blank","noopener")});
});
D.querySelectorAll('a[href="#book"]').forEach(function(a){a.addEventListener("click",function(){setTimeout(function(){var i=D.querySelector("#book input");if(i)i.focus({preventScroll:true})},500)})});
sync();
})();

(function(){
var D=document,W=window,nav=D.querySelector(".nav"),mbar=D.querySelector(".mbar");
var reduce=W.matchMedia&&W.matchMedia("(prefers-reduced-motion: reduce)").matches;
var small=W.innerWidth<760;
function src(el){return (small&&el.getAttribute("data-m"))||el.getAttribute("data-src")}
/* lazy backgrounds */
var bgs=[].slice.call(D.querySelectorAll(".bleed .bg,.cta .bg,.night .bg"));
function loadBg(el){if(!el.style.backgroundImage&&el.getAttribute("data-src"))el.style.backgroundImage="url("+src(el)+")"}

/* hero slideshow */
var sl=[].slice.call(D.querySelectorAll(".slides i")),dots=[].slice.call(D.querySelectorAll(".dots b")),cap=D.querySelector(".capt"),cur=0;
if(sl.length){sl[0].style.backgroundImage="url("+src(sl[0])+")";if(small&&cap&&sl[0].getAttribute("data-capm"))cap.textContent=sl[0].getAttribute("data-capm");
  if(!reduce&&sl.length>1){
    W.addEventListener("load",function(){sl.slice(1).forEach(function(s){var im=new Image();im.src=src(s);s.style.backgroundImage="url("+src(s)+")"})});
    setInterval(function(){if(D.hidden)return;sl[cur].classList.remove("on");if(dots[cur])dots[cur].classList.remove("on");cur=(cur+1)%sl.length;sl[cur].classList.add("on");
      if(dots[cur]){dots[cur].classList.remove("on");void dots[cur].offsetWidth;dots[cur].classList.add("on")}
      if(cap){cap.style.opacity=0;setTimeout(function(){cap.textContent=(small&&sl[cur].getAttribute("data-capm"))||sl[cur].getAttribute("data-cap")||"";cap.style.opacity=1},400)}},6500);
  }}

/* nav + mobile bar: bar only when no booking form / CTA / footer is on screen */
var block=[].slice.call(D.querySelectorAll(".booker,.cta,footer,.phero")),vis=new Set();
function onScroll(){var y=W.scrollY||0;if(nav)nav.classList.toggle("scrolled",y>40);
  if(mbar)mbar.classList.toggle("on",y>W.innerHeight*.5&&vis.size===0)}
if("IntersectionObserver" in W&&block.length){var bo=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting)vis.add(x.target);else vis.delete(x.target)});onScroll()});block.forEach(function(b){bo.observe(b)})}
W.addEventListener("scroll",onScroll,{passive:true});onScroll();

/* parallax on photo bands */
var par=[].slice.call(D.querySelectorAll(".bleed .bg,.cta .bg")),tick=false;
function px(){tick=false;var h=W.innerHeight;par.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var p=(r.top+r.height/2-h/2)/h;el.style.transform="translate3d(0,"+(p*-9)+"%,0)"})}
if(!reduce&&par.length){W.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(px)}},{passive:true});px()}

/* room strip arrows */
D.querySelectorAll(".strip-nav button").forEach(function(b){b.addEventListener("click",function(){var s=b.closest(".strip-wrap").querySelector(".strip");s.scrollBy({left:(+b.getAttribute("data-dir"))*(s.firstElementChild.offsetWidth+22),behavior:"smooth"})})});

/* review dots */
var qs=D.querySelector(".quotes"),qd=[].slice.call(D.querySelectorAll(".qdots b"));
if(qs&&qd.length)qs.addEventListener("scroll",function(){var w=qs.firstElementChild.offsetWidth+16,i=Math.round(qs.scrollLeft/w);qd.forEach(function(d,j){d.classList.toggle("on",j===Math.min(i,qd.length-1))})},{passive:true});

/* reveals */
var auto=D.querySelectorAll("main section:not(.hero):not(.night):not(.cta):not(.bleed) h2,main section:not(.hero) .head .lede,.uframe>*,.card,.faq details,.info>*,.alert,.split>div,.food img,.q,.strip>*");
auto.forEach(function(e){if(!e.closest(".hero,.phero")&&!e.classList.contains("wipe"))e.classList.add("rv")});
var els=[].slice.call(D.querySelectorAll(".rv,.night"));
/* clip-path hides an element from IntersectionObserver, so watch the wipe's parent instead */
D.querySelectorAll(".wipe").forEach(function(w){var p=w.parentElement;if(els.indexOf(p)<0){p.setAttribute("data-wp","");els.push(p)}});
function show(e){e.classList.add("in");if(e.hasAttribute("data-wp"))[].forEach.call(e.children,function(c){if(c.classList.contains("wipe"))c.classList.add("in")});if(e.classList.contains("night")){var b=e.querySelector(".bg");if(b)loadBg(b)}}
if(!("IntersectionObserver" in W)){els.forEach(show);bgs.forEach(loadBg);return}
var fired=false,io=new IntersectionObserver(function(en){fired=true;en.forEach(function(x){if(x.isIntersecting){show(x.target);io.unobserve(x.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.06});
els.forEach(function(e){io.observe(e)});
var bio=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){loadBg(x.target);bio.unobserve(x.target)}})},{rootMargin:"600px 0px"});
bgs.forEach(function(b){bio.observe(b)});
setTimeout(function(){if(!fired){els.forEach(show);bgs.forEach(loadBg)}},1500);
})();
