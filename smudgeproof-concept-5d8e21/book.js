/* Smudgeproof Studio booking concept. Demo availability only: no booking or payment is made. */
(function(){
var GROUPS=[
 {k:"pmu",t:"Permanent makeup",s:[["Brows: microblading or soft shade",150],["Lips: lip blush",150],["Eyeliner",120],["Permanent makeup correction",150]]},
 {k:"laser",t:"Removals",s:[["Laser tattoo removal",60],["Laser PMU pigment removal",60],["Emergency saline pigment removal",90]]},
 {k:"laser",t:"Laser hair reduction",s:[["Laser hair reduction",60]]},
 {k:"skin",t:"Skin",s:[["Advanced skin and rejuvenation",75],["Dermaplaning",60],["Microneedling",75],["Skin hydration and LED light therapy",60]]},
 {k:"lashes",t:"Lashes and brows",s:[["Korean lash lift",75],["Brow lamination",60]]}
];
var MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
var DOW=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
var TODAY=new Date(2026,11,4); // concept date; live version uses the real date
var OPENS=new Date(2027,0,4);  // studio fully booked for the rest of 2026
var st={svc:null,dur:0,pmu:false,day:null,time:null,first:null};
var view=new Date(2026,11,1), minView=new Date(2026,11,1), maxView=new Date(2027,2,1);
var $=function(id){return document.getElementById(id)};

function rnd(seed){var x=Math.sin(seed)*10000;return x-Math.floor(x)}
function key(d){return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function pad(n){return(n<10?"0":"")+n}
function hm(m){return pad(Math.floor(m/60))+":"+pad(m%60)}
function nice(d){return DOW[d.getDay()]+" "+d.getDate()+" "+MONTHS[d.getMonth()]+" "+d.getFullYear()}

function slotsFor(d){
  if(d.getDay()===0||d<OPENS)return[];
  var close=d.getDay()===6?13*60:17*60,start=8*60,k=key(d),busy=[];
  var weeksOut=(d-OPENS)/6048e5, fullChance=weeksOut<2?.55:weeksOut<6?.3:.12;
  if(rnd(k)<fullChance)return[];
  for(var i=0;i<4;i++){if(rnd(k*7+i)<.62){var b=start+Math.floor(rnd(k*13+i)*((close-start)/30))*30;busy.push([b,b+90+Math.floor(rnd(k*3+i)*3)*30])}}
  var out=[];
  for(var t=start;t+st.dur<=close;t+=30){var clash=busy.some(function(r){return t<r[1]&&t+st.dur>r[0]});if(!clash)out.push(t)}
  return out.filter(function(t,i){return i%2===0||st.dur<=60});
}
function dayState(d){
  if(d.getDay()===0)return"closed";
  if(d<TODAY)return"past";
  return slotsFor(d).length?"open":"full";
}

function renderServices(){
  var q=(new URLSearchParams(location.search)).get("t"),h="";
  GROUPS.forEach(function(g){
    h+='<div class="grp" data-k="'+g.k+'"><p>'+g.t+'</p><div class="opts">';
    g.s.forEach(function(s){h+='<button type="button" class="opt" aria-pressed="false" data-svc="'+s[0]+'" data-dur="'+s[1]+'" data-pmu="'+(g.k==="pmu")+'">'+s[0]+'<small>'+(g.t==="Removals"?"Removal":g.t)+'</small></button>'});
    h+='</div></div>';
  });
  h+='<p class="muted" style="font-size:.9rem;margin:6px 0 0">Not sure which one you need? <a href="https://wa.me/27826517982?text=Hi%20Simon%C3%A9%2C%20I%27m%20not%20sure%20which%20treatment%20I%20need" target="_blank" rel="noopener">Ask Simoné on WhatsApp</a>.</p>';
  $("svc").innerHTML=h;
  if(q){var m=[].slice.call($("svc").querySelectorAll('.grp[data-k="'+q+'"]'));m.reverse().forEach(function(g){$("svc").insertBefore(g,$("svc").firstChild)})}
  $("svc").addEventListener("click",function(e){var b=e.target.closest(".opt");if(!b)return;
    $("svc").querySelectorAll(".opt").forEach(function(o){o.setAttribute("aria-pressed",o===b)});
    st.svc=b.dataset.svc;st.dur=+b.dataset.dur;st.pmu=b.dataset.pmu==="true";st.time=null;
    if(st.day&&!slotsFor(st.day).length)st.day=null;
    $("pmuq").hidden=!st.pmu;
    done(1,st.svc);open(2);renderCal();renderSlots();sum();
  });
}

function renderCal(){
  $("mon").textContent=MONTHS[view.getMonth()]+" "+view.getFullYear();
  $("prev").disabled=view<=minView;$("next").disabled=view>=maxView;
  var h=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(function(x){return'<span class="dow">'+x+'</span>'}).join("");
  var first=new Date(view.getFullYear(),view.getMonth(),1),lead=(first.getDay()+6)%7,n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
  for(var i=0;i<lead;i++)h+="<span></span>";
  for(var d=1;d<=n;d++){var dt=new Date(view.getFullYear(),view.getMonth(),d),s=dayState(dt),sel=st.day&&key(st.day)===key(dt);
    var lab=s==="open"?"":s==="full"?"Full":s==="closed"?"":"";
    h+='<button type="button" class="day '+s+'" data-d="'+key(dt)+'" aria-pressed="'+!!sel+'" '+(s==="open"||s==="full"?"":"disabled ")+'aria-label="'+nice(dt)+(s==="full"?", fully booked":s==="open"?", open":"")+'">'+d+(lab?"<i>"+lab+"</i>":"")+'</button>'}
  $("cal").innerHTML=h;
}
function renderSlots(){
  var w=$("slotwrap");
  if(!st.day){w.innerHTML='<p class="muted" style="margin:18px 0 0;font-size:.92rem">Choose a day to see open times. December is fully booked; the first open dates are in January.</p>';return}
  var sl=slotsFor(st.day);
  if(!sl.length){
    w.innerHTML='<div class="wait"><b>'+nice(st.day)+' is fully booked.</b> Join the waitlist and you get a message if a slot opens up on this day.<form id="wl" novalidate><div class="row"><label>Name<input name="n" autocomplete="name"></label><label>Mobile<input name="m" type="tel" autocomplete="tel"></label></div><button class="btn line" type="submit" style="margin-top:12px">Join the waitlist</button></form></div>';
    $("wl").addEventListener("submit",function(e){e.preventDefault();var f=e.target;if(!f.n.value.trim()||f.m.value.replace(/\D/g,"").length<9){f.querySelector("button").textContent="Add your name and mobile";return}
      w.querySelector(".wait").innerHTML="<b>You're on the waitlist for "+nice(st.day)+".</b> If a slot opens, you'll get a message with a link to book it first. (Demo: nothing was sent.)"});
    return}
  w.innerHTML='<p class="muted" style="margin:20px 0 0;font-size:.92rem">Open times on '+nice(st.day)+'</p><div class="slots">'+sl.map(function(t){return'<button type="button" class="slot" data-t="'+t+'" aria-pressed="'+(st.time===t)+'">'+hm(t)+'</button>'}).join("")+'</div>';
}

function done(n,txt){var p=$("p"+n);p.classList.add("done");p.classList.remove("off");$("pk"+n).textContent=txt}
function open(n){var p=$("p"+n);p.classList.remove("off","done");setTimeout(function(){p.scrollIntoView({behavior:"smooth",block:"start"})},60)}
function sum(){
  $("s-t").textContent=st.svc||"Not chosen yet";
  $("s-d").textContent=st.day?nice(st.day):"Not chosen yet";
  $("s-h").textContent=st.time!==null?hm(st.time):"Not chosen yet";
  $("pay").disabled=!(st.svc&&st.day&&st.time!==null);
}

$("prev").onclick=function(){view=new Date(view.getFullYear(),view.getMonth()-1,1);renderCal()};
$("next").onclick=function(){view=new Date(view.getFullYear(),view.getMonth()+1,1);renderCal()};
$("cal").addEventListener("click",function(e){var b=e.target.closest(".day");if(!b||b.disabled)return;
  var k=+b.dataset.d;st.day=new Date(Math.floor(k/10000),Math.floor(k/100)%100-1,k%100);st.time=null;renderCal();renderSlots();sum()});
$("slotwrap").addEventListener("click",function(e){var b=e.target.closest(".slot");if(!b)return;
  st.time=+b.dataset.t;renderSlots();done(2,nice(st.day)+" at "+hm(st.time));open(3);sum()});
document.querySelectorAll(".chg").forEach(function(b){b.onclick=function(){var n=+b.dataset.go;$("p"+n).classList.remove("done");if(n===1){$("p2").classList.add("off");$("p2").classList.remove("done")}if(n<=2){$("p3").classList.add("off")}}});
$("first").addEventListener("click",function(e){var b=e.target.closest(".opt");if(!b)return;st.first=b.dataset.v;this.querySelectorAll(".opt").forEach(function(o){o.setAttribute("aria-pressed",o===b)})});

$("pay").onclick=function(){
  var f=$("det"),err=$("err"),miss=[];
  if(!f.name.value.trim())miss.push("your name");
  if(f.tel.value.replace(/\D/g,"").length<9)miss.push("a mobile number");
  if(!/^\S+@\S+\.\S+$/.test(f.email.value))miss.push("an email address");
  if(!st.first)miss.push("whether it's your first visit");
  if(st.pmu&&!f.prior.value)miss.push("whether you've had permanent makeup there before");
  if(!f.agree.checked)miss.push("a tick on the deposit box");
  if(miss.length){err.hidden=false;err.textContent="Please add "+miss.join(", ")+".";$("p3").scrollIntoView({behavior:"smooth",block:"start"});return}
  err.hidden=true;confirmBooking(f.name.value.trim().split(" ")[0]);
};

function confirmBooking(name){
  var ref="SP-"+(1000+Math.floor(Math.random()*9000)),s=st.day,start=new Date(s.getFullYear(),s.getMonth(),s.getDate(),Math.floor(st.time/60),st.time%60),end=new Date(start.getTime()+st.dur*6e4);
  function ics(d){return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+"T"+pad(d.getHours())+pad(d.getMinutes())+"00"}
  var cal=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Smudgeproof Studio//Booking//EN","BEGIN:VEVENT","UID:"+ref+"@smudgeproof","DTSTAMP:"+ics(new Date()),"DTSTART;TZID=Africa/Johannesburg:"+ics(start),"DTEND;TZID=Africa/Johannesburg:"+ics(end),"SUMMARY:"+st.svc+" at Smudgeproof Studio","LOCATION:Suite 6\\, 29 Geringer Street\\, Del Judor\\, Witbank","END:VEVENT","END:VCALENDAR"].join("\r\n");
  var url=URL.createObjectURL(new Blob([cal],{type:"text/calendar"}));
  $("flow").innerHTML='<section class="panel ok"><div class="tick">✓</div><p class="eyebrow">Booking '+ref+'</p><h2 style="justify-content:center;font-size:1.6rem">You\'re booked, '+name.replace(/[<>&"]/g,"")+'</h2><p class="muted" style="max-width:30em;margin:0 auto">'+st.svc+'<br>'+nice(s)+' at '+hm(st.time)+'<br>Suite 6, 29 Geringer Street, Del Judor, Witbank</p><p class="muted" style="font-size:.9rem;max-width:32em;margin:18px auto 0">Your confirmation and aftercare notes go to your email, and you get a WhatsApp reminder the day before.</p><div class="ctas"><a class="btn" href="'+url+'" download="smudgeproof-'+ref+'.ics">Add to calendar</a><a class="btn line" href="../">Back to the site</a></div><p class="demo" style="margin:26px auto 0">Concept demo: no booking was made and no payment was taken.</p></section>';
  $("pay").disabled=true;$("pay").textContent="Deposit paid";
  $("flow").scrollIntoView({behavior:"smooth",block:"start"});
}

renderServices();renderCal();renderSlots();sum();
})();
