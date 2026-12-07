(function(){
var H={"1": [[7.5, 18]], "2": [[7.5, 18]], "3": [[7.5, 18]], "4": [[7.5, 18]], "5": [[7.5, 18]], "6": [[9, 13.5]], "0": []};
function f(h){var x=Math.floor(h),m=Math.round((h-x)*60);return (x<10?"0":"")+x+":"+(m<10?"0":"")+m}
function now(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),t:(+o.hour%24)+(+o.minute)/60}}
function nextOpen(n){for(var i=0;i<8;i++){var d=(n.d+i)%7,s=H[d]||[];for(var j=0;j<s.length;j++){if(i>0||s[j][0]>n.t){var dn=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d];return (i===0?"today":(i===1?"tomorrow":dn))+" at "+f(s[j][0])}}}return ""}
function paint(){var n=now(),s=H[n.d]||[],cur=null;s.forEach(function(r){if(n.t>=r[0]&&n.t<r[1])cur=r});
document.querySelectorAll(".open").forEach(function(e){e.className="open"+(cur?"":" shut");e.innerHTML="<i></i>"+(cur?"Open now, until "+f(cur[1]):"Closed now, opens "+nextOpen(n))});
document.querySelectorAll('.hrs tr[data-d="'+n.d+'"]').forEach(function(t){t.className="today"})}
paint();setInterval(paint,60000);
var F=document.getElementById("enqform");
if(F){F.addEventListener("submit",function(ev){ev.preventDefault();var d=new FormData(F),how=(ev.submitter&&ev.submitter.value)||"wa";
var body="Name: "+d.get("name")+"\nPhone: "+d.get("phone")+"\nAnimal: "+d.get("pet")+"\nAbout: "+d.get("topic")+"\n\n"+d.get("msg");
if(how==="mail"){location.href="mailto:"+F.dataset.email+"?subject="+encodeURIComponent(d.get("topic")+" ("+d.get("pet")+")")+"&body="+encodeURIComponent(body)}
else{window.open("https://wa.me/"+F.dataset.wa+"?text="+encodeURIComponent("Hi Witbank Vet\n\n"+body),"_blank","noopener")}})}
})();
