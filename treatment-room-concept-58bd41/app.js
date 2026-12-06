(function(){
var H={"0": null, "1": null, "2": [8, 17], "3": [8, 17], "4": [8, 17], "5": [8, 17], "6": [8, 15]};
function sast(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date());var o={};p.forEach(function(x){o[x.type]=x.value});return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),t:(+o.hour%24)+(+o.minute)/60}}
var N=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function next(n){for(var i=0;i<8;i++){var d=(n.d+i)%7,h=H[d];if(h&&(i>0||n.t<h[0]))return(i===0?"today":i===1?"tomorrow":N[d])+" at "+h[0]+":00"}return""}
function paint(){var n=sast(),h=H[n.d],op=h&&n.t>=h[0]&&n.t<h[1];document.querySelectorAll(".open").forEach(function(e){e.className="open"+(op?"":" shut");e.innerHTML="<i></i>"+(op?"Open now, until "+h[1]+":00":"Closed now, opens "+next(n))});var tr=document.querySelector('.hrs tr[data-d="'+n.d+'"]');if(tr)tr.className="today"}
paint();setInterval(paint,60000);
var f=document.getElementById("bookform");if(!f)return;
f.addEventListener("submit",function(e){e.preventDefault();var note=document.getElementById("formnote");
if(!f.name.value.trim()){note.textContent="Please add your name.";note.style.color="#b3261e";f.name.focus();return}
var m="Hi Hantie, this is "+f.name.value.trim()+". I'd like to book: "+f.service.value+(f.when.value.trim()?", "+f.when.value.trim():"")+"."+(f.msg.value.trim()?" "+f.msg.value.trim():"");
window.open("https://wa.me/27727256992?text="+encodeURIComponent(m),"_blank","noopener")});
})();
