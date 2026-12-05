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

/* Подстраницы: живые цены/фото из админки + контакты. Кнопка заказа открывает WhatsApp. */
(function(){
  var SB='https://ujzkqzmxjgtgckbnlqji.supabase.co',KEY='sb_publishable_RTOnq5wVUwlBBF0II_0c1Q_WfcWCvzi',WA='996501210123';
  var KY=document.documentElement.lang==='ky';
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
  function abs(p){return /^https?:/.test(p)?p:location.origin+'/'+String(p).replace(/^\.?\//,'').replace(/^(\.\.\/)+/,'');}
  function waLink(it,price){
    var t=(KY?'Саламатсызбы! Сайттан буйрутма берейин дедим: ':'Здравствуйте! Хочу заказать с сайта: ')+it.name+(price?' — '+fmt(price)+' сом':'')+'\n'+(KY?'Сүрөт: ':'Фото: ')+abs(it.photo);
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
  }
  function bindStatic(){document.querySelectorAll('a.wa-order[data-name]').forEach(function(a){
    var it={name:a.dataset.name,photo:a.dataset.photo};a.href=waLink(it,+a.dataset.price||0);});
    var ab=document.querySelector('[data-abroad]');
    if(ab)ab.href='https://wa.me/'+WA+'?text='+encodeURIComponent(KY?'Саламатсызбы! Ошко чет өлкөдөн/башка шаардан букет буйрутма кылгым келет.\nАлуучунун дареги жана телефону:\nКүнү:\nОткрыткага текст:':'Здравствуйте! Хочу заказать букет в Ош из другой страны/города.\nПолучатель в Оше (адрес, телефон):\nДата:\nТекст открытки:');}
  function card(it){
    var p=it.confirmed_price||it.published_price,sale=it.sale_price,scope=it.price_scope||(it.section==='events'?(KY?'фотозона үчүн':'за фотозону'):''),price,badge='',final=p;
    if(p&&sale&&sale<p){final=sale;badge='<span class="sale-badge">−'+Math.round((1-sale/p)*100)+'%</span>';
      price='<p class="pprice sale"><s class="old">'+fmt(p)+'</s><span>'+fmt(sale)+'</span> <small>сом '+esc(scope)+'</small></p>';}
    else price=p?'<p class="pprice"><span>'+fmt(p)+'</span> <small>сом '+esc(scope)+'</small></p>':'<p class="plabel">'+(KY?'Баасы келишим боюнча':'Цена по договорённости')+'</p>';
    var title=KY&&it.name_ky?it.name_ky:it.name, wn=KY&&it.name_ky?it.name_ky+' ('+it.name+')':it.name;
    if(KY&&scope==='за весь комплект')scope='бүт топтом үчүн';
    var el=document.createElement('article');el.className='pcard';
    el.innerHTML='<div class="pimg">'+badge+'<img loading="lazy" decoding="async" src="'+esc(abs(it.photo))+'" alt="'+esc(KY?title:(it.alt||it.name))+'" width="821" height="1026"></div><div class="pbody"><h3 class="pname">'+esc(title)+'</h3>'+price+
      '<a class="add wa-order" data-id="'+esc(it.id)+'" data-price="'+(final||0)+'" data-oname="'+esc(it.name)+'" target="_blank" rel="noopener" href="'+esc(waLink({name:wn,photo:it.photo},final))+'">'+(KY?'WhatsApp аркылуу буйрутма':'Заказать в WhatsApp')+'</a></div>';
    return el;
  }
  function settings(s){
    if(!s)return;var wa=String(s.whatsapp||'').replace(/\D/g,'');
    if(wa.length>=9){WA=wa;document.querySelectorAll('a[href*="wa.me/996501210123"]').forEach(function(a){a.href=a.href.replace('996501210123',wa);});
      document.querySelectorAll('[data-phone]').forEach(function(e){e.textContent=s.phone_display||('+'+wa);});}
    if(s.address&&!KY)document.querySelectorAll('[data-addr]').forEach(function(e){e.textContent=s.address;});
    if(s.hours_open&&s.hours_close)document.querySelectorAll('[data-hours]').forEach(function(e){e.textContent=s.hours_open+'–'+s.hours_close;});
    var di=(s.delivery_info||'').trim(),pi=(s.pay_info||'').trim();
    document.querySelectorAll('[data-set="delivery_info"]').forEach(function(e){e.textContent=di;e.closest('li,p,div').hidden=!di;});
    document.querySelectorAll('[data-set="pay_info"]').forEach(function(e){e.textContent=pi;e.closest('li,p,div').hidden=!pi;});
    if(window.AN)window.AN(s);
    bindStatic();
  }
  bindStatic();
  if(SB.indexOf('__')===0||!window.fetch)return;
  var H={apikey:KEY};
  var AFX=window.AFX||{on:false,track:function(){},order:function(){}};
  AFX.track('view');
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');if(!a)return;
    if(a.classList.contains('wa-order')){var nm=a.dataset.oname||a.dataset.name||'',pr=+a.dataset.price||0;
      AFX.order([{id:a.dataset.id||null,name:nm,q:1,price:pr}],pr,'delivery');}
    else AFX.track('whatsapp_click',a.hasAttribute('data-abroad')?'abroad':'chat');
  },true);
  function an(s){
    if(!AFX.on)return;
    var g=(s.ga4_id||'').trim(),c=(s.clarity_id||'').trim();
    if(g&&/^G-[A-Z0-9]+$/i.test(g)){AFX.later(function(){var sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(g);document.head.appendChild(sc);});
      window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config',g,{anonymize_ip:true,allow_google_signals:false});}
    if(c&&/^[a-z0-9]+$/i.test(c)){(function(w,d,a,r,i){w[a]=w[a]||function(){(w[a].q=w[a].q||[]).push(arguments)};AFX.later(function(){var t=d.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;var y=d.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);});})(window,document,'clarity','script',c);}
  }
  function get(p){var c=new AbortController();setTimeout(function(){c.abort();},6000);return fetch(SB+'/rest/v1/'+p,{headers:H,signal:c.signal,cache:'no-store'}).then(function(r){if(!r.ok)throw r.status;return r.json();});}
  window.AN=an;
  get('settings?id=eq.1&select=*').then(function(r){settings(r[0]);}).catch(function(){}).then(function(){
    var grids=document.querySelectorAll('[data-live]');if(!grids.length)return;
    get('items?visible=eq.true&select=*&order=sort.asc,created_at.asc').then(function(list){
      grids.forEach(function(g){var secs=g.getAttribute('data-live').split(','),arr=list.filter(function(i){return i.photo&&secs.indexOf(i.section)>=0;});
        if(!arr.length)return;g.innerHTML='';arr.forEach(function(it){g.appendChild(card(it));});});
    }).catch(function(){});
  });
})();
