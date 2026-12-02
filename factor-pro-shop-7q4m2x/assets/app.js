/* Factor Pro concept store: cart, search, filters, quick order, checkout, AI WhatsApp agent. No backend: state lives in localStorage. */
(function(){
const ROOT=document.body.dataset.root||'./';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('fp_'+k))??d}catch(e){return d}},set:(k,v)=>localStorage.setItem('fp_'+k,JSON.stringify(v))};
let VAT=LS.get('vat','ex'),BR=LS.get('branch','vg');
const WA='27834199008';
const fmt=n=>'R '+n.toLocaleString('en-ZA',{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/,/g,' ').replace('.',',').replace(/ (\d{2})$/,',$1');
const money=n=>{const v=VAT==='inc'?n*1.15:n;return 'R '+v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,' ')};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC={check:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'};
let DB=null,SKU={};
const IMG=p=>p.ph?ROOT+'img/ph/'+p.ph:ROOT+'img/p/'+p.a+'.svg';
const ready=fetch(ROOT+'products.json').then(r=>r.json()).then(d=>{DB=d;d.p.forEach(p=>p.v.forEach(v=>SKU[v.s]={p,v}));return d});

/* ---------- prices + toggles ---------- */
function paintPrices(){$$('[data-p]').forEach(e=>{e.textContent=money(+e.dataset.p)});$$('[data-vatl]').forEach(e=>e.textContent=VAT==='inc'?'incl. VAT':'excl. VAT');$$('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.vat===VAT))}
$$('.seg button').forEach(b=>b.onclick=()=>{VAT=b.dataset.vat;LS.set('vat',VAT);paintPrices();renderCart();document.dispatchEvent(new Event('fp:vat'))});
const brSel=$('#branch');if(brSel){brSel.value=BR;brSel.onchange=()=>{BR=brSel.value;LS.set('branch',BR);paintStock();document.dispatchEvent(new Event('fp:branch'))}}
function paintStock(){$$('[data-vg]').forEach(e=>{if(e.closest('.vt'))return;const q=+(BR==='vg'?e.dataset.vg:e.dataset.sc),o=+(BR==='vg'?e.dataset.sc:e.dataset.vg),bn=BR==='vg'?'Vereeniging':'Secunda',on=BR==='vg'?'Secunda':'Vereeniging';
 if(!e.classList.contains('pstock'))return;
 if(q>0){e.className='pstock';e.innerHTML=`<i class="dot"></i>In stock at ${bn}`}else if(o>0){e.className='pstock o';e.innerHTML=`<i class="dot o"></i>At ${on}, transfer next day`}else{e.className='pstock o';e.innerHTML='<i class="dot r"></i>Order in, ask for lead time'}})}

/* ---------- cart ---------- */
let CART=LS.get('cart',[]);
const saveCart=()=>{LS.set('cart',CART);renderCart()};
function cartLines(){return CART.filter(l=>SKU[l.s]).map(l=>({...l,...SKU[l.s],t:SKU[l.s].v.p*l.q}))}
function cartTotal(){return cartLines().reduce((a,l)=>a+l.t,0)}
function add(s,q=1,silent){const l=CART.find(x=>x.s===s);if(l)l.q+=q;else CART.push({s,q});saveCart();if(!silent){const x=SKU[s];toast(`${IC.check}<span>Added ${q} × ${esc(x?x.p.n:'item')}${x&&x.p.v.length>1?' ('+esc(x.v.l)+')':''}</span>`)}bump()}
window.FPadd=add;
function bump(){const c=$('#cartcnt');if(c){c.animate([{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:400})}}
function renderCart(){if(!DB)return;const L=cartLines(),n=L.reduce((a,l)=>a+(l.p.u==='per metre'?1:l.q),0),tot=cartTotal();
 $$('#cartcnt').forEach(e=>{e.textContent=n;e.style.display=n?'grid':'none'});$$('#carttot').forEach(e=>e.textContent=n?money(tot):'Cart');
 const b=$('#dbody');if(!b)return;
 b.innerHTML=L.length?L.map(l=>`<div class="ci"><img src="${IMG(l.p)}" alt=""><div><div class="n">${esc(l.p.n)}</div><div class="v">${esc(l.v.l)} · ${l.v.s}</div><div class="q"><button data-d="${l.s}" aria-label="Less">−</button><span>${l.q}${l.p.u==='per metre'?' m':''}</span><button data-i="${l.s}" aria-label="More">+</button><button class="x" data-x="${l.s}">Remove</button></div></div><div class="p">${money(l.t)}</div></div>`).join(''):`<div class="empty" style="margin-top:20px">Your cart is empty.<br><br><a class="btn btn-y btn-sm" href="${ROOT}shop/">Browse products</a></div>`;
 const sub=tot,vat=VAT==='inc'?0:tot*.15,FREE=5000;
 $('#dsub').textContent=money(sub);$('#dvat').textContent=VAT==='inc'?'Included':money(tot*.15).replace('R','R');
 $('#dtot').textContent='R '+(tot*1.15).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
 const pct=Math.min(100,tot/FREE*100);$('#dfree').innerHTML=tot>=FREE?`<span style="color:var(--green)">✓ Free same-day delivery in Gauteng unlocked</span><i><b style="width:100%"></b></i>`:`Add ${money(FREE-tot)} for free same-day delivery in Gauteng<i><b style="width:${pct}%"></b></i>`;
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-d],[data-i],[data-x]');if(!t)return;const s=t.dataset.d||t.dataset.i||t.dataset.x,l=CART.find(x=>x.s===s);if(!l)return;
 const st=SKU[s]&&SKU[s].p.u==='per metre'?5:1;
 if(t.dataset.i)l.q+=st;if(t.dataset.d)l.q=Math.max(0,l.q-st);if(t.dataset.x||l.q===0)CART=CART.filter(x=>x!==l);saveCart();document.dispatchEvent(new Event('fp:cart'))});
const ov=$('#ov'),dr=$('#drawer');
function openCart(){renderCart();ov.classList.add('on');dr.classList.add('on')}
function closeAll(){ov.classList.remove('on');dr.classList.remove('on')}
$$('[data-opencart]').forEach(b=>b.onclick=e=>{e.preventDefault();openCart()});
ov&&(ov.onclick=closeAll);$('#dclose')&&($('#dclose').onclick=closeAll);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();$('#mega')&&$('#mega').classList.remove('on')}});
let tt;function toast(h){const t=$('#toast');t.innerHTML=h+`<button class="btn btn-y btn-sm" style="pointer-events:auto;margin-left:6px" onclick="document.querySelector('[data-opencart]').click()">View cart</button>`;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)}

