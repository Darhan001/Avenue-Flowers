(function(){
  var b=document.getElementById('burger'),m=document.getElementById('mmenu');
  function menu(o){m.hidden=!o;b.setAttribute('aria-expanded',o?'true':'false');b.querySelector('.ic-open').toggleAttribute('hidden',o);b.querySelector('.ic-close').toggleAttribute('hidden',!o);}
  b.addEventListener('click',function(){menu(m.hidden);});
  m.querySelectorAll('[data-close]').forEach(function(a){a.addEventListener('click',function(){menu(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){menu(false);b.focus();}});
  window.addEventListener('resize',function(){if(window.innerWidth>960&&!m.hidden)menu(false);});
  var bar=document.querySelector('.mbar');function onS(){bar.classList.toggle('show',window.scrollY>420);}
  window.addEventListener('scroll',onS,{passive:true});onS();
  try{
    if(window.CSS&&CSS.supports&&CSS.supports('animation-timeline: view()'))return;
    if(!('IntersectionObserver' in window))return;
    document.querySelector('.root').setAttribute('data-io','1');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute('data-in','1');io.unobserve(e.target);}});},{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  }catch(e){}
})();
(function(){
  var WA='996501210123', PICK='ул. Алымбека Датка, 200, Ош', SITE=location.origin+'/';
  function abs(p){return /^https?:/.test(p)?p:SITE+String(p).replace(/^\.?\//,'');}
  var cart=[];
  try{cart=JSON.parse(localStorage.getItem('af_cart3')||'[]')||[];}catch(e){cart=[];}
  try{localStorage.removeItem('af_cart');}catch(e){}
  function save(){try{localStorage.setItem('af_cart3',JSON.stringify(cart));}catch(e){}}
  function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
  function dmy(d){if(!d)return'';var p=d.split('-');return p[2]+'.'+p[1]+'.'+p[0];}
  var $=function(s){return document.querySelector(s);};
  var panel=$('#cart'),ov=$('#cartOverlay'),list=$('#cartList');
  function toast(t,btn){var el=$('#toast');$('#toastText').textContent=t;$('#toastOpen').hidden=!btn;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove('on');},btn?4500:2200);}
  function bump(){document.querySelectorAll('.cart-fab,.hcart,.mcart').forEach(function(f){f.classList.remove('bump');void f.offsetWidth;f.classList.add('bump');});}
  function add(item){
    var f=cart.filter(function(x){return x.key===item.key;})[0];
    if(f)f.q++;else{item.q=1;cart.push(item);}
    save();render();bump();toast(item.bouquet?'Букет добавлен':'Добавлено в заявку',true);
  }
  function mode(){var g=document.querySelector('input[name="get"]:checked');return g?g.value:'delivery';}
  function render(){
    var n=cart.reduce(function(s,i){return s+i.q;},0);
    document.querySelectorAll('[data-cart-count]').forEach(function(c){c.textContent=n;c.hidden=!n;});
    $('#cartFab').setAttribute('aria-label','Заявка, позиций: '+n);
    $('#cartEmpty').hidden=!!n;$('#cartForm').hidden=!n;$('#cartFoot').hidden=!n;
    list.innerHTML='';
    var conf=0,budget=0,hasUnconf=false;
    cart.forEach(function(i,idx){
      if(i.kind==='confirmed')conf+=i.price*i.q;
      else if(i.kind==='example'&&i.pub)conf+=i.pub*i.q;
      else if(i.kind==='budget')budget+=i.budget*i.q;
      else hasUnconf=true;
      var li=document.createElement('li');li.className='ci';
      var pic;
      if(i.photo){pic=document.createElement('img');pic.src=i.photo;pic.alt='';}
      else{pic=document.createElement('div');pic.className='ph0';pic.textContent='✿';pic.style.color='#F0B4D6';pic.style.fontSize='26px';}
      var mid=document.createElement('div');var b=document.createElement('b');b.textContent=i.name;mid.appendChild(b);
      var sm=document.createElement('small');
      if(i.kind==='confirmed'){if(i.old){var os=document.createElement('span');os.className='old';os.textContent=fmt(i.old);sm.appendChild(os);sm.appendChild(document.createTextNode(fmt(i.price)+' сом · акция'));}else sm.textContent=fmt(i.price)+' сом';}
      else if(i.kind==='budget'){sm.textContent='Бюджет: '+fmt(i.budget)+' сом';}
      else if(i.kind==='example'){sm.textContent=i.pub?fmt(i.pub)+' сом':'Цену подскажет флорист';if(!i.pub)sm.className='soft';}
      else{sm.textContent=i.id==='decor-kyz'?'По договорённости · свиток в подарок':'По договорённости';sm.className='soft';}
      mid.appendChild(sm);
      var q=document.createElement('div');q.className='qty';q.style.marginTop='8px';
      var m=document.createElement('button');m.type='button';m.textContent='−';m.setAttribute('aria-label','Уменьшить: '+i.name);
      var s=document.createElement('span');s.textContent=i.q;
      var p=document.createElement('button');p.type='button';p.textContent='+';p.setAttribute('aria-label','Увеличить: '+i.name);
      m.onclick=function(){i.q--;if(i.q<1)cart.splice(idx,1);save();render();};
      p.onclick=function(){i.q++;save();render();};
      q.appendChild(m);q.appendChild(s);q.appendChild(p);mid.appendChild(q);
      li.appendChild(pic);li.appendChild(mid);list.appendChild(li);
    });
    var lbl=$('#sumLabel'),sum=$('#cartSum'),note=$('#sumNote');
    var tot=conf+budget;lbl.textContent='Итого';
    if(tot){sum.textContent=fmt(tot)+' сом';sum.className='';}else{sum.textContent='Цену подскажет флорист';sum.className='soft';}
    var notes=['Флорист подтвердит наличие в WhatsApp.'];
    note.textContent=notes.join(' ');note.hidden=!notes.length;
    var filled=[$('#fDate').value,$('#fTime').value,$('#fName').value.trim(),$('#fNote').value.trim()].filter(Boolean).length;
    $('#moreHint').textContent=filled?'заполнено: '+filled:'';
    var d=mode()==='delivery';$('#addrWrap').hidden=!d;$('#pickupBox').hidden=d;
    $('#cartSend').href=link();
  }
  function link(){
    var L=['Здравствуйте! Заявка с сайта Avenue Flowers:',''];
    var conf=0;
    cart.forEach(function(i,n){
      L.push((n+1)+'. '+i.name+' — '+i.q+' шт.');
      if(i.photo)L.push('   Фото: '+abs(i.photo));
      if(i.kind==='example'&&i.pub){
        conf+=i.pub*i.q;L.push('   Цена: '+fmt(i.pub)+' сом'+(i.scope?' '+i.scope:' за шт.'));
        if(i.id.indexOf('ev-')===0)L.push('   Подскажите свободные даты.');
      }else if(i.kind==='example'){
        L.push(i.id.indexOf('ev-')===0?'   Подскажите стоимость и свободные даты.':'   Подскажите цену.');
      }else if(i.kind==='confirmed'){
        conf+=i.price*i.q;L.push('   '+(i.old?'Цена по акции':'Цена')+': '+fmt(i.price)+' сом'+(i.scope?' '+i.scope:' за шт.')+(i.old?' (вместо '+fmt(i.old)+', −'+Math.round((1-i.price/i.old)*100)+'%)':''));
      }else if(i.kind==='budget'){
        L.push('   Бюджет: '+fmt(i.budget)+' сом'+(i.q>1?' за каждый букет':''));if(i.wish)L.push('   Пожелания к букету: '+i.wish);
      }else{
        if(i.id==='decor-kyz')L.push('   Свиток для кыз узатуу — в подарок');
        L.push('   Стоимость — по договорённости');
      }
    });
    L.push('');
    if(conf)L.push('Итого: '+fmt(conf)+' сом');
    if(mode()==='delivery'){L.push('Получение: доставка');var a=$('#fAddr').value.trim();if(a)L.push('Адрес доставки: '+a);}
    else L.push('Получение: самовывоз — '+PICK);
    var dt=$('#fDate').value,tm=$('#fTime').value;
    if(dt||tm)L.push('Дата и время: '+[dmy(dt),tm].filter(Boolean).join(', '));
    var nm=$('#fName').value.trim(),c=$('#fNote').value.trim();
    if(nm)L.push('Имя: '+nm);if(c)L.push('Пожелания: '+c);
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n'));
  }
  try{var t=new Date();$('#fDate').min=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');}catch(e){}
  ['#fAddr','#fDate','#fTime','#fName','#fNote'].forEach(function(s){$(s).addEventListener('input',function(){if(s==='#fAddr')$('#addrWrap').classList.remove('err');render();});});
  document.querySelectorAll('input[name="get"]').forEach(function(r){r.addEventListener('change',render);});
  $('#cartSend').addEventListener('click',function(e){
    if(mode()==='delivery'&&!$('#fAddr').value.trim()){e.preventDefault();$('#addrWrap').classList.add('err');$('#fAddr').focus();toast('Укажите адрес доставки');return;}
    this.href=link();
  });
  var last=null;
  var vv=window.visualViewport;
  function fit(){if(panel.hidden)return;if(!vv){panel.classList.remove('kb');return;}var kb=window.innerHeight-vv.height>120||window.matchMedia('(max-height:420px)').matches;panel.style.top=vv.offsetTop+'px';panel.style.bottom='auto';panel.style.height=vv.height+'px';panel.classList.toggle('kb',kb);}
  if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);}
  window.addEventListener('resize',fit);
  panel.addEventListener('focusin',function(e){var t=e.target;if(!/INPUT|TEXTAREA/.test(t.tagName)||t.type==='radio')return;setTimeout(function(){fit();var body=panel.querySelector('.cart-body'),r=t.getBoundingClientRect(),br=body.getBoundingClientRect();if(r.bottom>br.bottom-12||r.top<br.top+12)body.scrollTop+=r.top-br.top-Math.max(12,(br.height-r.height)/3);},320);});
  function open(){last=document.activeElement;panel.hidden=false;fit();ov.hidden=false;document.body.classList.add('lock');document.querySelectorAll('[aria-controls="cart"]').forEach(function(b){b.setAttribute('aria-expanded','true');});$('#cartClose').focus();}
  function close(){panel.hidden=true;panel.style.top=panel.style.bottom=panel.style.height='';panel.classList.remove('kb');ov.hidden=true;document.body.classList.remove('lock');document.querySelectorAll('[aria-controls="cart"]').forEach(function(b){b.setAttribute('aria-expanded','false');});if(last&&last.focus)last.focus();}
  $('#toastOpen').addEventListener('click',function(){$('#toast').classList.remove('on');open();});
  $('#cartFab').addEventListener('click',open);$('#cartClose').addEventListener('click',close);ov.addEventListener('click',close);
  document.querySelectorAll('[data-open-cart]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();open();});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)close();});
  function bindCard(card){
    var it=JSON.parse(card.getAttribute('data-item'));
    card.querySelector('.add').addEventListener('click',function(){
      var pr=it.confirmed_price||it.published_price,sc=it.price_scope||(it.section==='events'?'за фотозону':''),old=null;
      if(pr&&it.sale_price&&it.sale_price<pr){old=pr;pr=it.sale_price;}
      if(pr)add({key:it.id,kind:'confirmed',id:it.id,name:it.name,price:pr,old:old,scope:sc,photo:it.photo,bouquet:it.section==='examples'});
      else add({key:it.id,kind:'example',id:it.id,name:it.name,pub:null,photo:it.photo,bouquet:it.section==='examples'});
    });
  }
  document.querySelectorAll('.pcard[data-item]').forEach(bindCard);
  window.AF={bind:bindCard,cfg:function(w,p){if(w)WA=w;if(p)PICK=p;render();}};
  function absTop(el){var y=0;while(el){y+=el.offsetTop;el=el.offsetParent;}return y;}
  document.querySelectorAll('[data-jump]').forEach(function(a){a.addEventListener('click',function(e){
    var t=document.getElementById(a.getAttribute('data-jump'));if(!t)return;e.preventDefault();
    var h=document.querySelector('header'),hh=h?h.getBoundingClientRect().height:0;
    var smooth=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:Math.max(0,absTop(t)-hh-14),behavior:smooth?'smooth':'auto'});
    try{history.replaceState(null,'','#budget');}catch(_){}
    t.classList.remove('hl');void t.offsetWidth;t.classList.add('hl');
    var ti=$('#budgetTitle');if(ti)setTimeout(function(){ti.focus({preventScroll:true});},smooth?600:0);
  });});
  var amt=$('#bAmount');
  document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){amt.value=c.dataset.sum;document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false');});});});
  amt.addEventListener('input',function(){document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.sum===amt.value?'true':'false');});});
  $('#bAdd').addEventListener('click',function(){
    var v=parseInt(String(amt.value).replace(/\D/g,''),10);
    if(!v||v<1000){amt.focus();amt.closest('.fld').classList.add('err');toast('Введите сумму от 1 000 сом');return;}
    amt.closest('.fld').classList.remove('err');
    var w=$('#bWish').value.trim();
    add({key:'budget-'+v+'-'+w,kind:'budget',id:'budget',name:'Букет под мой бюджет',budget:v,wish:w,bouquet:true});
    amt.value='';$('#bWish').value='';document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed','false');});
  });
  document.querySelectorAll('.dcard').forEach(function(card){
    card.querySelector('.add').addEventListener('click',function(){add({key:card.dataset.id,kind:'decor',id:card.dataset.id,name:card.dataset.name});});
  });
  render();
})();

