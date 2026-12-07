(function(){
  // mobile menu
  var m=document.querySelector('.menu'),n=document.getElementById('nav');
  if(m&&n){m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});}
  // open now (SAST, UTC+2), with the published holiday closure
  var now=new Date(Date.now()+(new Date().getTimezoneOffset()+120)*60000);
  var day=now.getDay(),h=now.getHours()+now.getMinutes()/60;
  var ymd=now.getFullYear()*10000+(now.getMonth()+1)*100+now.getDate();
  var hol=(ymd>20261211&&ymd<20270111)||(ymd===20261211&&h>=13);
  var o=window.OPEN||{},t=o[day],open=!hol&&t&&h>=t[0]&&h<t[1];
  function fmt(x){var hh=Math.floor(x),mm=Math.round((x-hh)*60);return(hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm}
  function nextOpen(){for(var i=0;i<8;i++){var d=(day+i)%7,s=o[d];if(s&&(i>0||h<s[0]))return(i===0?'today':i===1?'tomorrow':['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d])+' at '+fmt(s[0])}return''}
  document.querySelectorAll('[data-open]').forEach(function(e){
    if(hol){e.textContent='Closed for the holidays. Reopening 11 January 2027';e.classList.add('is-closed')}
    else if(open){e.textContent='Open now until '+fmt(t[1]);e.classList.add('is-open')}
    else{e.textContent='Closed now. Opens '+nextOpen();e.classList.add('is-closed')}
  });
  document.querySelectorAll('.hours tr[data-d]').forEach(function(r){if(+r.dataset.d%7===day)r.classList.add('today')});
  // size finder
  var S=window.SIZES||[];
  document.querySelectorAll('[data-finder]').forEach(function(f){
    var out=f.parentNode.querySelector('[data-finder-out]'),base=location.pathname.indexOf('/products/')>-1?'../':'';
    if(location.pathname.split('/products/')[1])base='../../';
    function run(){
      var w=+f.w.value||0,hh=+f.h.value||0,d=+f.d.value||0,ip=f.ip.value;
      if(!w&&!hh&&!d&&!ip){out.innerHTML='<p class="fo-n">Type a size to see matching enclosures, smallest first.</p>';return}
      var r=S.filter(function(x){return x.w>=w&&x.h>=hh&&x.d>=d&&(!ip||x.ip===ip)}).sort(function(a,b){return a.w*a.h*a.d-b.w*b.h*b.d});
      var html='<p class="fo-n">'+r.length+' match'+(r.length===1?'':'es')+(r.length>12?', showing the 12 smallest':'')+'.</p>';
      r.slice(0,12).forEach(function(x){html+='<a href="'+base+'products/'+x.f+'/#'+x.a+'"><b>'+x.c+'</b><span>'+x.r+' &middot; '+x.ft+'</span><span>'+x.w+' W x '+x.h+' H x '+x.d+' D mm'+(x.ip?' &middot; '+x.ip:'')+'</span></a>'});
      if(!r.length)html+='<p class="fo-n">No standard size matches. VWE builds to customer specification: <a style="display:inline;padding:0;border:0;background:none;color:#f09b26" href="'+base+'request-a-quote/">request a quote</a>.</p>';
      out.innerHTML=html;
    }
    f.addEventListener('input',run);run();
  });
  // RFQ form -> email to the public sales address
  var q=document.querySelector('[data-rfq]');
  if(q){
    var R=window.RANGES||{},dl=document.getElementById('rlist');
    function fill(){var l=R[q.family.value]||[];dl.innerHTML=l.map(function(x){return'<option value="'+x+'">'}).join('')}
    q.family.addEventListener('change',fill);
    var p=new URLSearchParams(location.search);
    if(p.get('family'))q.family.value=p.get('family');if(p.get('range'))q.range.value=p.get('range');fill();
    q.addEventListener('submit',function(e){
      e.preventDefault();var err=q.querySelector('.err');
      if(!q.company.value.trim()||!q.name.value.trim()||!q.family.value){err.hidden=false;return}
      err.hidden=true;
      var fam=q.family.options[q.family.selectedIndex].text,v=function(k){return q[k].value.trim()};
      var lines=['Request for quote','','Company: '+v('company'),'Contact: '+v('name'),'Email: '+v('email'),'Phone: '+v('phone'),'',
        'Product family: '+fam,'Range or code: '+v('range'),'Application: '+v('app'),'Quantity: '+v('qty'),'Dimensions (W x H x D mm): '+v('dims'),
        'IP rating: '+(v('ip')||'Not sure'),'Material: '+(v('mat')||'Not sure'),'Colour or finish: '+v('colour'),'Needed by: '+(v('when')||'Flexible'),'',
        'Notes: '+v('notes'),'','Drawings attached: (attach here)'];
      var subj='RFQ: '+fam+(v('range')?' ('+v('range')+')':'')+' for '+v('company');
      location.href='mailto:'+window.SALES+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(lines.join('\n'));
    });
  }
})();