/* quick add buttons on cards */
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;e.preventDefault();add(b.dataset.add,+(b.dataset.q||1))});

/* ---------- mega menu ---------- */
const mb=$('#allcats'),mega=$('#mega');if(mb){mb.onclick=e=>{e.stopPropagation();mega.classList.toggle('on')};document.addEventListener('click',e=>{if(!e.target.closest('#mega'))mega.classList.remove('on')})}

/* ---------- search suggest ---------- */
function score(p,q){const h=(p.n+' '+p.b+' '+p.c+' '+p.sc+' '+p.t+' '+p.v.map(v=>v.l+' '+v.s).join(' ')).toLowerCase(),hz=h.replace(/\s+/g,'');let s=0,req=0;for(let w of q.toLowerCase().replace(/[?!,]/g,' ').split(/\s+/).filter(Boolean)){if(['do','you','have','i','need','a','an','the','for','some','any','of','is','there','what','your','and','with','in','stock','price','please','got'].includes(w))continue;if(/^\d/.test(w)){if(hz.includes(w.replace(/mm²?$/,'')))s+=1;continue}if(w.length>3&&w.endsWith('s')&&!h.includes(w))w=w.slice(0,-1);req++;if(!h.includes(w))return 0;s+=p.n.toLowerCase().includes(w)?3:1}return req?s:0}
function find(q,n=8){if(!DB||!q.trim())return[];return DB.p.map(p=>[p,score(p,q)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0])}
window.FPfind=find;window.FPvariant=(p,t)=>variantFor(p,t);
function variantFor(p,text){const nums=(text.match(/(?<![a-z0-9.])\d+(?:[.,]\d+)?\s*[a-z²]*/gi)||[]).map(n=>n.toLowerCase().replace(/\s+/g,'').replace(',','.').replace(/mm²?$/,''));
 let best=p.v[0],bs=0;for(const v of p.v){const L=v.l.toLowerCase().replace(/\s+/g,'');let s=0;for(const n of nums){const re=new RegExp('(^|[^0-9.])'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+(/\d$/.test(n)?'(?![0-9.])':''));if(re.test(L))s+=n.length}for(const w of text.toLowerCase().split(/[\s,]+/))if(w.length>1&&v.l.toLowerCase().split(/\s+/).includes(w))s+=10;if(s>bs){bs=s;best=v}}return best}
function wireSearch(inp,box){let hi=-1;const go=()=>{location.href=ROOT+'search/?q='+encodeURIComponent(inp.value)};
 inp.addEventListener('input',async()=>{await ready;const q=inp.value,r=find(q,6);hi=-1;if(!q.trim()){box.classList.remove('on');return}
  const cats=DB.c.filter(c=>c.n.toLowerCase().includes(q.toLowerCase())).slice(0,2);
  box.innerHTML=(cats.length?'<div class="head">Categories</div>'+cats.map(c=>`<a href="${ROOT}c/${c.s}/"><div class="t">${esc(c.n)}</div><div class="pr">${c.k} products →</div></a>`).join(''):'')+(r.length?'<div class="head">Products</div>'+r.map(p=>`<a href="${ROOT}p/${p.s}/"><img class="thumb" src="${IMG(p)}" alt=""><div><div class="t">${esc(p.n)}</div><div class="m">${esc(p.b)} · ${p.v.length} option${p.v.length>1?'s':''}</div></div><div class="pr">from ${money(p.f)}</div></a>`).join(''):'<a><div class="t">No match yet. Try a brand, size or part number.</div></a>')+`<a class="all" href="${ROOT}search/?q=${encodeURIComponent(q)}">See all results for “${esc(q)}” →</a>`;box.classList.add('on')});
 inp.addEventListener('keydown',e=>{const a=$$('a',box);if(e.key==='ArrowDown'){hi=Math.min(a.length-1,hi+1)}else if(e.key==='ArrowUp'){hi=Math.max(0,hi-1)}else if(e.key==='Enter'){e.preventDefault();if(hi>=0&&a[hi])location.href=a[hi].href;else go();return}else return;a.forEach((x,i)=>x.classList.toggle('hl',i===hi));e.preventDefault()});
 document.addEventListener('click',e=>{if(!e.target.closest('.search,.hsearch'))box.classList.remove('on')});
 const f=inp.closest('form');f&&f.addEventListener('submit',e=>{e.preventDefault();go()})}