/* Живые данные из админки (Supabase). Если база недоступна — остаётся встроенный каталог. */
(function(){
  var SB='https://ujzkqzmxjgtgckbnlqji.supabase.co', KEY='sb_publishable_RTOnq5wVUwlBBF0II_0c1Q_WfcWCvzi';
  if(SB.indexOf('__')===0||!window.fetch)return;
  var H={apikey:KEY};if(/^eyJ/.test(KEY))H.Authorization='Bearer '+KEY;
  function get(p){
    var c=new AbortController();setTimeout(function(){c.abort();},6000);
    return fetch(SB+'/rest/v1/'+p,{headers:H,signal:c.signal,cache:'no-store'}).then(function(r){if(!r.ok)throw r.status;return r.json();});
  }
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function fmt(n){return n?String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' '):'';}
  function ddmm(d){if(!d)return'';var p=String(d).split('-');return p[2]+'.'+p[1]+'.'+p[0];}
  var ICON='';try{var b0=document.querySelector('.pcard .add svg');if(b0)ICON=b0.outerHTML;}catch(e){}
  function card(it){
    var p=it.confirmed_price||it.published_price,scope=it.price_scope||(it.section==='events'?'за фотозону':''),price;
    var sale=it.sale_price,badge='';
    if(p&&sale&&sale<p){badge='<span class="sale-badge">−'+Math.round((1-sale/p)*100)+'%</span>';
      price='<p class="pprice sale"><s class="old">'+fmt(p)+'</s><span>'+fmt(sale)+'</span> <small>сом'+(scope?' '+esc(scope):'')+'</small></p>';}
    else price=p?'<p class="pprice"><span>'+fmt(p)+'</span> <small>сом'+(scope?' '+esc(scope):'')+'</small></p>':'<p class="plabel">Цена по договорённости</p>';
    var conf=it.confirmed_price,pub=it.published_price;
    var data={id:it.id,name:it.name,section:it.section,source:it.source||'',published_price:pub||null,published_date:it.published_date||null,published_label:it.published_label||null,price_scope:it.price_scope||'',confirmed_price:conf||null,sale_price:sale||null,photo:it.photo};
    var el=document.createElement('article');
    el.className='pcard rv';el.setAttribute('data-in','1');el.setAttribute('data-item',JSON.stringify(data));
    el.innerHTML='<div class="pimg">'+badge+'<img loading="lazy" decoding="async" src="'+esc(it.photo)+'" alt="'+esc(it.alt||it.name)+'" width="821" height="1026"></div>'+
      '<div class="pbody"><h3 class="pname">'+esc(it.name)+'</h3>'+price+
      '<button type="button" class="add">'+ICON+'Добавить в заявку</button>'+'</div>';
    return el;
  }
  function items(list){
    var by={};list.forEach(function(it){if(it.photo)(by[it.section]=by[it.section]||[]).push(it);});
    document.querySelectorAll('[data-sec]').forEach(function(g){
      var sec=g.getAttribute('data-sec'),arr=by[sec]||[];
      g.querySelectorAll('.pcard').forEach(function(c){c.remove();});
      var before=g.querySelector('#budget')||g.querySelector('.dcard')||null;
      arr.forEach(function(it){var c=card(it);g.insertBefore(c,before);if(window.AF)window.AF.bind(c);});
      var s=g.closest('section');if(s&&sec!=='examples'&&sec!=='kyz')s.hidden=!arr.length;
    });
  }
  function replaceAll(pairs){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;
    while((n=w.nextNode())){var t=n.nodeValue,o=t;pairs.forEach(function(p){if(p[1]&&p[0]!==p[1])t=t.split(p[0]).join(p[1]);});if(t!==o)n.nodeValue=t;}
    document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href'),o=h;pairs.forEach(function(p){if(p[1]&&p[0]!==p[1])h=h.split(p[0]).join(p[1]);});if(h!==o)a.setAttribute('href',h);});
  }
  function settings(s){
    if(!s)return;
    var wa=String(s.whatsapp||'').replace(/\D/g,''),addr=(s.address||'').trim(),o=(s.hours_open||'').trim(),c=(s.hours_close||'').trim();
    var dwa=String(s.decor_phone||'').replace(/\D/g,'');
    var pairs=[];
    if(wa&&wa.length>=9){pairs.push(['996501210123',wa],['+996 501 210 123',s.phone_display||('+'+wa)]);}
    if(dwa&&dwa.length>=9){pairs.push(['996550232121',dwa],['+996 550 23 21 21',s.decor_phone_display||('+'+dwa)]);}
    if(addr){pairs.push(['ул. Алымбека Датка, 200',addr],['Алымбека Датка, 200',addr.replace(/^ул\.\s*/,'')]);}
    if(o&&c){pairs.push(['9:00–23:00',o+'–'+c],['9:00 до 23:00',o+' до '+c],['9–23',o.split(':')[0]+'–'+c.split(':')[0]]);}
    replaceAll(pairs);
    if(window.AF)window.AF.cfg(wa.length>=9?wa:null,addr||null);
    var old=document.getElementById('afBanner');if(old)old.remove();
    if(s.banner_on&&s.banner_text){
      var b=document.createElement('div');b.id='afBanner';
      b.setAttribute('style','position:relative;z-index:60;padding:10px 44px 10px 16px;background:linear-gradient(90deg,#F0B4D6,#E58FBF);color:#2A0F33;font-weight:800;font-size:15px;line-height:1.35;text-align:center');
      var t=document.createElement(s.banner_link?'a':'span');t.textContent=s.banner_text;
      if(s.banner_link){t.href=s.banner_link;t.style.color='inherit';t.style.textDecoration='underline';}
      var x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Закрыть');x.textContent='×';
      x.setAttribute('style','position:absolute;right:8px;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;background:transparent;color:#2A0F33;font-size:24px;cursor:pointer');
      x.onclick=function(){b.remove();};
      b.appendChild(t);b.appendChild(x);document.body.insertBefore(b,document.body.firstChild);
    }
  }
  get('settings?id=eq.1&select=*').then(function(r){settings(r[0]);}).catch(function(){});
  get('items?visible=eq.true&select=*&order=sort.asc,created_at.asc').then(items).catch(function(){});
})();
