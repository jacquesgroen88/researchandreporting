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