$$('[data-search]').forEach(i=>wireSearch(i,i.parentElement.querySelector('.sugg')));

/* ---------- listing filters ---------- */
const grid=$('#grid');
if(grid){const cards=$$('.pcard',grid),cnt=$('#rcount'),sort=$('#sort');
 const apply=()=>{const bs=$$('[name=brand]:checked').map(x=>x.value),ss=$$('[name=sub]:checked').map(x=>x.value),ins=$('#instock')&&$('#instock').checked,sub=$('.subs .on')&&$('.subs .on').dataset.sub;
  let n=0;cards.forEach(c=>{const ok=(!bs.length||bs.includes(c.dataset.brand))&&(!ss.length||ss.includes(c.dataset.sub))&&(!sub||sub==='all'||c.dataset.sub===sub)&&(!ins||+(BR==='vg'?c.dataset.vgt:c.dataset.sct)>0);c.style.display=ok?'':'none';n+=ok});
  cnt&&(cnt.textContent=n+' product'+(n===1?'':'s'));$('#none')&&($('#none').style.display=n?'none':'block')};
 const doSort=()=>{const v=sort.value,k=c=>v==='pl'?+c.dataset.price:v==='ph'?-c.dataset.price:v==='az'?c.dataset.name:+c.dataset.i;cards.sort((a,b)=>{const x=k(a),y=k(b);return x<y?-1:x>y?1:0}).forEach(c=>grid.appendChild(c))};
 $$('.side input').forEach(i=>i.onchange=apply);sort&&(sort.onchange=doSort);
 $$('.subs button').forEach(b=>b.onclick=()=>{$$('.subs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');apply()});
 const fb=$('.fbtn');fb&&(fb.onclick=()=>$('.side').classList.toggle('on'));
 document.addEventListener('fp:branch',apply);
 const u=new URLSearchParams(location.search).get('sub');if(u){const b=$(`.subs button[data-sub="${CSS.escape(u)}"]`);b&&b.click()}
 apply()}

