(function(){
var OPEN=window.OPEN||{},WA=window.WA||"",TO=window.MAILTO||"";
function sast(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),t:(+o.hour%24)+(+o.minute)/60}}
function hm(h){var H=Math.floor(h),M=Math.round((h-H)*60);return(H<10?"0":"")+H+":"+(M<10?"0":"")+M}
var DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function status(){var n=sast(),h=OPEN[n.d];if(h&&n.t>=h[0]&&n.t<h[1])return{open:true,txt:"Open now until "+hm(h[1])};
for(var i=0;i<8;i++){var d=(n.d+i)%7,x=OPEN[d];if(!x)continue;if(i===0&&n.t<x[0])return{open:false,txt:"Closed now, opens today at "+hm(x[0])};if(i>0)return{open:false,txt:"Closed now, opens "+(i===1?"tomorrow":DAYS[d])+" at "+hm(x[0])}}return{open:false,txt:"Closed now"}}
var s=status();document.querySelectorAll("[data-open]").forEach(function(e){e.classList.add("open");e.classList.toggle("shut",!s.open);e.innerHTML="<i></i>"+s.txt});
var today=sast().d;document.querySelectorAll(".hours tr").forEach(function(r){if(+r.dataset.day===today)r.classList.add("today")});
var mb=document.querySelector("[data-menu]"),mn=document.querySelector(".mnav");
if(mb&&mn)mb.addEventListener("click",function(){var o=mn.hidden;mn.hidden=!o;mb.setAttribute("aria-expanded",o?"true":"false")});
var q=new URLSearchParams(location.search),RANGES={prestige:"Absosteel Prestige",absosteel:"Absosteel",aluminium:"Aluminium",wood:"Wood",aluzinc:"Aluzinc",custom:"Custom-made and commercial"};
document.querySelectorAll("form.quote").forEach(function(f){
 if(q.get("range")&&RANGES[q.get("range")]&&f.range){f.range.value=RANGES[q.get("range")];if(q.get("range")==="custom"&&f.size)f.size.value="Custom size"}
 if(q.get("kind")==="motor"){var r=f.querySelector('input[value="Motor"]');if(r)r.checked=true}
 var g=function(n){return f[n]?String(f[n].value).trim():""},note=f.querySelector("[data-note]");
 function compose(){var bad=[];["name","phone","area"].forEach(function(n){var ok=!!g(n);if(f[n])f[n].classList.toggle("bad",!ok);if(!ok)bad.push(n)});
  if(bad.length){note.className="fnote err";note.textContent="Please add your name, phone number and area.";f[bad[0]].focus();return null}
  var kind=(f.querySelector('input[name="kind"]:checked')||{}).value||"Quote";
  var L=["Hi Absolute Doors,","","I would like a quote: "+kind.toLowerCase()+".","","Name: "+g("name"),"Phone: "+g("phone"),"Area: "+g("area")];
  if(g("email"))L.push("Email: "+g("email"));
  if(kind!=="Repair or service"){L.push("Range: "+(g("range")||"Not sure yet"),"Size: "+g("size"),"Number of doors: "+g("qty"))}
  if(g("w")||g("h"))L.push("Opening: "+(g("w")||"?")+"mm wide x "+(g("h")||"?")+"mm high");
  if(g("msg"))L.push("","Notes: "+g("msg"));
  return{kind:kind,text:L.join("\n")}}
 f.addEventListener("submit",function(e){e.preventDefault();var m=compose();if(!m)return;
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(m.text),"_blank","noopener");
  note.className="fnote ok";note.textContent="WhatsApp should now be open with your message. Add photos of the garage and press send. No WhatsApp? Call 012 803 8348."});
 var eb=f.querySelector("[data-email]");if(eb)eb.addEventListener("click",function(){var m=compose();if(!m)return;
  location.href="mailto:"+TO+"?subject="+encodeURIComponent("Quote request: "+m.kind+", "+g("area"))+"&body="+encodeURIComponent(m.text);
  note.className="fnote ok";note.textContent="Your email app should now be open with the message ready to send."});
});
})();
