(function(){
var PRE=window.PRE||"",CARS=window.CARS||[],WA="27814918313";
function R(n){return "R "+n.toLocaleString("en-ZA").replace(/,/g," ")}
function pm(p){var P=p*0.8,r=0.13/12;return Math.round(P*r/(1-Math.pow(1+r,-72)))}
function km(k){return k>100?k.toLocaleString("en-ZA").replace(/,/g," ")+" km":"Ask us"}
function name(c){return c.year+" "+c.make+" "+c.model}
function waLink(c,extra){return "https://wa.me/"+WA+"?text="+encodeURIComponent("Hi Bramar Auto, I'm interested in the "+name(c)+" at "+R(c.price)+" (ref "+c.id+"). "+(extra||"Is it still available?"))}
var favs=[];try{favs=JSON.parse(localStorage.getItem("bramar_favs")||"[]")}catch(e){}
function saveFavs(){try{localStorage.setItem("bramar_favs",JSON.stringify(favs))}catch(e){}}
var HEART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>';
function card(c){var b=[];if(c.year<1990)b.push('<span class="b gold">Classic</span>');else if(c.year>=2023)b.push('<span class="b">'+c.year+' model</span>');if(c.km>100&&c.km<80000)b.push('<span class="b green">Low km</span>');
return '<article class="car reveal"><a class="ph" href="'+PRE+c.url+'"><img src="'+PRE+'img/cars/'+c.id+'.webp" alt="'+name(c)+'" loading="lazy" width="640" height="480"><div class="badges">'+b.join("")+'</div><button class="fav'+(favs.indexOf(c.id)>=0?" on":"")+'" type="button" data-fav="'+c.id+'" aria-label="Save '+name(c)+'">'+HEART+'</button></a><div class="bd"><span class="yr">'+c.year+' · '+c.make.toUpperCase()+'</span><h3>'+c.model+'</h3><div class="specs"><span>'+km(c.km)+'</span><span>'+(c.trans=="automatic"?"Automatic":"Manual")+'</span><span>Ref '+c.id+'</span></div><div class="price"><b>'+R(c.price)+'</b><span class="pm">'+R(pm(c.price))+' pm*</span></div><div class="acts"><a class="btn wa sm" href="'+waLink(c)+'" target="_blank" rel="noopener">WhatsApp</a><a class="btn sm line" href="'+PRE+c.url+'">View car</a></div></div></article>'}
var grid=document.getElementById("grid");
var state={body:document.body.dataset.body||"",make:"",price:"",trans:"",q:"",sort:"price-desc",all:false,fav:false};
function render(){if(!grid)return;var list=CARS.filter(function(c){if(state.fav&&favs.indexOf(c.id)<0)return false;if(state.body&&c.body!=state.body)return false;if(state.make&&c.make!=state.make)return false;if(state.trans&&c.trans!=state.trans)return false;if(state.price){var p=state.price.split("-");if(c.price<+p[0]||c.price>+p[1])return false}if(state.q){if(name(c).toLowerCase().indexOf(state.q.toLowerCase())<0)return false}return true});
list.sort(function(a,b){return state.sort=="price-asc"?a.price-b.price:state.sort=="year-desc"?b.year-a.year:state.sort=="km-asc"?(a.km>100?a.km:9e9)-(b.km>100?b.km:9e9):b.price-a.price});
var filtered=state.body||state.make||state.price||state.trans||state.q||state.fav;
var lim=(!document.body.dataset.body&&!state.all&&!filtered)?9:999;var mb=document.getElementById("more");if(mb){mb.hidden=list.length<=lim;mb.querySelector("b").textContent=list.length}
grid.innerHTML=list.slice(0,lim).map(card).join("")||'<p class="muted">No vehicles match. <a href="#" data-reset>Clear filters</a> or WhatsApp us and we will find it for you.</p>';
var fb=document.getElementById("fbtn");if(fb)fb.textContent=list.length?"Search "+list.length+" car"+(list.length==1?"":"s"):"No matches, try fewer filters";var ct=document.getElementById("count");if(ct)ct.textContent=list.length+" vehicle"+(list.length==1?"":"s")+(state.fav?" saved":" in stock");
document.querySelectorAll(".chip[data-body]").forEach(function(b){b.classList.toggle("on",!state.fav&&b.dataset.body==state.body)});
var fc=document.querySelector(".chip[data-favs]");if(fc){fc.classList.toggle("on",state.fav);fc.textContent="Saved ("+favs.length+")"}
reveal()}
function reveal(){var els=document.querySelectorAll(".reveal:not(.in)");if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{rootMargin:"0px 0px -40px 0px"});els.forEach(function(e){io.observe(e)});setTimeout(function(){els.forEach(function(e){e.classList.add("in")})},2500)}
var f=document.getElementById("finder");
if(f){Array.from(new Set(CARS.map(function(c){return c.make}))).sort().forEach(function(m){var o=document.createElement("option");o.textContent=m;f.make.appendChild(o)});
f.addEventListener("input",function(){state.make=f.make.value;state.price=f.price.value;if(f.body)state.body=f.body.value;state.all=!!f.body;state.trans=f.trans.value;state.q=f.q.value;render()});
f.addEventListener("submit",function(e){e.preventDefault();render();document.getElementById("stock").scrollIntoView({behavior:"smooth"})})}
var so=document.getElementById("sort");if(so)so.addEventListener("change",function(){state.sort=so.value;render()});
function openCar(id){var car=CARS.filter(function(x){return x.id==id})[0];if(!car)return;var d=document.getElementById("cardlg");
document.getElementById("dlgbody").innerHTML='<img class="dimg" src="'+PRE+'img/cars/'+car.id+'.webp" alt="'+name(car)+'"><div class="dbd"><span class="muted" style="font-weight:800;font-size:.78rem;letter-spacing:.06em">'+car.year+' · '+car.make.toUpperCase()+' · REF '+car.id+'</span><h2 style="font-size:1.8rem;margin:0">'+car.model+'</h2><div class="specgrid"><div>Price<b>'+R(car.price)+'</b></div><div>From<b>'+R(pm(car.price))+' pm*</b></div><div>Mileage<b>'+km(car.km)+'</b></div><div>Gearbox<b>'+(car.trans=="automatic"?"Auto":"Manual")+'</b></div></div><div class="ctas"><a class="btn wa" href="'+waLink(car)+'" target="_blank" rel="noopener">WhatsApp about this car</a><a class="btn line" href="tel:+27119180839">Call 011 918 0839</a><a class="btn line" href="'+PRE+'finance/?price='+car.price+'">Work out finance</a></div><form id="td"><b>Book a test drive</b><div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px"><label>Your name<input name="n" autocomplete="name"></label><label>Day and time<input name="w" placeholder="e.g. Saturday 10:00"></label></div><button class="btn" type="submit">Request test drive on WhatsApp</button></form><p class="muted" style="font-size:.78rem;margin:0">*Estimate over 72 months with 20% deposit at 13%, approved customers only. Price excludes licence, registration, documentation and delivery fees.</p></div>';
d.showModal();document.getElementById("td").addEventListener("submit",function(e){e.preventDefault();var t=e.target;window.open(waLink(car,"I'd like to book a test drive"+(t.w.value?" on "+t.w.value:"")+"."+(t.n.value?" My name is "+t.n.value+".":"")),"_blank","noopener")})}
document.addEventListener("click",function(e){
var fv=e.target.closest("[data-fav]");if(fv){e.preventDefault();e.stopPropagation();var id=fv.dataset.fav,i=favs.indexOf(id);if(i>=0)favs.splice(i,1);else favs.push(id);saveFavs();fv.classList.toggle("on",i<0);var fc=document.querySelector(".chip[data-favs]");if(fc)fc.textContent="Saved ("+favs.length+")";if(state.fav)render();return}
if(e.target.closest("#more")){state.all=true;render();return}
var c=e.target.closest(".chip[data-body]");if(c){state.fav=false;state.body=c.dataset.body;if(f&&f.body)f.body.value=state.body;render();return}
if(e.target.closest(".chip[data-favs]")){state.fav=!state.fav;render();return}
var q=e.target.closest(".qbtn[data-price]");if(q){if(f){f.price.value=q.dataset.price;state.price=q.dataset.price}render();document.getElementById("stock").scrollIntoView({behavior:"smooth"});return}
if(e.target.closest("[data-reset]")){e.preventDefault();state={body:document.body.dataset.body||"",make:"",price:"",trans:"",q:"",sort:state.sort,all:false,fav:false};if(f)f.reset();render();return}
var v=e.target.closest("[data-view]");if(v){var cv=CARS.filter(function(x){return x.id==v.dataset.view})[0];if(cv)location.href=PRE+cv.url}});
render();reveal();
document.querySelectorAll("[data-fav]").forEach(function(b){if(favs.indexOf(b.dataset.fav)>=0)b.classList.add("on")});
var gal=document.getElementById("gal");
if(gal){var n=+gal.dataset.n,id=gal.dataset.id,i=1,main=gal.querySelector(".gmain img"),ctr=gal.querySelector(".gctr"),th=gal.querySelectorAll(".gthumbs button"),lb=document.getElementById("lb"),lbi=lb.querySelector("img");
function show(k){i=(k-1+n)%n+1;main.removeAttribute("srcset");main.src=PRE+"img/g/"+id+"/"+i+".webp";lbi.src=main.src;ctr.textContent=i+" / "+n;th.forEach(function(t){t.classList.toggle("on",+t.dataset.i==i)});var a=gal.querySelector(".gthumbs .on");if(a)a.scrollIntoView({block:"nearest",inline:"nearest"})}
gal.addEventListener("click",function(e){var t=e.target.closest("[data-i]");if(t){show(+t.dataset.i);return}if(e.target.closest(".gprev")){show(i-1);return}if(e.target.closest(".gnext")){show(i+1);return}if(e.target.closest(".gfull,.gmain img")){lb.showModal()}});
lb.addEventListener("click",function(e){if(e.target.closest(".gprev")){show(i-1);return}if(e.target.closest(".gnext")){show(i+1);return}if(e.target==lb||e.target.closest(".x"))lb.close()});
document.addEventListener("keydown",function(e){if(e.key=="ArrowLeft")show(i-1);if(e.key=="ArrowRight")show(i+1)});
var sx=0;gal.querySelector(".gmain").addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});gal.querySelector(".gmain").addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)show(d<0?i+1:i-1)})}
var cc=document.getElementById("carcalc");
if(cc){function crun(){var p=+cc.dataset.price,dep=+cc.dep.value/100,n2=+cc.term.value,r=(+cc.rate.value||0)/1200,P=p*(1-dep),x=r?P*r/(1-Math.pow(1+r,-n2)):P/n2;document.getElementById("cpmt").textContent=R(Math.round(x));document.getElementById("cdep").textContent=R(Math.round(p*dep))+" deposit ("+cc.dep.value+"%)"}cc.addEventListener("input",crun);crun()}
var tdf=document.getElementById("tdf");
if(tdf)tdf.addEventListener("submit",function(e){e.preventDefault();var car=CARS.filter(function(x){return x.id==tdf.dataset.id})[0];window.open(waLink(car,"I'd like to book a test drive"+(tdf.w.value?" on "+tdf.w.value:"")+"."+(tdf.n.value?" My name is "+tdf.n.value+".":"")),"_blank","noopener")});
var sh=document.querySelector("[data-share]");
if(sh)sh.addEventListener("click",function(){var u=location.href.split("#")[0],t=document.title;if(navigator.share){navigator.share({title:t,url:u}).catch(function(){})}else{navigator.clipboard&&navigator.clipboard.writeText(u);sh.textContent="Link copied"}});
var calc=document.getElementById("calc");
if(calc){var qp=new URLSearchParams(location.search).get("price");if(qp)calc.price.value=qp;
function run(){var p=+calc.price.value||0,dep=(+calc.dep.value||0)/100,n=+calc.term.value,r=(+calc.rate.value||0)/1200,bal=+calc.bal.value/100||0;var P=p*(1-dep),fv=p*bal;var x=r?(P-fv/Math.pow(1+r,n))*r/(1-Math.pow(1+r,-n)):(P-fv)/n;document.getElementById("pmt").textContent=R(Math.max(0,Math.round(x)));document.getElementById("pmtnote").textContent="Over "+n+" months at "+calc.rate.value+"% with "+calc.dep.value+"% deposit"+(bal?" and "+calc.bal.value+"% balloon":"")+". Estimate only, approved customers."}
calc.addEventListener("input",run);run()}
var sell=document.getElementById("sell");
if(sell)sell.addEventListener("submit",function(e){e.preventDefault();var g=function(n){return sell[n].value.trim()};if(!g("name")||!g("car")){document.getElementById("sellnote").textContent="Please add your name and the car.";return}
window.open("https://wa.me/"+WA+"?text="+encodeURIComponent("Hi Bramar Auto, I'd like to sell my car. Name: "+g("name")+". Car: "+g("car")+". Mileage: "+(g("km")||"not given")+". Asking: "+(g("ask")||"open to offers")+". "+g("msg")),"_blank","noopener")});
var H={0:null,1:[8,17],2:[8,17],3:[8,17],4:[8,17],5:[8,17],6:[8,13]};
var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});
var d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),t=(+o.hour%24)+(+o.minute)/60,h=H[d],op=h&&t>=h[0]&&t<h[1];
document.querySelectorAll(".open").forEach(function(e){e.className="open"+(op?"":" shut");e.innerHTML="<i></i>"+(op?"Open now until "+h[1]+":00":"Closed now")});
})();
