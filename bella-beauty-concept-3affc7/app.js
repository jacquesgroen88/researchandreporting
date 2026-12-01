(function(){
  var B={
    seefront:{n:"Bella Beauty Seefront",wa:"27790757419",h:{0:[9,13],1:[9,17],2:[9,17],3:[9,17],4:[9,17],5:[9,17],6:[9,15]}},
    kleinbrak:{n:"Bella Beauty Klein Brak",wa:"27729814831",h:{1:[9,16],2:[9,17],3:[9,17],4:[9,17],5:[9,17],6:[9,13]}},
    langeberg:{n:"Bella Beauty Langeberg",wa:"27637768064",h:{1:[9,17],2:[9,17],3:[9,17],4:[9,17],5:[9,17],6:[9,14]}}
  };
  function sast(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date());var o={};p.forEach(function(x){o[x.type]=x.value});return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),t:(+o.hour%24)+(+o.minute)/60}}
  function paint(){var now=sast();document.querySelectorAll(".open[data-branch]").forEach(function(el){var h=B[el.dataset.branch].h[now.d];var open=h&&now.t>=h[0]&&now.t<h[1];el.className="open"+(open?"":" shut");el.innerHTML="<i></i>"+(open?"Open now, until "+h[1]+":00":"Closed now")});var tr=document.querySelector(".hrs tr[data-d=\""+now.d+"\"]");if(tr)tr.className="today"}
  paint();setInterval(paint,60000);
  var f=document.getElementById("bookform");if(!f)return;var pre=document.body.dataset.branch;if(pre)f.branch.value=pre;
  document.querySelectorAll("[data-voucher]").forEach(function(a){a.addEventListener("click",function(){f.service.value="Gift voucher"})});
  f.addEventListener("submit",function(e){e.preventDefault();var note=document.getElementById("formnote");
    if(!f.name.value.trim()||!f.branch.value){note.textContent="Please add your name and choose a salon.";note.style.color="#b3261e";return}
    var b=B[f.branch.value];var m="Hi "+b.n+", this is "+f.name.value.trim()+". I'd like to book: "+f.service.value+(f.when.value.trim()?", "+f.when.value.trim():"")+"."+(f.msg.value.trim()?" "+f.msg.value.trim():"");
    window.open("https://wa.me/"+b.wa+"?text="+encodeURIComponent(m),"_blank","noopener")});
})();
