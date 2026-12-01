(function(){
var H={0:null,1:[7,18],2:[7,18],3:[7,16],4:[7,18],5:[7,18],6:[7,13]};
function sast(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date());var o={};p.forEach(function(x){o[x.type]=x.value});return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),t:(+o.hour%24)+(+o.minute)/60}}
function paint(){var n=sast(),h=H[n.d],op=h&&n.t>=h[0]&&n.t<h[1];document.querySelectorAll(".open").forEach(function(e){e.className="open"+(op?"":" shut");e.innerHTML="<i></i>"+(op?"Open now, until "+h[1]+":00":"Closed now")});var tr=document.querySelector('.hrs tr[data-d="'+n.d+'"]');if(tr)tr.className="today"}
paint();setInterval(paint,60000);
var f=document.getElementById("bookform");if(!f)return;var pre=document.body.dataset.treatment;if(pre)f.service.value=pre;
f.addEventListener("submit",function(e){e.preventDefault();var note=document.getElementById("formnote");
if(!f.name.value.trim()){note.textContent="Please add your name.";note.style.color="#b3261e";return}
var m="Hi Sarienne, this is "+f.name.value.trim()+". I'd like to book: "+f.service.value+(f.when.value.trim()?", "+f.when.value.trim():"")+"."+(f.msg.value.trim()?" "+f.msg.value.trim():"");
window.open("https://wa.me/27847154132?text="+encodeURIComponent(m),"_blank","noopener")});
})();
