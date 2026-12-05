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
    var it={name:a.dataset.name,photo:a.dataset.photo};a.href=waLink(it,+a.dataset.price||0);});}
  function card(it){
    var p=it.confirmed_price||it.published_price,sale=it.sale_price,scope=it.price_scope||(it.section==='events'?(KY?'фотозона үчүн':'за фотозону'):''),price,badge='',final=p;
    if(p&&sale&&sale<p){final=sale;badge='<span class="sale-badge">−'+Math.round((1-sale/p)*100)+'%</span>';
      price='<p class="pprice sale"><s class="old">'+fmt(p)+'</s><span>'+fmt(sale)+'</span> <small>сом '+esc(scope)+'</small></p>';}
    else price=p?'<p class="pprice"><span>'+fmt(p)+'</span> <small>сом '+esc(scope)+'</small></p>':'<p class="plabel">'+(KY?'Баасы келишим боюнча':'Цена по договорённости')+'</p>';
    var el=document.createElement('article');el.className='pcard';
    el.innerHTML='<div class="pimg">'+badge+'<img loading="lazy" decoding="async" src="'+esc(abs(it.photo))+'" alt="'+esc(it.alt||it.name)+'" width="821" height="1026"></div><div class="pbody"><h3 class="pname">'+esc(it.name)+'</h3>'+price+
      '<a class="add wa-order" data-id="'+esc(it.id)+'" target="_blank" rel="noopener" href="'+esc(waLink(it,final))+'">'+(KY?'WhatsApp аркылуу буйрутма':'Заказать в WhatsApp')+'</a></div>';
    return el;
  }
  function settings(s){
    if(!s)return;var wa=String(s.whatsapp||'').replace(/\D/g,'');
    if(wa.length>=9){WA=wa;document.querySelectorAll('a[href*="wa.me/996501210123"]').forEach(function(a){a.href=a.href.replace('996501210123',wa);});
      document.querySelectorAll('[data-phone]').forEach(function(e){e.textContent=s.phone_display||('+'+wa);});}
    if(s.address)document.querySelectorAll('[data-addr]').forEach(function(e){e.textContent=s.address;});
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
  function sid(){try{var v=sessionStorage.getItem('af_sid');if(!v){v=Math.random().toString(36).slice(2,10);sessionStorage.setItem('af_sid',v);}return v;}catch(e){return null;}}
  function track(n,i){try{fetch(SB+'/rest/v1/events',{method:'POST',keepalive:true,headers:{apikey:KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({name:n,item_id:i||null,sid:sid()})}).catch(function(){});}catch(e){}
    if(window.gtag)try{gtag('event',n,i?{item_id:i}:{});}catch(e){}}
  track('view');
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a)track('whatsapp_click',a.dataset?a.dataset.id||null:null);},true);
  function an(s){
    var g=(s.ga4_id||'').trim(),c=(s.clarity_id||'').trim();
    if(g&&/^G-[A-Z0-9]+$/i.test(g)){var sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(g);document.head.appendChild(sc);
      window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config',g,{anonymize_ip:true,allow_google_signals:false});}
    if(c&&/^[a-z0-9]+$/i.test(c)){(function(w,d,a,r,i){w[a]=w[a]||function(){(w[a].q=w[a].q||[]).push(arguments)};var t=d.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;var y=d.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,'clarity','script',c);}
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
