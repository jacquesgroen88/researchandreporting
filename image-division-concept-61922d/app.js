(function(){
var H={"0": null, "1": [9, 16], "2": [9, 16], "3": [9, 16], "4": [9, 16], "5": [9, 16], "6": null};
function sast(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date());var o={};p.forEach(function(x){o[x.type]=x.value});return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),t:(+o.hour%24)+(+o.minute)/60}}
var N=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function next(n){for(var i=0;i<8;i++){var d=(n.d+i)%7,h=H[d];if(h&&(i>0||n.t<h[0]))return(i===0?"today":i===1?"tomorrow":N[d])+" at "+h[0]+":00"}return""}
function paint(){var n=sast(),h=H[n.d],op=h&&n.t>=h[0]&&n.t<h[1];document.querySelectorAll(".open").forEach(function(e){e.className="open"+(op?"":" shut");e.innerHTML="<i></i>"+(op?"Open now, until "+h[1]+":00":"Closed now, opens "+next(n))});var tr=document.querySelector('.hrs tr[data-d="'+n.d+'"]');if(tr)tr.className="today"}
paint();setInterval(paint,60000);
var f=document.getElementById("bookform");if(!f)return;
function msg(){var note=document.getElementById("formnote");
if(!f.name.value.trim()){note.textContent="Please add your name.";note.style.color="#b3261e";f.name.focus();return null}
return "Hi Nikki, this is "+f.name.value.trim()+". I'd like to book: "+f.service.value+(f.when.value.trim()?", "+f.when.value.trim():"")+"."+(f.msg.value.trim()?" "+f.msg.value.trim():"")}
f.addEventListener("submit",function(e){e.preventDefault();var m=msg();if(!m)return;
window.open("https://wa.me/27847766667?text="+encodeURIComponent(m),"_blank","noopener")});
var em=document.getElementById("emailbtn");if(em)em.addEventListener("click",function(){var m=msg();if(!m)return;
location.href="mailto:imagedivision@gmail.com?subject="+encodeURIComponent("Booking request: "+f.service.value)+"&body="+encodeURIComponent(m)});
})();
