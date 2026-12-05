/* Обезличенная аналитика Avenue Flowers: события, источник визита, заявки. */
(function(){
  if(window.AFX)return;
  var SB='https://ujzkqzmxjgtgckbnlqji.supabase.co',KEY='sb_publishable_RTOnq5wVUwlBBF0II_0c1Q_WfcWCvzi';
  var on=SB.indexOf('http')===0&&!!window.fetch;
  var test=false;
  try{
    var q0=new URLSearchParams(location.search);
    if(q0.get('af_test')==='1')localStorage.setItem('af_test','1');
    if(q0.get('af_test')==='0')localStorage.removeItem('af_test');
    test=localStorage.getItem('af_test')==='1';
  }catch(e){}
  var bot=!!navigator.webdriver||/bot|crawl|spider|slurp|lighthouse|headless|preview|pagespeed/i.test(navigator.userAgent||'');
  if(test||bot)on=false;
  function sid(){try{var v=sessionStorage.getItem('af_sid');if(!v){v=(Math.random().toString(36)+Math.random().toString(36)).replace(/[^a-z0-9]/g,'').slice(0,12);sessionStorage.setItem('af_sid',v);}return v;}catch(e){return null;}}
  function clean(v){return String(v||'').toLowerCase().replace(/[^a-z0-9_.\-]/g,'').slice(0,20);}
  function source(){
    try{var s0=sessionStorage.getItem('af_src');if(s0)return s0;}catch(e){}
    var r='',q;
    try{q=new URLSearchParams(location.search);}catch(e){q={get:function(){return null;}};}
    var us=clean(q.get('utm_source')),uc=clean(q.get('utm_campaign'));
    if(us)r=us+(uc?'/'+uc:'');
    else if(q.get('gclid'))r='google/ads';
    else{
      var h='';try{h=document.referrer?new URL(document.referrer).hostname:'';}catch(e){}
      if(h&&h!==location.hostname){
        if(/instagram\./.test(h))r='instagram';
        else if(/google\./.test(h))r='google';
        else if(/2gis\./.test(h))r='2gis';
        else if(/yandex\.|ya\.ru/.test(h))r='yandex';
        else if(/bing\./.test(h))r='bing';
        else if(/facebook\.|fb\.com|threads\./.test(h))r='facebook';
        else if(/whatsapp\./.test(h))r='whatsapp';
        else if(/netlify\.app$/.test(h))r='';
        else r=clean(h.replace(/^www\./,''));
      }
      if(!r&&q.get('fbclid'))r='meta';
    }
    if(!r){try{var ft=JSON.parse(localStorage.getItem('af_ft')||'null');if(ft&&Date.now()-ft.t<30*864e5)r=ft.s;}catch(e){}}
    else{try{localStorage.setItem('af_ft',JSON.stringify({s:r,t:Date.now()}));}catch(e){}}
    if(!r)r='direct';
    r=r.slice(0,40);
    try{sessionStorage.setItem('af_src',r);}catch(e){}
    return r;
  }
  var SRC=source();
  function post(path,body){
    if(!on)return;
    try{fetch(SB+'/rest/v1/'+path,{method:'POST',keepalive:true,headers:{apikey:KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(body)}).catch(function(){});}catch(e){}
  }
  function track(name,item){
    post('events',{name:name,item_id:item||null,sid:sid(),source:SRC});
    if(on&&window.gtag)try{gtag('event',name,item?{item_id:item}:{});}catch(e){}
  }
  function order(items,total,mode){
    if(!items||!items.length)return;
    post('orders',{items:items,total:Math.max(0,Math.round(total||0)),mode:mode==='pickup'?'pickup':'delivery',sid:sid(),source:SRC});
    track('whatsapp_click',items.length===1?items[0].id:null);
    if(on&&window.gtag)try{gtag('event','generate_lead',{value:total||0,currency:'KGS'});}catch(e){}
  }
  /* сторонняя аналитика грузится после первой отрисовки: не мешает LCP */
  function later(fn){var done=false,ev=['pointerdown','keydown','scroll','touchstart'];
    function go(){if(done)return;done=true;ev.forEach(function(e){removeEventListener(e,go,true);});try{fn();}catch(e){}}
    function arm(){setTimeout(go,4000);ev.forEach(function(e){addEventListener(e,go,{capture:true,passive:true,once:true});});}
    if(document.readyState==='complete')arm();else addEventListener('load',arm,{once:true});}
  window.AFX={on:on,test:test,source:SRC,sid:sid,track:track,order:order,later:later};
})();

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
    var cdv=(document.getElementById('fCard')||{value:''}).value.trim();
    var filled=[$('#fDate').value,$('#fTime').value,$('#fName').value.trim(),cdv,$('#fNote').value.trim()].filter(Boolean).length;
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
    var cd=(document.getElementById('fCard')||{value:''}).value.trim();
    if(nm)L.push('Имя: '+nm);if(cd)L.push('Текст открытки: '+cd);if(c)L.push('Пожелания: '+c);
    var fp=document.getElementById('fPhoto'),fa=document.getElementById('fAnon');
    if(fp&&fp.checked)L.push('Прошу прислать фото букета перед отправкой');
    if(fa&&fa.checked&&mode()==='delivery')L.push('Анонимная доставка — не называть отправителя');
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n'));
  }
  try{var t=new Date();$('#fDate').min=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');}catch(e){}
  ['#fAddr','#fDate','#fTime','#fName','#fCard','#fNote'].forEach(function(s){if(!$(s))return;$(s).addEventListener('input',function(){if(s==='#fAddr')$('#addrWrap').classList.remove('err');render();});});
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


(function(){
  var SB='https://ujzkqzmxjgtgckbnlqji.supabase.co', KEY='sb_publishable_RTOnq5wVUwlBBF0II_0c1Q_WfcWCvzi', WA='996501210123', SITE=location.origin+'/';
  var $=function(s){return document.querySelector(s);};
  function abs(p){return /^https?:/.test(p)?p:SITE+String(p).replace(/^\.?\//,'');}
  function fmt(n){return n?String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' '):'';}

  /* ===== аналитика: общий модуль track.js (AFX) ===== */
  var AFX=window.AFX||{on:false,track:function(){},order:function(){}};
  function track(name,item){AFX.track(name,item);}
  window.AFT=track;
  var ga4=false,cl=false;
  window.AFA={cfg:function(s){
    if(!s)return;
    var di=(s.delivery_info||'').trim(), pi=(s.pay_info||'').trim();
    if(di||pi){
      var fs=document.querySelector('#cartForm .fs');
      if(fs){
        var n=document.getElementById('delNote');
        if(!n){n=document.createElement('p');n.id='delNote';n.className='delnote';fs.appendChild(n);}
        n.textContent=[di?'Доставка: '+di:'',pi?'Оплата: '+pi:''].filter(Boolean).join(' · ');
      }
      document.querySelectorAll('[data-set="delivery_info"]').forEach(function(e){e.textContent=di;e.hidden=!di;});
      document.querySelectorAll('[data-set="pay_info"]').forEach(function(e){e.textContent=pi;e.hidden=!pi;});
    }
    services(s);
    var g=AFX.on?(s.ga4_id||'').trim():'', c=AFX.on?(s.clarity_id||'').trim():'';
    if(g&&!ga4&&/^G-[A-Z0-9]+$/i.test(g)){ga4=true;
      AFX.later(function(){var sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(g);document.head.appendChild(sc);});
      window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
      gtag('js',new Date());gtag('config',g,{anonymize_ip:true,allow_google_signals:false});
    }
    if(c&&!cl&&/^[a-z0-9]+$/i.test(c)){cl=true;
      (function(w,d,a,r,i){w[a]=w[a]||function(){(w[a].q=w[a].q||[]).push(arguments)};AFX.later(function(){var t=d.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;var y=d.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);});})(window,document,'clarity','script',c);
    }
  }};
  track('view');

  /* ===== доп. услуги: показываются только если владелец включил их в админке ===== */
  function services(s){
    var fs=document.querySelector('#cartForm .fs');if(!fs)return;
    var box=document.getElementById('svcBox');
    var list=[];
    if(s.svc_photo)list.push(['fPhoto','Прислать фото букета перед отправкой']);
    if(s.svc_anon)list.push(['fAnon','Анонимная доставка — не называть отправителя']);
    if(!list.length){if(box)box.remove();return;}
    if(!box){box=document.createElement('fieldset');box.id='svcBox';box.className='fs svc';fs.after(box);}
    box.innerHTML='<legend>Услуги</legend>';
    list.forEach(function(x){
      var l=document.createElement('label');l.className='opt';
      l.innerHTML='<input type="checkbox" id="'+x[0]+'"> ';l.appendChild(document.createTextNode(x[1]));
      box.appendChild(l);
    });
  }

  /* поля с личными данными не попадают в записи сеансов */
  ['#fAddr','#fName','#fNote','#fCard'].forEach(function(s){var el=$(s);if(el){el.setAttribute('data-clarity-mask','true');el.setAttribute('data-clarity-unmask','false');}});

  /* ===== разбор карточек ===== */
  var COLORS=[['бордов','Бордовые'],['розов','Розовые'],['бел','Белые'],['красн','Красные'],['голуб','Голубые'],['пудров','Пудровые'],['бирюзов','Бирюзовые'],['микс','Микс']];
  var CATS=[['examples','Букеты'],['combo','Комбо'],['toys','Игрушки'],['kyz','Кыз узатуу'],['events','Декор']];
  var BUCKETS=[['fl2000','Букеты до 2 000 сом',1,2001,1],['0-4000','до 4 000 сом',1,4000],['4000-8000','4 000–8 000',4000,8000],['8000-15000','8 000–15 000',8000,15000],['15000+','от 15 000',15000,1e9]];
  function meta(card){
    var it={};try{it=JSON.parse(card.getAttribute('data-item'))||{};}catch(e){}
    var p=it.confirmed_price||it.published_price||0;
    if(p&&it.sale_price&&it.sale_price<p)p=it.sale_price;
    var img=card.querySelector('img');
    var txt=((it.name||'')+' '+(img?img.alt:'')).toLowerCase();
    var col=[];COLORS.forEach(function(c){if(new RegExp('(^|[^а-яё])'+c[0],'i').test(txt))col.push(c[1]);});
    var occ=[];
    if(it.section==='kyz'||txt.indexOf('кыз узатуу')>=0)occ.push('Кыз узатуу');
    if(it.section==='events'||/свадеб|церемони|фотозон/.test(txt))occ.push('Свадьба и той');
    if(it.section==='toys'||it.section==='combo'||/игрушк|мишк|зайк|тедди/.test(txt))occ.push('С игрушкой');
    return {id:it.id,name:it.name,sec:it.section,price:p,photo:it.photo,sale:it.sale_price,base:it.confirmed_price||it.published_price||0,scope:it.price_scope||'',colors:col,occ:occ,stock:!!it.in_stock};
  }
  function cards(){return [].slice.call(document.querySelectorAll('.pcard[data-item]'));}

  /* ===== фильтры ===== */
  var state={cat:'',price:'',color:'',occ:'',sort:''};
  function chip(txt,val,group){
    var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=txt;
    b.setAttribute('aria-pressed','false');b.dataset.v=val;b.dataset.g=group;
    b.addEventListener('click',function(){state[group]=state[group]===val?'':val;build();apply();});
    return b;
  }
  function fill(box,list,group){
    if(!box)return;box.innerHTML='';
    list.forEach(function(x){box.appendChild(chip(x[1],x[0],group));});
    box.querySelectorAll('.chip').forEach(function(b){b.setAttribute('aria-pressed',state[group]===b.dataset.v?'true':'false');});
  }
  function build(){
    var all=cards().map(meta);
    var cats=CATS.filter(function(c){return all.some(function(m){return m.sec===c[0];});});
    fill($('#fCat'),cats.map(function(c){return [c[0],c[1]];}),'cat');
    var pr=BUCKETS.filter(function(b){return all.some(function(m){return inB(m,b);});}).map(function(b){return [b[0],b[1]];});
    fill($('#fPrice'),pr,'price');
    var cols=[];COLORS.forEach(function(c){if(all.some(function(m){return m.colors.indexOf(c[1])>=0;}))cols.push([c[1],c[1]]);});
    fill($('#fColor'),cols,'color');
    var oc=[];['Кыз узатуу','Свадьба и той','С игрушкой'].forEach(function(o){if(all.some(function(m){return m.occ.indexOf(o)>=0;}))oc.push([o,o]);});
    fill($('#fOcc'),oc,'occ');
  }
  function inB(m,b){return m.price>0&&m.price>=b[2]&&m.price<b[3]&&(!b[4]||m.sec==='examples'||m.sec==='combo');}
  function match(m){
    if(state.cat&&m.sec!==state.cat)return false;
    if(state.price){var b=BUCKETS.filter(function(x){return x[0]===state.price;})[0];if(b&&!inB(m,b))return false;}
    if(state.color&&m.colors.indexOf(state.color)<0)return false;
    if(state.occ&&m.occ.indexOf(state.occ)<0)return false;
    return true;
  }
  function apply(){
    var active=!!(state.cat||state.price||state.color||state.occ);
    var n=0;
    cards().forEach(function(c){
      if(c.closest('#instockGrid'))return;
      var m=meta(c),ok=match(m);c.hidden=!ok;if(ok)n++;
      if(state.sort){var k=state.sort==='asc'?m.price||1e9:-(m.price||0);c.style.order=Math.round(k);}
      else c.style.order='';
    });
    var bd=document.getElementById('budget');
    if(bd)bd.hidden=active&&!(state.cat==='examples'&&!state.price&&!state.color&&!state.occ);
    var dOk=!active||(state.cat==='kyz'&&!state.price&&!state.color)||(state.occ==='Кыз узатуу'&&!state.price&&!state.color&&!state.cat);
    document.querySelectorAll('.dcard').forEach(function(d){d.hidden=!dOk;});
    document.querySelectorAll('[data-sec]').forEach(function(g){
      var live=[].slice.call(g.querySelectorAll('.pcard,.dcard,#budget')).some(function(c){return !c.hidden;});
      g.hidden=!live;
      var pv=g.previousElementSibling;
      if(pv&&pv.classList.contains('subhead'))pv.hidden=!live;
      var s=g.closest('section');
      if(s&&s.id!=='instock'&&s.id!=='bouquets')s.hidden=!live;
    });
    var f=$('#fN');if(f)f.textContent=active?('Найдено: '+n):'';
    var r=$('#fReset');if(r)r.hidden=!active&&!state.sort;
    var none=$('#fNone');
    if(active&&!n){if(!none){none=document.createElement('p');none.id='fNone';none.className='f-none';none.textContent='По этим фильтрам ничего нет. Напишите в WhatsApp — флорист подберёт букет.';$('#flt').after(none);}none.hidden=false;}
    else if(none)none.hidden=true;
  }
  var ss=$('#fSort');if(ss)ss.addEventListener('change',function(){state.sort=ss.value;apply();});
  var rs=$('#fReset');if(rs)rs.addEventListener('click',function(){state={cat:'',price:'',color:'',occ:'',sort:''};if(ss)ss.value='';build();apply();});

  /* ===== наличие ===== */
  function stock(){
    var sec=$('#instock'),grid=$('#instockGrid');if(!sec||!grid)return;
    grid.innerHTML='';
    var any=false;
    cards().forEach(function(c){
      if(c.closest('#instockGrid'))return;
      var m=meta(c);if(!m.stock)return;
      var cl=c.cloneNode(true);cl.removeAttribute('id');cl.hidden=false;cl.style.order='';
      cl.removeAttribute('data-cro');
      var row=cl.querySelector('.prow');if(row){var a=row.querySelector('.add');if(a)row.parentNode.insertBefore(a,row);row.remove();}
      var pz=cl.querySelector('.pzoom');if(pz)pz.remove();
      grid.appendChild(cl);if(rawBind)rawBind(cl);deco(cl);any=true;
    });
    sec.hidden=!any;
  }

  /* ===== оформление карточки: бейдж наличия, зум, быстрый заказ ===== */
  function waText(m){
    var L=['Здравствуйте! Хочу заказать: '+m.name];
    if(m.price)L.push('Цена на сайте: '+fmt(m.price)+' сом'+(m.scope?' '+m.scope:''));
    if(m.photo)L.push('Фото: '+abs(m.photo));
    if(m.id)L.push('Ссылка: '+SITE+'#p-'+m.id);
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n'));
  }
  function deco(card){
    if(card.dataset.cro)return;card.dataset.cro='1';
    var m=meta(card);
    if(m.id)card.id=card.id||('p-'+m.id);
    var img=card.querySelector('.pimg');
    if(img){
      if(m.stock&&!img.querySelector('.stock-badge')){var sb=document.createElement('span');sb.className='stock-badge';sb.textContent='В наличии';img.appendChild(sb);}
      if(!img.querySelector('.pzoom')){var z=document.createElement('span');z.className='pzoom';z.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"></path></svg>';img.appendChild(z);}
      img.addEventListener('click',function(){open(card);});
    }
    var add=card.querySelector('.add');
    if(add&&!add.parentNode.classList.contains('prow')){
      var row=document.createElement('div');row.className='prow';
      add.parentNode.insertBefore(row,add);row.appendChild(add);
      var q=document.createElement('button');q.type='button';q.className='pq';q.setAttribute('aria-label','Заказать «'+(m.name||'')+'» в WhatsApp');
      q.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.3A8.5 8.5 0 1 1 21 11.5z"></path></svg>';
      q.addEventListener('click',function(){AFX.order([{id:m.id,name:m.name,q:1,price:m.price||0}],m.price||0,'delivery');window.open(waText(m),'_blank','noopener');});
      row.appendChild(q);
      add.addEventListener('click',function(){track('add_to_cart',m.id);});
    }
  }

  /* ===== просмотр фото ===== */
  var lb=null,cur=null,rawBind=null;
  function mk(){
    lb=document.createElement('div');lb.className='lb';lb.id='lb';lb.hidden=true;
    lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Фото букета');
    lb.innerHTML='<button type="button" class="lb-x" aria-label="Закрыть">×</button>'+
      '<button type="button" class="lb-prev" aria-label="Предыдущий">‹</button>'+
      '<button type="button" class="lb-next" aria-label="Следующий">›</button>'+
      '<figure class="lb-fig"><img alt=""><figcaption class="lb-cap"><b></b><span class="lb-price"></span>'+
      '<span class="lb-act"><button type="button" class="lb-add">Добавить в заявку</button><a class="lb-wa" target="_blank" rel="noopener noreferrer">Заказать в WhatsApp</a></span></figcaption></figure>';
    document.body.appendChild(lb);
    lb.querySelector('.lb-x').addEventListener('click',shut);
    lb.addEventListener('click',function(e){if(e.target===lb)shut();});
    lb.querySelector('.lb-prev').addEventListener('click',function(){step(-1);});
    lb.querySelector('.lb-next').addEventListener('click',function(){step(1);});
    lb.querySelector('.lb-add').addEventListener('click',function(){if(cur){var b=cur.querySelector('.add');if(b)b.click();}shut();});
    document.addEventListener('keydown',function(e){
      if(lb.hidden)return;
      if(e.key==='Escape')shut();else if(e.key==='ArrowLeft')step(-1);else if(e.key==='ArrowRight')step(1);
    });
  }
  function shown(){return cards().filter(function(c){return !c.hidden&&c.offsetParent!==null;});}
  function step(d){var l=shown(),i=l.indexOf(cur);if(i<0)return;var n=l[(i+d+l.length)%l.length];if(n)open(n);}
  function open(card){
    if(!lb)mk();
    cur=card;var m=meta(card);
    var im=card.querySelector('img');
    var f=lb.querySelector('img');f.src=im?im.src:'';f.alt=im?im.alt:'';
    lb.querySelector('b').textContent=m.name||'';
    var pz=lb.querySelector('.lb-price');
    if(m.sale&&m.base&&m.sale<m.base)pz.innerHTML='<s>'+fmt(m.base)+'</s>'+fmt(m.sale)+' сом';
    else pz.textContent=m.price?fmt(m.price)+' сом'+(m.scope?' '+m.scope:''):'Цена по договорённости';
    var wa=lb.querySelector('.lb-wa');wa.href=waText(m);
    wa.onclick=function(){AFX.order([{id:m.id,name:m.name,q:1,price:m.price||0}],m.price||0,'delivery');};
    var multi=shown().length>1;
    lb.querySelector('.lb-prev').hidden=!multi;lb.querySelector('.lb-next').hidden=!multi;
    lb.hidden=false;document.body.classList.add('lock');
    lb.querySelector('.lb-x').focus();
    track('item_view',m.id);
  }
  function shut(){if(lb){lb.hidden=true;document.body.classList.remove('lock');}if(cur){var i=cur.querySelector('.pimg');if(i&&i.focus)i.focus();}cur=null;}

  /* ===== допродажи в заявке ===== */
  function ups(){
    var form=$('#cartForm');if(!form)return;
    var box=$('#ups');
    var c=[];try{c=JSON.parse(localStorage.getItem('af_cart3')||'[]')||[];}catch(e){}
    var ids=c.map(function(x){return x.id;});
    var pool=cards().filter(function(x){if(x.closest('#instockGrid'))return false;var m=meta(x);return (m.sec==='toys')&&ids.indexOf(m.id)<0;}).slice(0,6);
    var need=c.length&&pool.length;
    if(!box){
      box=document.createElement('div');box.className='ups';box.id='ups';
      box.innerHTML='<h3>Добавить к букету</h3><ul class="ups-list"></ul>';
      var sum=document.getElementById('sumBox');
      if(sum&&sum.parentNode===form)sum.after(box);else form.insertBefore(box,form.firstChild);
    }
    box.hidden=!need;if(!need)return;
    var ul=box.querySelector('.ups-list');ul.innerHTML='';
    pool.slice(0,4).forEach(function(card){
      var m=meta(card);
      var li=document.createElement('li');
      var b=document.createElement('button');b.type='button';
      b.innerHTML='<img src="'+m.photo+'" alt="" loading="lazy"><span></span><small></small>';
      b.querySelector('span').textContent=m.name;
      b.querySelector('small').textContent=m.price?('+ '+fmt(m.price)+' сом'):'+ добавить';
      b.addEventListener('click',function(){var a=card.querySelector('.add');if(a)a.click();setTimeout(ups,60);});
      li.appendChild(b);ul.appendChild(li);
    });
  }

  /* ===== заявка: события и запись заказа ===== */
  var send=$('#cartSend');
  if(send)send.addEventListener('click',function(e){
    if(e.defaultPrevented)return;
    var c=[];try{c=JSON.parse(localStorage.getItem('af_cart3')||'[]')||[];}catch(e){}
    if(!c.length)return;
    var g=document.querySelector('input[name="get"]:checked');
    var tot=0,list=c.map(function(i){
      var p=i.kind==='confirmed'?i.price:(i.kind==='budget'?i.budget:(i.pub||0));
      tot+=(p||0)*i.q;return {id:i.id,name:i.name,q:i.q,price:p||0};
    });
    AFX.order(list,tot,g?g.value:'delivery');
  });
  document.querySelectorAll('[data-open-cart],#cartFab').forEach(function(b){b.addEventListener('click',function(){track('cart_open');setTimeout(ups,40);});});

  /* ===== прямые переходы в WhatsApp (без корзины) ===== */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');
    if(!a||a.id==='cartSend'||a.id==='abroadWa'||a.classList.contains('lb-wa'))return;
    track('whatsapp_click','chat');
  },true);

  /* ===== заказ из другой страны ===== */
  var ab=document.getElementById('abroadWa');
  if(ab){ab.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Здравствуйте! Хочу заказать букет в Ош из другой страны/города.\nПолучатель в Оше (адрес, телефон):\nДата:\nТекст открытки:');
    ab.addEventListener('click',function(){track('whatsapp_click','abroad');});}

  /* ===== связка с живыми данными ===== */
  function refresh(){cards().forEach(deco);build();apply();stock();ups();}
  if(window.AF&&window.AF.bind){
    rawBind=window.AF.bind;
    window.AF.bind=function(card){rawBind(card);deco(card);clearTimeout(refresh._t);refresh._t=setTimeout(refresh,120);};
  }
  refresh();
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
  var KY=document.documentElement.lang==='ky';
  function card(it){
    if(KY&&it.name_ky){it=Object.assign({},it,{name:it.name_ky,alt:it.name_ky});}
    if(it.photo&&!/^(https?:|\/)/.test(it.photo))it=Object.assign({},it,{photo:'/'+it.photo});
    var p=it.confirmed_price||it.published_price,scope=it.price_scope||(it.section==='events'?'за фотозону':''),price;
    var sale=it.sale_price,badge='';
    if(p&&sale&&sale<p){badge='<span class="sale-badge">−'+Math.round((1-sale/p)*100)+'%</span>';
      price='<p class="pprice sale"><s class="old">'+fmt(p)+'</s><span>'+fmt(sale)+'</span> <small>сом'+(scope?' '+esc(scope):'')+'</small></p>';}
    else price=p?'<p class="pprice"><span>'+fmt(p)+'</span> <small>сом'+(scope?' '+esc(scope):'')+'</small></p>':'<p class="plabel">Цена по договорённости</p>';
    var conf=it.confirmed_price,pub=it.published_price;
    var data={id:it.id,name:it.name,section:it.section,source:it.source||'',published_price:pub||null,published_date:it.published_date||null,published_label:it.published_label||null,price_scope:it.price_scope||'',confirmed_price:conf||null,sale_price:sale||null,photo:it.photo,in_stock:!!it.in_stock};
    var el=document.createElement('article');
    el.className='pcard rv';el.id='p-'+it.id;el.setAttribute('data-in','1');el.setAttribute('data-item',JSON.stringify(data));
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
    if(window.AFA)window.AFA.cfg(s);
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
