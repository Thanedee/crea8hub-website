/* Crea8Hub newsletter prompt: a small card that appears once a visitor has read a while. */
(function(){
  if(window.__c8nl)return;window.__c8nl=1;
  var SRC='https://zgnp-zngp.maillist-manage.com/ua/Optin?od=11287ecdb225ff&zx=1383c82fc&lD=117f07a2f19ef1083&sD=117f07a2f19ef1089';
  var KEY='c8-nl';
  var DAY=864e5;
  var path=location.pathname;
  if(/^\/(newsletter|privacy-policy|preview)\//.test(path))return;
  function get(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
  var st=get();
  if(st&&st.until&&Date.now()<st.until)return;

  var shown=false,timer,box;
  var isPost=/^\/blog\/[^\/]+\/$/.test(path);
  var NEED=isPost?0.6:0.5;

  var css='\
.nlp{position:fixed;right:20px;bottom:20px;z-index:150;width:380px;max-width:calc(100vw - 24px);background:#000;color:#fff;border:1px solid rgba(255,255,255,.16);font-family:Lato,"Helvetica Neue",Arial,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.45);transform:translateY(16px);opacity:0;transition:transform .3s ease,opacity .3s ease}\
.nlp.on{transform:none;opacity:1}\
.nlp *{box-sizing:border-box}\
.nlp-in{padding:20px 20px 12px}\
.nlp-x{position:absolute;top:10px;right:10px;width:34px;height:34px;border:0;border-radius:50%;background:none;color:#cfcfc9;cursor:pointer;display:flex;align-items:center;justify-content:center}\
.nlp-x:hover{color:#000;background:#84c226}\
.nlp-x svg{width:14px;height:14px}\
.nlp .nlp-k{font-family:Raleway,Arial,sans-serif;font-weight:700;font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:#84c226;margin:0 0 8px;line-height:1.3}\
.nlp h2{font-family:Raleway,Arial,sans-serif;font-weight:800;font-size:21px;line-height:1.15;margin:0 34px 8px 0;color:#fff;text-transform:none;letter-spacing:-.01em}\
.nlp p{margin:0;font-size:14.5px;line-height:1.5;color:#cfcfc9}\
.nlp iframe{display:block;width:100%;height:150px;border:0;margin:10px 0 0}\
.nlp .nlp-foot{display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#8f8f8a;padding:0 2px 4px}\
.nlp-foot a,.nlp-foot button{color:#b9b9b4;background:none;border:0;padding:0;font:inherit;cursor:pointer;text-decoration:underline}\
@media(max-width:600px){.nlp{right:0;left:0;bottom:0;width:auto;max-width:none;border-left:0;border-right:0;border-bottom:0}.nlp-in{padding:16px 16px 8px}.nlp h2{font-size:19px}.nlp p{font-size:14px}}\
@media(prefers-reduced-motion:reduce){.nlp{transition:none}}\
@media print{.nlp{display:none!important}}';

  function blocked(){
    if(document.querySelector('.lt.on'))return true;
    var c=document.querySelector('.c8c');
    if(c&&c.offsetParent!==null&&getComputedStyle(c).display!=='none'&&getComputedStyle(c).visibility!=='hidden')return true;
    return false;
  }

  function show(){
    if(shown)return;
    if(blocked()){clearTimeout(timer);timer=setTimeout(show,8000);return}
    shown=true;cleanup();
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    box=document.createElement('aside');box.className='nlp';box.setAttribute('aria-labelledby','nlp-t');
    box.innerHTML='<button class="nlp-x" type="button" aria-label="Close"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>'+
      '<div class="nlp-in"><p class="nlp-k">The Crea8Hub newsletter</p><h2 id="nlp-t">Your monthly marketing calendar</h2>'+
      '<p>The key dates coming up in Nigeria, a campaign idea for each, and our newest free tools. Once a month.</p>'+
      '<iframe src="'+SRC+'" title="Subscribe to the Crea8Hub newsletter" loading="lazy"></iframe>'+
      '<div class="nlp-foot"><span>We’ll email you once to confirm. <a href="/privacy-policy/#s5">Privacy policy</a></span><button type="button" class="nlp-no">No thanks</button></div></div>';
    document.body.appendChild(box);
    requestAnimationFrame(function(){requestAnimationFrame(function(){box.classList.add('on')})});
    box.querySelector('.nlp-x').onclick=function(){close(14)};
    box.querySelector('.nlp-no').onclick=function(){close(30)};
    document.addEventListener('keydown',esc);
    // Someone who clicks into the form is treated as interested; don't show again for 90 days.
    window.addEventListener('blur',function(){setTimeout(function(){if(document.activeElement&&document.activeElement.tagName==='IFRAME'&&box.contains(document.activeElement)){set({until:Date.now()+90*DAY,why:'engaged'});track('newsletter_prompt_engaged')}},0)});
    set({until:Date.now()+14*DAY,why:'shown'});
    track('newsletter_prompt_shown');
  }
  function esc(e){if(e.key==='Escape'&&box&&box.classList.contains('on'))close(14)}
  function close(days){
    var cur=get();
    if(!(cur&&cur.why==='engaged'))set({until:Date.now()+days*DAY,why:'closed'});
    box.classList.remove('on');document.removeEventListener('keydown',esc);
    setTimeout(function(){box&&box.remove()},350);
  }
  function track(n){try{if(window.gtag)window.gtag('event',n,{page_path:path})}catch(e){}}

  function onScroll(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    if(max>200&&(h.scrollTop||document.body.scrollTop)/max>=NEED)show();
  }
  function cleanup(){window.removeEventListener('scroll',onScroll);clearTimeout(timer)}
  window.addEventListener('scroll',onScroll,{passive:true});
  timer=setTimeout(show,isPost?60000:30000);
  window.c8nl={show:function(){shown=false;show()}};
})();
