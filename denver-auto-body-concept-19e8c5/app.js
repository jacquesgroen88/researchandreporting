(function(){
var OPEN=window.OPEN||{},TO=window.MAILTO||"";
function sast(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),t:(+o.hour%24)+(+o.minute)/60}}
function hm(h){var H=Math.floor(h),M=Math.round((h-H)*60);return(H<10?"0":"")+H+":"+(M<10?"0":"")+M}
var DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function status(){var n=sast(),h=OPEN[n.d];if(h&&n.t>=h[0]&&n.t<h[1])return{open:true,txt:"Open now until "+hm(h[1])};
for(var i=0;i<8;i++){var d=(n.d+i)%7,x=OPEN[d];if(!x)continue;if(i===0&&n.t<x[0])return{open:false,txt:"Closed now, opens today at "+hm(x[0])};if(i>0)return{open:false,txt:"Closed now, opens "+(i===1?"tomorrow":DAYS[d])+" at "+hm(x[0])}}return{open:false,txt:"Closed now"}}
var s=status();document.querySelectorAll("[data-open]").forEach(function(e){e.classList.add("open");e.classList.toggle("shut",!s.open);e.innerHTML="<i></i>"+s.txt});
var today=sast().d;document.querySelectorAll(".hours tr").forEach(function(r){if(+r.dataset.day===today)r.classList.add("today")});
var mb=document.querySelector("[data-menu]"),mn=document.querySelector(".mnav");
if(mb&&mn)mb.addEventListener("click",function(){var o=mn.hidden;mn.hidden=!o;mb.setAttribute("aria-expanded",o?"true":"false")});
var q=new URLSearchParams(location.search),LABELS={accident:"Accident repairs",dents:"Dents and minor scratches",paint:"Paint and panel work",classic:"Classic car restoration"};
document.querySelectorAll("form.quote").forEach(function(f){
 if(q.get("kind")==="private"){var r=f.querySelector('input[value="Private quote"]');if(r)r.checked=true}
 if(q.get("service")&&LABELS[q.get("service")]&&f.damage&&!f.damage.value)f.damage.value=LABELS[q.get("service")]+": ";
 f.addEventListener("submit",function(e){e.preventDefault();var g=function(n){return f[n]?f[n].value.trim():""},bad=[];
  ["name","phone","vehicle"].forEach(function(n){var ok=!!g(n);if(f[n])f[n].classList.toggle("bad",!ok);if(!ok)bad.push(n)});
  var note=f.querySelector("[data-note]");
  if(bad.length){note.className="fnote err";note.textContent="Please add your name, phone number and vehicle.";f[bad[0]].focus();return}
  var kind=(f.querySelector('input[name="kind"]:checked')||{}).value||"Repair quote";
  var lines=["Hi Denver Auto Body,","","I would like a repair quote ("+kind.toLowerCase()+").","","Name: "+g("name"),"Phone: "+g("phone")];
  if(g("email"))lines.push("Email: "+g("email"));lines.push("Vehicle: "+g("vehicle"));
  if(g("insurer"))lines.push("Insurer: "+g("insurer"));if(g("claim"))lines.push("Claim number: "+g("claim"));
  lines.push("","Damage: "+(g("damage")||"(I will describe it on the phone)"),"","Photos of the damage: attached (if I have them).");
  location.href="mailto:"+TO+"?subject="+encodeURIComponent(kind+" request: "+g("vehicle"))+"&body="+encodeURIComponent(lines.join("\n"));
  note.className="fnote ok";note.textContent="Your email app should now be open with the message ready. Attach your photos and press send. No email app? Call 011 974 1177."});
});
})();