/* ---------- product page ---------- */
const PP=$('#pp');
if(PP){ready.then(()=>{const P=DB.p.find(p=>p.s===PP.dataset.slug);let V=P.v[0];const isM=P.u==='per metre',step=isM?1:1;
 const q=$('#qty'),chips=$$('.vchips button');
 const sel=v=>{V=v;chips.forEach(c=>c.classList.toggle('on',c.dataset.s===v.s));$('#vsku').textContent=v.s;$('#vprice').dataset.p=v.p;$('#vname').textContent=v.l;
  const st=(id,qn,nm)=>{const e=$(id);e.innerHTML=`<b><i class="dot${qn?'':' r'}"></i>${nm}</b>${qn?`${qn}${isM?' m':''} in stock`:'Transfer or order in'}`;e.classList.toggle('sel',(id==='#svg'&&BR==='vg')||(id==='#ssc'&&BR==='sc'))};
  st('#svg',v.vg,'Vereeniging');st('#ssc',v.sc,'Secunda');updTot();paintPrices();
  $('#wa1').href=`https://wa.me/${WA}?text=`+encodeURIComponent(`Hi Factor Pro, I'm looking at ${P.n} (${v.l}, ${v.s}). Can you confirm stock and price for ${q.value}${isM?' m':''}?`)};
 const updTot=()=>{const n=Math.max(1,+q.value||1);$('#vtot').textContent=money(V.p*n)+' for '+n+(isM?' m':'')};
 chips.forEach(c=>c.onclick=()=>sel(P.v.find(v=>v.s===c.dataset.s)));
 $('#qm').onclick=()=>{q.value=Math.max(1,(+q.value||1)-(isM?5:1));updTot()};$('#qp').onclick=()=>{q.value=(+q.value||0)+(isM?5:1);updTot()};q.oninput=updTot;
 $('#addbtn').onclick=()=>add(V.s,Math.max(1,+q.value||1));
 $('#quotebtn').onclick=()=>{add(V.s,Math.max(1,+q.value||1),true);location.href=ROOT+'quote/'};
 $$('.vt [data-addrow]').forEach(b=>b.onclick=()=>{const i=b.closest('tr').querySelector('.qin');add(b.dataset.addrow,Math.max(1,+i.value||1))});
 $$('.gthumbs button').forEach(b=>b.onclick=()=>{$$('.gthumbs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const m=$('.gmain');m.classList.toggle('dark',b.classList.contains('dk'));m.classList.toggle('isph',!!b.dataset.ph);$('img.pm',m).src=b.dataset.src;$('img.pm',m).style.width=b.dataset.w||''});
 $('#addkit')&&($('#addkit').onclick=()=>{$$('[data-kit]').forEach(k=>add(k.dataset.kit,+k.dataset.q,true));add(V.s,Math.max(1,+q.value||1))});
 document.addEventListener('fp:branch',()=>sel(V));document.addEventListener('fp:vat',updTot);
 const pre=new URLSearchParams(location.search).get('v');sel(P.v.find(v=>v.s===pre)||P.v[0])})}

/* ---------- cable calculator (home) ---------- */
const CC=$('#cablecalc');
if(CC){ready.then(()=>{const cab=DB.p.filter(p=>p.a.startsWith('swa_cable')),gl=DB.p.find(p=>p.s.includes('bw1')),lug=DB.p.find(p=>p.s.includes('crimp-lugs'));
 const cs=$('#cc-core'),sz=$('#cc-size'),ln=$('#cc-len');
 const glandFor=mm=>mm<=2.5?'20S':mm<=6?'20':mm<=10?'25':mm<=16?'25':mm<=25?'32':mm<=35?'32':mm<=50?'40':mm<=70?'50S':'50';
 const lugFor=mm=>{const m=lug.v.find(v=>parseFloat(v.l)>=mm);return m};
 const fill=()=>{const p=cab.find(p=>p.n.startsWith(cs.value));sz.innerHTML=p.v.map(v=>`<option value="${v.s}">${v.l.split(' x ')[1]}</option>`).join('');sz.value=p.v[Math.min(5,p.v.length-1)].s;calc()};
 const p0=()=>SKU[sz.value].p;const calc=()=>{const v=SKU[sz.value].v,L=Math.max(1,+ln.value||1),mm=parseFloat(v.l.split(' x ')[1]),g=gl.v.find(x=>x.l===glandFor(mm)),cores=+cs.value[0],lg=mm>=16?lugFor(mm):null;
  const items=[{s:v.s,q:L,n:`${v.l} SWA armoured cable`,d:`${L} m · cut to length · ${v.s}`,p:v.p*L,a:IMG(p0()),fixed:1},{s:g.s,q:2,n:`CCG BW1 gland, size ${g.l}`,d:'2 × (one per end)',p:g.p*2,a:IMG(gl)}];
  if(lg)items.push({s:lg.s,q:Math.ceil(cores*2/10),n:`Tinned crimp lugs ${lg.l}`,d:`${Math.ceil(cores*2/10)} × pack of 10`,p:lg.p*Math.ceil(cores*2/10),a:IMG(lug)});
  $('#cc-kit').innerHTML=items.map((i,k)=>`<label class="li"><input type="checkbox" ${i.fixed?'checked disabled':'checked'} data-i="${k}"><img src="${i.a}" alt=""><div><div class="n">${i.n}</div><div class="s">${i.d}</div></div><div class="p">${money(i.p)}</div></label>`).join('');
  const tot=()=>{const t=items.filter((i,k)=>$(`[data-i="${k}"]`,CC).checked).reduce((a,i)=>a+i.p,0);$('#cc-tot').textContent=money(t)};
  $$('#cc-kit input').forEach(i=>i.onchange=tot);tot();
  $('#cc-add').onclick=()=>{items.filter((i,k)=>$(`[data-i="${k}"]`,CC).checked).forEach((i,k)=>add(i.s,i.q,true));toast(`${IC.check}<span>Cable kit added: ${L} m ${esc(v.l)} + fittings</span>`);bump()}};
 cs.onchange=fill;sz.onchange=calc;ln.oninput=calc;document.addEventListener('fp:vat',calc);fill()})}

/* ---------- search page ---------- */
const SR=$('#sresults');
if(SR){ready.then(()=>{const q=new URLSearchParams(location.search).get('q')||'';$('#sq').textContent=q;$$('[data-search]').forEach(i=>i.value=q);const r=find(q,60);$('#scount').textContent=r.length;
 SR.innerHTML=r.length?r.map(card).join(''):`<div class="empty">Nothing matched “${esc(q)}”. Try a brand (WEG, Schneider), a size (4C x 16) or ask the assistant in the corner. It knows the whole catalogue.</div>`;paintPrices();paintStock()})}
function card(p){const t=p.v.reduce((a,v)=>a+v.vg+v.sc,0);return `<article class="pcard"><a class="pimg${p.ph?' isph':''}" href="${ROOT}p/${p.s}/"><img src="${IMG(p)}" alt="${esc(p.n)}" loading="lazy" width="400" height="400"><img class="bl" src="${ROOT}img/brands/${p.bk}.webp" alt="${esc(p.b)}"></a><div class="pbody"><div class="pbrand">${esc(p.b)}</div><a class="pname" href="${ROOT}p/${p.s}/">${esc(p.n)}</a><div class="pvar">${p.v.length} option${p.v.length>1?'s':''} · ${esc(p.c)}</div><div class="pstock" data-vg="${p.v.reduce((a,v)=>a+v.vg,0)}" data-sc="${p.v.reduce((a,v)=>a+v.sc,0)}"></div><div class="pfoot"><div class="price"><small>from · <span data-vatl></span></small><span data-p="${p.f}"></span>${p.u==='per metre'?'<small style="display:inline;margin-left:4px">/m</small>':''}</div>${p.v.length===1?`<button class="addb" data-add="${p.v[0].s}" aria-label="Add to cart"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg></button>`:`<a class="addb" href="${ROOT}p/${p.s}/" aria-label="Choose options"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M9 6l6 6-6 6"/></svg></a>`}</div></div></article>`}

/* ---------- quick order ---------- */
const QO=$('#qo');
if(QO){ready.then(()=>{const ta=$('#qo-in'),res=$('#qo-res');let rows=[];
 const parse=()=>{rows=ta.value.split(/\n/).map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/^(.*?)[\s,;x×\t]+(\d+(?:\.\d+)?)\s*m?$/i);const term=(m?m[1]:l).trim().replace(/[,;]$/,''),qty=m?+m[2]:1;
   let hit=SKU[term.toUpperCase()];if(!hit){const words=term.replace(/\d+(?:[.,]\d+)?\s*(mm²?|kw|a)\b/gi,' ').trim();const p=find(words||term,1)[0]||find(term,1)[0];if(p)hit={p,v:variantFor(p,term)}}
   return {line:l,qty,hit}});
  res.innerHTML=rows.length?`<table class="vt"><thead><tr><th>You typed</th><th>Matched to</th><th>SKU</th><th>Qty</th><th>Line</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.line)}</td><td>${r.hit?`<span class="match">✓</span> ${esc(r.hit.p.n)} <span class="mute">· ${esc(r.hit.v.l)}</span>`:'<span class="nomatch">No match: our team will quote it</span>'}</td><td class="sku">${r.hit?r.hit.v.s:'-'}</td><td>${r.qty}</td><td>${r.hit?money(r.hit.v.p*r.qty):'-'}</td></tr>`).join('')}</tbody></table>`:'';
  const t=rows.filter(r=>r.hit).reduce((a,r)=>a+r.hit.v.p*r.qty,0);$('#qo-tot').textContent=money(t);$('#qo-n').textContent=rows.filter(r=>r.hit).length+' of '+rows.length+' lines matched'};
 ta.oninput=parse;$('#qo-ex').onclick=()=>{ta.value=`4C x 16 mm² SWA, 120\nBW1 gland 25, 4\nTeSys contactor 18A, 2\nWEG W22 7.5 kW, 1\nFluke 117, 1\nCable ties 300, 3\nUT 2.5 grey, 2\nsomething we don't stock, 1`;parse()};
 $('#qo-add').onclick=()=>{const h=rows.filter(r=>r.hit);h.forEach(r=>add(r.hit.v.s,r.qty,true));toast(`${IC.check}<span>${h.length} lines added to your cart</span>`);bump()};
 $('#qo-file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{ta.value=String(r.result).split(/\r?\n/).filter(Boolean).map(l=>l.split(/[;,\t]/).filter(Boolean).join(', ')).join('\n');parse()};r.readAsText(f)}})}

/* ---------- cart page + checkout ---------- */
function linesTable(edit){const L=cartLines();return L.length?`<table class="vt"><thead><tr><th></th><th>Product</th><th>SKU</th><th>Qty</th><th style="text-align:right">Line total</th></tr></thead><tbody>${L.map(l=>`<tr><td style="width:64px"><img src="${IMG(l.p)}" style="width:56px;border-radius:9px;background:radial-gradient(#fff,#eceff2)" alt=""></td><td><a href="${ROOT}p/${l.p.s}/?v=${l.v.s}"><b>${esc(l.p.n)}</b></a><br><span class="mute">${esc(l.v.l)} · ${money(l.v.p)}${l.p.u==='per metre'?'/m':' each'}</span></td><td class="sku">${l.v.s}</td><td>${edit?`<div class="ci" style="border:0;padding:0;display:block"><div class="q" style="margin:0"><button data-d="${l.s}">−</button><span>${l.q}</span><button data-i="${l.s}">+</button><button class="x" data-x="${l.s}">Remove</button></div></div>`:l.q}</td><td style="text-align:right;font-weight:800">${money(l.t)}</td></tr>`).join('')}</tbody></table>`:`<div class="empty">Your cart is empty. <a class="more" href="${ROOT}shop/">Shop all products</a></div>`}
function totals(extra=0){const t=cartTotal()+extra;return `<div class="trow"><span>Subtotal (excl. VAT)</span><b>R ${t.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}</b></div><div class="trow"><span>VAT 15%</span><b>R ${(t*.15).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}</b></div><div class="trow b" style="border-top:1px solid var(--line);padding-top:10px;margin-top:4px"><span>Total</span><span>R ${(t*1.15).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}</span></div>`}
const CP=$('#cartpage');if(CP){ready.then(()=>{const r=()=>{$('#cp-lines').innerHTML=linesTable(true);$('#cp-tot').innerHTML=totals()};r();document.addEventListener('fp:cart',r)})}
const CO=$('#checkout');
if(CO){ready.then(()=>{const del=()=>{const c=$('[name=del]:checked');return c?+c.dataset.fee:0};const r=()=>{$('#co-lines').innerHTML=cartLines().map(l=>`<div class="trow" style="gap:12px"><span>${l.q}${l.p.u==='per metre'?' m':' ×'} ${esc(l.p.n)} <span class="mute">(${esc(l.v.l)})</span></span><b class="nowrap">R ${l.t.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}</b></div>`).join('')||'<p class="mute">Cart is empty</p>';$('#co-tot').innerHTML=(del()?`<div class="trow"><span>Delivery</span><b>R ${del().toFixed(2)}</b></div>`:'<div class="trow"><span>Delivery</span><b style="color:var(--green)">Free</b></div>')+totals(del())};
 $$('[name=del],[name=pay]').forEach(i=>i.onchange=r);r();
 $('#co-place').onclick=e=>{e.preventDefault();if(!cartLines().length){alert('Your cart is empty');return}const ref='FP-'+(24000+Math.floor(Math.random()*900));const pay=$('[name=pay]:checked').value;LS.set('lastorder',{ref,t:cartTotal()+del(),n:cartLines().length,pay});CART=[];saveCart();location.href=ROOT+'checkout/done/?ref='+ref}})}
const DONE=$('#done');if(DONE){const o=LS.get('lastorder',{ref:'FP-24117',t:0,n:0,pay:'account'});$('#d-ref').textContent=o.ref;$('#d-pay').textContent={account:'On your 30-day trade account',card:'Card via PayFast',eft:'Instant EFT'}[o.pay]||o.pay;$('#d-wa').href=`https://wa.me/${WA}?text=`+encodeURIComponent(`Hi Factor Pro, checking on order ${o.ref}`)}

/* ---------- quote page ---------- */
const QP=$('#quotepage');if(QP){ready.then(()=>{$('#q-lines').innerHTML=linesTable(true);document.addEventListener('fp:cart',()=>$('#q-lines').innerHTML=linesTable(true));
 $('#q-send').onclick=e=>{e.preventDefault();$('#q-ok').classList.add('on');$('#q-ok').scrollIntoView({behavior:'smooth',block:'center'})};
 $('#q-print').onclick=()=>window.print()})}

/* ---------- spec sheet ---------- */
const SS=$('#sheet');if(SS){ready.then(()=>{const s=new URLSearchParams(location.search).get('p');const P=DB.p.find(p=>p.s===s)||DB.p[0];
 SS.innerHTML=`<div class="sh-h"><img src="${ROOT}img/logo.webp" style="height:60px" alt="Factor Pro"><div style="text-align:right"><b style="font-family:Archivo;font-size:20px">PRODUCT DATA SHEET</b><br><span class="mute">Issued ${new Date().toLocaleDateString('en-ZA')}</span></div></div>
 <div class="sheet-grid" style="display:grid;grid-template-columns:240px 1fr;gap:28px;align-items:start"><div style="background:radial-gradient(#fff,#eceff2);border-radius:14px;padding:16px"><img src="${IMG(P)}" alt=""><img src="${ROOT}img/brands/${P.bk}.webp" style="height:46px;margin:8px auto 0" alt=""></div>
 <div><div class="pbrand">${esc(P.b)}</div><h1 style="font-size:30px;margin:6px 0 10px">${esc(P.b)} ${esc(P.n)}</h1><p>${esc(P.d||'')}</p><dl class="specs" style="grid-template-columns:1fr">${Object.entries(P.sp).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div></div>
 <h2 style="font-size:20px;margin:26px 0 10px">Available options</h2><div class="vtwrap"><table class="vt"><thead><tr><th>Option</th><th>Factor Pro SKU</th><th>Price excl. VAT</th></tr></thead><tbody>${P.v.map(v=>`<tr><td>${esc(v.l)}</td><td class="sku">${v.s}</td><td>R ${v.p.toFixed(2)}${P.u==='per metre'?'/m':''}</td></tr>`).join('')}</tbody></table></div>
 <p class="mute" style="font-size:12.5px;margin-top:24px">Factor Pro Industrial Solutions & Supplies · Vereeniging +27 16 454 8285 · Secunda 017 065 0056 · sales@factorpro.co.za · 24hr emergency 083 419 9008 · Level 2 B-BBEE</p>`})}

/* ---------- AI WhatsApp agent ---------- */
const CH=$('#chat'),FAB=$('#fab');
const BOT={hist:[],busy:false};
function t(){const d=new Date();return d.getHours().toString().padStart(2,'0')+':'+d.getMinutes().toString().padStart(2,'0')}
function msg(box,html,out){const m=document.createElement('div');m.className='msg '+(out?'out':'in');m.innerHTML=html+`<time>${t()}${out?' ✓✓':''}</time>`;box.appendChild(m);box.scrollTop=box.scrollHeight;return m}
async function reply(box,q){await ready;const typing=msg(box,'<span class="typing"><i></i><i></i><i></i></span>');await new Promise(r=>setTimeout(r,850+Math.random()*500));typing.remove();
 const l=q.toLowerCase();
 if(/emergenc|breakdown|urgent|down|2am|night/.test(l))return msg(box,`That sounds urgent. Our 24-hour line is <b>083 419 9008</b>. I've flagged this chat for the on-call team, and they'll call you back. If you tell me the part, I'll check which branch has it so it's ready when they open up.`);
 if(/deliver|same.?day|courier|truck/.test(l))return msg(box,`We do <b>same-day delivery in Gauteng</b> and surrounding areas on our own fleet, and Secunda covers Mpumalanga. Orders over R5,000 deliver free in Gauteng. You can also collect from Vereeniging or Secunda.`);
 if(/account|credit|terms|30.?day/.test(l))return msg(box,`Trade accounts get 30-day terms, PO numbers on every order, multiple buyers with approval limits, and statements in your dashboard. <a href="${ROOT}account/" style="color:#075e54;font-weight:700">Open the account demo →</a>`);
 if(/quote|boq|tender|bill of/.test(l))return msg(box,`Send me the list or a photo of the BOQ and I'll match what I can to stock. Anything I can't price goes to a sales engineer, who comes back the same day. <a href="${ROOT}quick-order/" style="color:#075e54;font-weight:700">Paste a list here →</a>`);
 if(/b-?bbee|bee cert/.test(l))return msg(box,`Factor Pro is <b>Level 2 B-BBEE</b>. I can email the certificate to your procurement team. What's the address?`);
 if(/hello|hi\b|hey|good (morning|day|afternoon)|môre|hallo/.test(l))return msg(box,`Hi! I'm the Factor Pro assistant. Ask me about stock, sizes or prices, e.g. <i>“50mm 3-core SWA”</i>, <i>“7.5kW motor”</i> or <i>“M25 gland”</i>. You can also send a voice note.`);
 let r=find(q,3);
 const kw=l.match(/(\d+(?:[.,]\d+)?)\s*kw/),mm=l.match(/(\d+(?:[.,]\d+)?)\s*mm/),amp=l.match(/(\d+)\s*a\b/),core=l.match(/(\d)\s*-?\s*c(?:ore)?/);
 if(!r.length){const syn=[[/motor/,'motor'],[/gland/,'gland'],[/swa|armou?r/,'swa'],[/breaker|mcb/,'mcb'],[/contactor/,'contactor'],[/drive|vsd|inverter/,'vsd'],[/light|lamp|led/,'led'],[/meter|fluke/,'multimeter'],[/tray/,'tray'],[/lug/,'lug']];for(const [re,w] of syn)if(re.test(l)){r=find(w,3);break}}
 if(!r.length)return msg(box,`I couldn't find that in the catalogue. I've passed it to a sales engineer, who'll reply here shortly. Do you have a part number or a photo of the nameplate?`);
 const p=r[0];let v=variantFor(p,q);
 if(kw)v=p.v.find(x=>x.l.startsWith(kw[1].replace(',','.')+' kW'))||v;
 if(mm){const n=mm[1].replace(',','.');v=p.v.find(x=>x.l.includes(' '+n+' mm')||x.l.startsWith(n+' mm')||x.l.includes('x '+n+' '))||v;if(core){const c=p.v.find(x=>x.l.startsWith(core[1]+'C')&&x.l.includes(' '+n+' '));if(c)v=c}}
 if(amp)v=p.v.find(x=>x.l.includes(amp[1]+'A'))||v;
 if(core&&p.a.startsWith('swa_cable')&&!p.n.startsWith(core[1])){const p2=DB.p.find(x=>x.a.startsWith('swa_cable')&&x.n.startsWith(core[1]));if(p2){const v2=p2.v.find(x=>mm&&x.l.includes(' '+mm[1].replace(',','.')+' '))||p2.v[0];return answer(box,p2,v2,r)}}
 return answer(box,p,v,r)}
function answer(box,p,v,r){const m=p.u==='per metre';const bn=v.vg?'Vereeniging':(v.sc?'Secunda':null);
 const m1=msg(box,`${bn?`Yes, we have it.`:'It\'s not on the shelf right now, but I can order it in.'} <div class="pc"><img src="${IMG(p)}" alt=""><div><b>${esc(p.n)}</b><b style="font-weight:600">${esc(v.l)}</b><span>${bn?`${v.vg?v.vg+(m?' m':'')+' Vereeniging':''}${v.vg&&v.sc?' · ':''}${v.sc?v.sc+(m?' m':'')+' Secunda':''}`:'Order in, 2 to 5 days'}</span></div></div><div style="margin-top:6px">${money(v.p)}${m?' per metre':' each'} ${VAT==='inc'?'incl.':'excl.'} VAT.${p.a.startsWith('swa_cable')?' Want matching glands and lugs with that?':''}</div><div class="acts"><button data-add="${v.s}" data-q="${m?50:1}">Add ${m?'50 m':'1'} to cart</button><button onclick="location.href='${ROOT}p/${p.s}/?v=${v.s}'">View product</button></div>`);
 const rest=r.filter(x=>x.s!==p.s).slice(0,2);if(rest.length)setTimeout(()=>msg(box,`Also in stock: ${rest.map(x=>`<a href="${ROOT}p/${x.s}/" style="color:#075e54;font-weight:600">${esc(x.n)}</a>`).join(' · ')}`),600)}
function wireChat(box,inp,btn,starter){const send=()=>{const q=inp.value.trim();if(!q)return;msg(box,esc(q),true);inp.value='';reply(box,q)};btn.onclick=send;inp.onkeydown=e=>{if(e.key==='Enter')send()};
 $$('[data-ask]',box.parentElement).forEach(b=>b.onclick=()=>{inp.value=b.dataset.ask;send()});
 if(starter)msg(box,starter)}
if(CH&&FAB){let init=false;FAB.onclick=()=>{CH.classList.toggle('on');$('.b',FAB)&&$('.b',FAB).remove();if(!init){init=true;wireChat($('.wa-b',CH),$('input',CH),$('.wa-f button',CH),`Hi 👋 I'm the Factor Pro assistant. I know every product and both branches' stock. What do you need?<div class="acts"><button data-ask="Do you have 50mm 3-core SWA?">50mm 3-core SWA?</button><button data-ask="7.5kW motor">7.5 kW motor</button><button data-ask="Plant is down, emergency">Emergency</button></div>`);
 $$('.acts button[data-ask]',CH).forEach(b=>b.onclick=()=>{$('input',CH).value=b.dataset.ask;$('.wa-f button',CH).click()})}};$('.wa-h button',CH).onclick=()=>CH.classList.remove('on')}
/* demo phone on the home page plays a scripted voice-note conversation, then becomes live */
const DP=$('#demophone');
if(DP){const box=$('.wa-b',DP);let played=false;const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!played){played=true;play()}},{threshold:.4});io.observe(DP);
 setTimeout(()=>{if(!played){played=true;play()}},9000);
 async function play(){await ready;const w=ms=>new Promise(r=>setTimeout(r,ms));
  msg(box,`<div class="voice">🎤 <i></i> 0:08</div>`,true);await w(900);
  const ty=msg(box,'<span class="typing"><i></i><i></i><i></i></span>');await w(1300);ty.remove();
  msg(box,`<i>Got your voice note:</i> 50mm² 3-core SWA for a DB feed, collecting in Vereeniging. Checking stock now…`);await w(1200);
  const p=DB.p.find(x=>x.a.startsWith('swa_cable')&&x.n.startsWith('3')),v=p.v.find(x=>x.l.includes(' 50 '));answer(box,p,v,[p]);await w(1700);
  msg(box,'Account order. I also need 2 × M50 glands for this size',true);await w(800);
  const ty2=msg(box,'<span class="typing"><i></i><i></i><i></i></span>');await w(1200);ty2.remove();
  const g=DB.p.find(x=>x.s.includes('bw1')),gv=g.v.find(x=>x.l==='50S');
  msg(box,`CCG BW1 50S suits 50mm² 3-core. 2 × ${money(gv.p)} ${VAT==='inc'?'incl.':'excl.'} VAT, in stock. Shall I put both on account <b>PO pending</b> and hand you to Sales for the account price?<div class="acts"><button data-add="${gv.s}" data-q="2">Add glands</button></div>`);await w(1400);
  msg(box,`<span style="color:#075e54;font-weight:700">→ Handed to Factor Pro Sales · ref FP-2244</span>`);
  wireChat(box,$('input',DP),$('.wa-f button',DP))}}

/* ---------- misc ---------- */
if(FAB){const keys=$$('.hero .hsearch,#addbtn,#co-place,#cc-add,#qo-add,#q-send,.cc-tot');const chk=()=>{const H=innerHeight;FAB.classList.toggle('tuck',innerWidth<=640&&keys.some(k=>{const r=k.getBoundingClientRect();return r.bottom>H-110&&r.top<H}))};addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);chk()}
$$('[data-print]').forEach(b=>b.onclick=()=>window.print());
$$('form[data-demo]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const ok=$(f.dataset.demo);ok&&ok.classList.add('on');ok&&ok.scrollIntoView({behavior:'smooth',block:'center'})});
ready.then(()=>{renderCart();paintPrices();paintStock()});paintPrices();
})();
