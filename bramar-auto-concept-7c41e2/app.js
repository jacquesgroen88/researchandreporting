(function(){
var PRE=window.PRE||"",CARS=window.CARS||[],WA="27814918313";
function R(n){return "R "+n.toLocaleString("en-ZA").replace(/,/g," ")}
function pm(p){var P=p*0.8,r=0.13/12;return Math.round(P*r/(1-Math.pow(1+r,-72)))}
function km(k){return k>100?k.toLocaleString("en-ZA").replace(/,/g," ")+" km":"Ask us"}
function waLink(c){return "https://wa.me/"+WA+"?text="+encodeURIComponent("Hi Bramar Auto, I'm interested in the "+c.year+" "+c.make+" "+c.model+" at "+R(c.price)+" (ref "+c.id+"). Is it still available?")}
function card(c){var tag=c.year<1990?'<span class="tag gold">Classic</span>':(c.year>=2023?'<span class="tag">'+c.year+' model</span>':'');
return '<article class="car" data-id="'+c.id+'"><div class="ph"><img src="'+PRE+'img/cars/'+c.id+'.webp" alt="'+c.year+' '+c.make+' '+c.model+'" loading="lazy" width="640" height="480">'+tag+'</div><div class="bd"><span class="yr">'+c.year+' · '+c.make.toUpperCase()+'</span><h3>'+c.model+'</h3><div class="specs"><span>'+km(c.km)+'</span><span>'+(c.trans=="automatic"?"Automatic":"Manual")+'</span></div><div class="price"><b>'+R(c.price)+'</b><small>est. '+R(pm(c.price))+' pm*</small></div><div class="acts"><a class="btn wa sm" href="'+waLink(c)+'" target="_blank" rel="noopener">WhatsApp</a><button class="btn sm ghost" type="button" data-view="'+c.id+'" style="color:#0f172a">Details</button></div></div></article>'}
var grid=document.getElementById("grid");
var state={body:document.body.dataset.body||"",make:"",price:"",trans:"",q:"",sort:"price-desc"};
function render(){if(!grid)return;var list=CARS.filter(function(c){if(state.body&&c.body!=state.body)return false;if(state.make&&c.make!=state.make)return false;if(state.trans&&c.trans!=state.trans)return false;if(state.price){var p=state.price.split("-");if(c.price<+p[0]||c.price>+p[1])return false}if(state.q){var s=(c.year+" "+c.make+" "+c.model).toLowerCase();if(s.indexOf(state.q.toLowerCase())<0)return false}return true});
list.sort(function(a,b){return state.sort=="price-asc"?a.price-b.price:state.sort=="year-desc"?b.year-a.year:state.sort=="km-asc"?(a.km||9e9)-(b.km||9e9):b.price-a.price});
var lim=(!document.body.dataset.body&&!state.all&&!state.body&&!state.make&&!state.price&&!state.trans&&!state.q)?12:999;var mb=document.getElementById("more");if(mb)mb.hidden=list.length<=lim;if(mb)mb.querySelector("b").textContent=list.length;
grid.innerHTML=list.slice(0,lim).map(card).join("")||'<p class="muted">No vehicles match that search. <a href="#" data-reset>Clear filters</a> or WhatsApp us and we will find it for you.</p>';
var ct=document.getElementById("count");if(ct)ct.textContent=list.length+" vehicle"+(list.length==1?"":"s")+" in stock";
document.querySelectorAll(".chip[data-body]").forEach(function(b){b.classList.toggle("on",b.dataset.body==state.body)})}
var f=document.getElementById("finder");
if(f){var mk=f.make;Array.from(new Set(CARS.map(function(c){return c.make}))).sort().forEach(function(m){var o=document.createElement("option");o.textContent=m;mk.appendChild(o)});
f.addEventListener("input",function(){state.make=f.make.value;state.price=f.price.value;state.trans=f.trans.value;state.q=f.q.value;render()});
f.addEventListener("submit",function(e){e.preventDefault();render();document.getElementById("stock").scrollIntoView({behavior:"smooth"})})}
var so=document.getElementById("sort");if(so)so.addEventListener("change",function(){state.sort=so.value;render()});
document.addEventListener("click",function(e){if(e.target.closest("#more")){state.all=true;render();return}var c=e.target.closest(".chip[data-body]");if(c){state.body=c.dataset.body;render();return}
if(e.target.closest("[data-reset]")){e.preventDefault();state={body:"",make:"",price:"",trans:"",q:"",sort:state.sort};if(f)f.reset();render();return}
var v=e.target.closest("[data-view]");if(v){var car=CARS.filter(function(x){return x.id==v.dataset.view})[0];var d=document.getElementById("cardlg");
document.getElementById("dlgbody").innerHTML='<img class="dimg" src="'+PRE+'img/cars/'+car.id+'.webp" alt=""><div class="dbd"><span class="muted" style="font-weight:700;font-size:.8rem">'+car.year+' · '+car.make.toUpperCase()+' · REF '+car.id+'</span><h2 style="font-size:2rem;margin:0">'+car.model+'</h2><div class="specgrid"><div>Price<b>'+R(car.price)+'</b></div><div>Mileage<b>'+km(car.km)+'</b></div><div>Gearbox<b>'+(car.trans=="automatic"?"Auto":"Manual")+'</b></div></div><p class="muted" style="margin:4px 0">Estimated '+R(pm(car.price))+' pm over 72 months with a 20% deposit at 13%. Approved customers only. Price excludes licence, registration, documentation and delivery fees.</p><div class="ctas"><a class="btn wa" href="'+waLink(car)+'" target="_blank" rel="noopener">WhatsApp about this car</a><a class="btn" href="tel:+27119180839">Call 011 918 0839</a><a class="btn ghost" style="color:#0f172a" href="'+PRE+'finance/?price='+car.price+'">Work out finance</a></div></div>';d.showModal()}});
render();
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
