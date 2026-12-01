(function(){
var f=document.getElementById("bookform");if(!f)return;var pre=document.body.dataset.treatment;if(pre)f.service.value=pre;
f.addEventListener("submit",function(e){e.preventDefault();var note=document.getElementById("formnote");
if(!f.name.value.trim()){note.textContent="Please add your name.";note.style.color="#b3261e";return}
var m="Hi Simoné, this is "+f.name.value.trim()+". I'd like to book: "+f.service.value+(f.when.value.trim()?", "+f.when.value.trim():"")+"."+(f.msg.value.trim()?" "+f.msg.value.trim():"");
window.open("https://wa.me/27826517982?text="+encodeURIComponent(m),"_blank","noopener")});
})();
