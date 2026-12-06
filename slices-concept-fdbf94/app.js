(function(){
// Hours from the Slices Google listing (SAST). Decimal hours: 11.5 = 11:30.
var H={0:null,1:[7,17],2:[7,17],3:[7,17],4:[7,17],5:[7,17],6:[8,11.5]};
var N=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function fmt(h){var m=Math.round((h%1)*60);return String(Math.floor(h)).padStart(2,"0")+":"+String(m).padStart(2,"0")}
function sast(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date());var o={};p.forEach(function(x){o[x.type]=x.value});return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),t:(+o.hour%24)+(+o.minute)/60}}
function next(n){for(var i=0;i<8;i++){var d=(n.d+i)%7,h=H[d];if(!h)continue;if(i===0&&n.t>=h[0])continue;return(i===0?"today":i===1?"tomorrow":N[d])+" at "+fmt(h[0])}return""}
function paint(){var n=sast(),h=H[n.d],op=h&&n.t>=h[0]&&n.t<h[1];
document.querySelectorAll(".open").forEach(function(e){e.className="open"+(op?"":" shut");e.innerHTML="<i></i>"+(op?"Open now, until "+fmt(h[1]):"Closed now, opens "+next(n))});
var tr=document.querySelector('.hrs tr[data-d="'+n.d+'"]');if(tr)tr.className="today"}
paint();setInterval(paint,60000);
// menu chips: highlight the section in view
var chips=document.querySelectorAll(".chips a");if(!chips.length||!("IntersectionObserver" in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){chips.forEach(function(c){var on=c.getAttribute("href")==="#"+e.target.id;c.classList.toggle("on",on);if(on&&c.scrollIntoView&&window.innerWidth<900)c.parentNode.scrollLeft=c.offsetLeft-20})}})},{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll(".mcat").forEach(function(s){io.observe(s)});
})();
