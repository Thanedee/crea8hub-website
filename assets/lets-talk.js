/* Crea8Hub "Let's talk" panel. Opens from the header button, any [data-talk] element or a #talk link. */
(function(){
  if(window.__c8talk)return;window.__c8talk=1;
  var KEY='b95e6710-46ed-4d03-9cc9-b4fd565e7ec3';
  var WA='2348060599741';
  var MAIL='info@crea8hub.com';
  var BOOK='https://crea8hub.zohobookings.com/5011971000000037010';
  var SERVICES=['Social media marketing','Branding','Video production','Google & Meta ads','Influencer marketing','Fintech marketing','Digital skills training'];
  var JOBS=['An internship','A role when one opens','Freelance work'];
  var STAGES=['We’d like to get to know you first','We have a few ideas','We have a clear brief'];

  var css='\
.lt{position:fixed;inset:0;z-index:200;display:none;font-family:Lato,"Helvetica Neue",Arial,sans-serif;color:#fff}\
.lt.on{display:block}\
.lt-bg{position:absolute;inset:0;background:rgba(0,0,0,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}\
.lt-sc{position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch}\
.lt-in{position:relative;max-width:880px;margin:0 auto;padding:96px clamp(18px,5vw,40px) 72px}\
.lt *{box-sizing:border-box}\
.lt-x{position:fixed;top:18px;right:clamp(14px,3vw,28px);width:52px;height:52px;border-radius:50%;border:0;background:#84c226;color:#000;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2}\
.lt-x svg{width:18px;height:18px}\
.lt-back{width:52px;height:52px;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:none;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;margin-bottom:28px}\
.lt-back svg{width:18px;height:18px}\
.lt-k{font-family:Raleway,Arial,sans-serif;font-weight:700;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:#84c226;margin:0 0 14px}\
.lt h2{font-family:Raleway,Arial,sans-serif;font-weight:800;font-size:clamp(32px,5.4vw,56px);line-height:1.02;letter-spacing:-.02em;margin:0 0 34px;color:#fff}\
.lt-doors{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}\
.lt-door{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;text-align:left;background:#121212;border:1px solid rgba(255,255,255,.14);color:#fff;padding:22px 70px 26px 22px;cursor:pointer;font:inherit;min-height:150px}\
.lt-door:hover,.lt-door:focus-visible{border-color:#84c226;outline:0}\
.lt-door small{display:block;font-family:Raleway,Arial,sans-serif;font-weight:700;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#84c226;margin-bottom:16px}\
.lt-door b{display:block;font-family:Raleway,Arial,sans-serif;font-weight:700;font-size:22px;line-height:1.2}\
.lt-door i{position:absolute;right:20px;top:20px;width:40px;height:40px;border-radius:50%;background:#84c226;color:#000;display:flex;align-items:center;justify-content:center;font-style:normal}\
.lt-door i svg{width:16px;height:16px}\
.lt-hi{grid-column:1/-1;cursor:default;padding-right:22px;flex-direction:row;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:18px}\
.lt-hi:hover{border-color:rgba(255,255,255,.14)}\
.lt-chips{display:flex;flex-wrap:wrap;gap:10px}\
.lt-chip{display:block;background:#fff;color:#000;text-decoration:none;padding:10px 14px;font-family:Raleway,Arial,sans-serif;font-weight:700;font-size:13px;line-height:1.3}\
.lt-chip span{display:block;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#4a4a46;font-weight:700}\
.lt-chip:hover{background:#84c226}\
.lt-row{display:grid;grid-template-columns:44px 210px 1fr;gap:16px;align-items:start;background:#121212;border:1px solid rgba(255,255,255,.14);padding:16px 18px;margin-bottom:10px}\
.lt-row:focus-within{border-color:#84c226}\
.lt-n{font-family:Raleway,Arial,sans-serif;font-weight:700;font-size:14px;color:#8d8d88;padding-top:2px}\
.lt-l{font-family:Raleway,Arial,sans-serif;font-weight:700;font-size:16px;line-height:1.3;padding-top:2px}\
.lt-l em{font-style:normal;color:#84c226}\
.lt-l span{display:block;font-family:Lato,Arial,sans-serif;font-weight:400;font-size:13px;color:#a9a9a3;margin-top:4px}\
.lt input[type=text],.lt input[type=email],.lt input[type=tel],.lt input[type=url],.lt textarea{width:100%;background:none;border:0;border-bottom:1px solid rgba(255,255,255,.25);color:#fff;font:inherit;font-size:16px;padding:4px 0 8px;outline:0;border-radius:0}\
.lt textarea{min-height:110px;resize:vertical}\
.lt input::placeholder,.lt textarea::placeholder{color:#6f6f6a}\
.lt input:focus,.lt textarea:focus{border-bottom-color:#84c226}\
.lt-stage{grid-template-columns:44px 1fr}\
.lt-stage .lt-l{font-size:clamp(22px,3vw,30px);font-weight:800;margin-bottom:20px}\
.lt-track{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\
.lt-track::before{content:"";position:absolute;left:8px;right:8px;top:8px;border-top:1px dashed rgba(255,255,255,.3)}\
.lt-track label{position:relative;cursor:pointer;padding-top:28px;font-family:Raleway,Arial,sans-serif;font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;line-height:1.4;color:#a9a9a3}\
.lt-track label:nth-child(2){text-align:center}.lt-track label:nth-child(3){text-align:right}\
.lt-track input{position:absolute;opacity:0;pointer-events:none}\
.lt-track label::before{content:"";position:absolute;top:0;width:16px;height:16px;border-radius:50%;background:#000;border:2px solid rgba(255,255,255,.5)}\
.lt-track label:nth-child(1)::before{left:0}.lt-track label:nth-child(2)::before{left:calc(50% - 8px)}.lt-track label:nth-child(3)::before{right:0}\
.lt-track label:has(input:checked){color:#fff}\
.lt-track label:has(input:checked)::before{background:#84c226;border-color:#84c226}\
.lt-track label:has(input:focus-visible)::before{box-shadow:0 0 0 3px rgba(132,194,38,.5)}\
.lt-svc{display:grid;grid-template-columns:1fr 1fr;gap:10px 18px}\
.lt-svc label{display:flex;gap:10px;align-items:center;cursor:pointer;font-size:15px}\
.lt-svc input{appearance:none;-webkit-appearance:none;width:18px;height:18px;border-radius:50%;border:1.5px solid rgba(255,255,255,.6);margin:0;flex:none;cursor:pointer}\
.lt-svc input:checked{background:#84c226;border-color:#84c226;box-shadow:inset 0 0 0 3px #121212}\
.lt-svc input:focus-visible{outline:2px solid #84c226;outline-offset:2px}\
.lt-act{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:22px}\
.lt-btn{font-family:Raleway,Arial,sans-serif;font-weight:700;font-size:12px;letter-spacing:.14em;text-transform:uppercase;border-radius:999px;padding:16px 24px;cursor:pointer;border:1.5px solid #84c226;background:#84c226;color:#000;line-height:1}\
.lt-btn.ghost{background:none;color:#fff;border-color:rgba(255,255,255,.6)}\
.lt-btn:hover{background:#c3d92b;border-color:#c3d92b;color:#000}\
.lt-btn[disabled]{opacity:.6;cursor:wait}\
.lt-small{font-size:13.5px;color:#a9a9a3;margin:16px 0 0;line-height:1.5}\
.lt-small a{color:#fff;text-decoration:underline}\
.lt-err{color:#ff8a7a;font-size:14px;margin:12px 0 0;min-height:1em}\
.lt-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}\
.lt-done p{font-size:18px;line-height:1.6;max-width:56ch;color:#d9d9d4;margin:0 0 26px}\
@media(max-width:700px){.lt-in{padding-top:84px}.lt-doors{grid-template-columns:1fr}.lt-door{min-height:0}.lt-row{grid-template-columns:30px 1fr;gap:6px 10px}.lt-row>:nth-child(3){grid-column:2}.lt-stage>:nth-child(2){grid-column:2}.lt-svc{grid-template-columns:1fr}.lt-track label{font-size:10.5px;letter-spacing:.06em}}\
@media(prefers-reduced-motion:no-preference){.lt.on .lt-in{animation:ltIn .28s ease-out}@keyframes ltIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}}';

  var ARROW='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  var UP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14V3M4 7l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  var X='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  var root,scroller,inner,lastFocus;
  function build(){
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    root=document.createElement('div');root.className='lt';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Let’s talk');
    root.innerHTML='<div class="lt-bg"></div><button class="lt-x" type="button" aria-label="Close">'+X+'</button><div class="lt-sc"><div class="lt-in"></div></div>';
    document.body.appendChild(root);
    scroller=root.querySelector('.lt-sc');inner=root.querySelector('.lt-in');
    root.querySelector('.lt-x').onclick=close;
    root.querySelector('.lt-bg').onclick=close;
    root.addEventListener('keydown',function(e){
      if(e.key==='Escape'){close();return}
      if(e.key!=='Tab')return;
      var f=[].slice.call(root.querySelectorAll('button,a[href],input:not(.lt-hp input),textarea')).filter(function(el){return el.offsetParent!==null||el.classList.contains('lt-x')});
      if(!f.length)return;var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
    });
  }

  function doors(){
    inner.innerHTML='<p class="lt-k">Let’s talk</p><h2>Hello. Good to meet you.</h2>'+
    '<div class="lt-doors">'+
      '<button class="lt-door" type="button" data-go="work"><small>Projects</small><b>I’d like to work with Crea8Hub.</b><i>'+ARROW+'</i></button>'+
      '<button class="lt-door" type="button" data-go="train"><small>Training</small><b>I want to learn digital skills.</b><i>'+ARROW+'</i></button>'+
      '<button class="lt-door" type="button" data-go="join"><small>Careers</small><b>I’d like to be a Crea8or.</b><i>'+ARROW+'</i></button>'+
      '<div class="lt-door lt-hi"><div><small>Anything else</small><b>Just saying hi.</b></div><div class="lt-chips">'+
        '<a class="lt-chip" href="mailto:'+MAIL+'"><span>Email</span>'+MAIL+'</a>'+
        '<a class="lt-chip" href="https://wa.me/'+WA+'" target="_blank" rel="noopener"><span>WhatsApp</span>+234 806 059 9741</a>'+
        '<a class="lt-chip" href="tel:+'+WA+'"><span>Call</span>0806 059 9741</a>'+
      '</div></div>'+
    '</div>';
    [].forEach.call(inner.querySelectorAll('[data-go]'),function(b){b.onclick=function(){form(b.getAttribute('data-go'))}});
    var f=inner.querySelector('.lt-door');f&&f.focus();
  }

  function row(n,label,field){return '<div class="lt-row"><div class="lt-n">'+n+'</div><label class="lt-l" for="'+field.id+'">'+label+'</label><div>'+field.html+'</div></div>'}
  function inp(id,type,ph,req,ac){return{id:id,html:'<input id="'+id+'" name="'+id+'" type="'+type+'" placeholder="'+ph+'"'+(req?' required':'')+(ac?' autocomplete="'+ac+'"':'')+'>'}}

  function form(mode){
    var work=mode==='work',join=mode==='join',n=0,num=function(){n++;return(n<10?'0':'')+n};
    var h='<button class="lt-back" type="button" aria-label="Back">'+UP+'</button><form class="lt-form" novalidate>';
    if(work){
      h+='<div class="lt-row lt-stage"><div class="lt-n">'+num()+'</div><fieldset style="border:0;margin:0;padding:0;min-width:0"><legend class="lt-l">Where are you with the project?</legend><div class="lt-track">'+
        STAGES.map(function(s,i){return '<label><input type="radio" name="stage" value="'+esc(s)+'"'+(i===0?' checked':'')+'>'+s+'</label>'}).join('')+
      '</div></fieldset></div>';
    }else if(join){
      h+='<p class="lt-k">Careers</p><h2 style="margin-bottom:28px">Join the Crea8ors.</h2>'+
      '<div class="lt-row lt-stage"><div class="lt-n">'+num()+'</div><fieldset style="border:0;margin:0;padding:0;min-width:0"><legend class="lt-l">What are you looking for?</legend><div class="lt-track">'+
        JOBS.map(function(s,i){return '<label><input type="radio" name="stage" value="'+esc(s)+'"'+(i===0?' checked':'')+'>'+s+'</label>'}).join('')+
      '</div></fieldset></div>';
    }else{
      h+='<p class="lt-k">Training</p><h2 style="margin-bottom:28px">Tell us what you’d like to learn.</h2>';
    }
    h+=row(num(),'Full name<em>*</em>',inp('lt-name','text','Your name',1,'name'));
    h+=row(num(),'Email<em>*</em>',inp('lt-email','email','you@company.com',1,'email'));
    h+=row(num(),'WhatsApp number<span>So we can reply where you are.</span>',inp('lt-phone','tel','0803 000 0000',0,'tel'));
    if(work)h+=row(num(),'Company<em>*</em>',inp('lt-company','text','Company or brand',1,'organization'));
    if(join)h+=row(num(),'Link to your work<em>*</em><span>Portfolio, CV, showreel or a Google Drive folder.</span>',inp('lt-link','url','https://',1,'url'));
    h+=row(num(),work?'Tell us about it<span>As much or as little as you like.</span>':join?'Tell us about you<span>What you do, what you want to learn, and when you could start.</span>':'What would you like to learn?<span>A skill, a course, or training for your team.</span>',{id:'lt-note',html:'<textarea id="lt-note" name="lt-note" placeholder="Write here"></textarea>'});
    if(work){
      h+=row(num(),'Link to a brief<span>Optional. A Google Drive, Dropbox or website link.</span>',inp('lt-link','url','https://',0,'url'));
      h+='<div class="lt-row"><div class="lt-n">'+num()+'</div><div class="lt-l" id="lt-svc-l">What do you need?<span>Tick any that apply.</span></div><div class="lt-svc" role="group" aria-labelledby="lt-svc-l">'+
        SERVICES.map(function(s){return '<label><input type="checkbox" name="svc" value="'+esc(s)+'">'+esc(s)+'</label>'}).join('')+'</div></div>';
    }
    h+='<div class="lt-hp" aria-hidden="true"><input type="checkbox" name="botcheck" tabindex="-1"></div>'+
      '<div class="lt-act"><button class="lt-btn" type="submit" data-via="email">Send by email</button><button class="lt-btn ghost" type="submit" data-via="whatsapp">Send on WhatsApp</button></div>'+
      '<p class="lt-err" role="alert"></p>'+
      '<p class="lt-small">Rather talk it through? <a href="'+BOOK+'" target="_blank" rel="noopener">Book a free 30-minute call</a>. We only use your details to reply to you. See our <a href="/privacy-policy/">privacy policy</a>.</p>'+
    '</form>';
    inner.innerHTML=h;scroller.scrollTop=0;
    inner.querySelector('.lt-back').onclick=doors;
    var fm=inner.querySelector('form'),via='email';
    [].forEach.call(fm.querySelectorAll('[data-via]'),function(b){b.onclick=function(){via=b.getAttribute('data-via')}});
    fm.onsubmit=function(e){e.preventDefault();send(fm,mode,via)};
    var first=fm.querySelector(work?'input[name=stage]:checked':'#lt-name');first&&first.focus();
  }

  function val(fm,id){var el=fm.querySelector('#'+id);return el?el.value.trim():''}

  function send(fm,mode,via){
    var err=fm.querySelector('.lt-err');err.textContent='';
    var d={name:val(fm,'lt-name'),email:val(fm,'lt-email'),phone:val(fm,'lt-phone'),company:val(fm,'lt-company'),note:val(fm,'lt-note'),link:val(fm,'lt-link')};
    var stage=fm.querySelector('input[name=stage]:checked');d.stage=stage?stage.value:'';
    d.services=[].map.call(fm.querySelectorAll('input[name=svc]:checked'),function(c){return c.value}).join(', ');
    var work=mode==='work';
    var missing=[];
    if(!d.name)missing.push('your name');
    if(via==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))missing.push('a valid email');
    if(work&&!d.company)missing.push('your company');
    if(mode==='join'&&!d.link)missing.push('a link to your work');
    if(missing.length){err.textContent='Please add '+(missing.length>1?missing.slice(0,-1).join(', ')+' and '+missing[missing.length-1]:missing[0])+'.';var bad=fm.querySelector(!d.name?'#lt-name':(via==='email'&&missing.indexOf('a valid email')>-1)?'#lt-email':(work?'#lt-company':'#lt-link'));bad&&bad.focus();return}
    var topic=work?'Project enquiry':mode==='join'?'Careers application':'Training enquiry';
    var lines=[topic,'Name: '+d.name];
    if(d.company)lines.push('Company: '+d.company);
    if(d.email)lines.push('Email: '+d.email);
    if(d.phone)lines.push('WhatsApp: '+d.phone);
    if(d.stage)lines.push((mode==='join'?'Looking for: ':'Stage: ')+d.stage);
    if(d.services)lines.push('Needs: '+d.services);
    if(d.link)lines.push((mode==='join'?'Work: ':'Brief: ')+d.link);
    if(d.note)lines.push('','Message:',d.note);
    track(via,mode);
    if(via==='whatsapp'){
      window.open('https://wa.me/'+WA+'?text='+encodeURIComponent('Hi Crea8Hub, I came from your website.\n\n'+lines.join('\n')),'_blank','noopener');
      done(d.name,'whatsapp');return;
    }
    if(fm.querySelector('[name=botcheck]').checked)return;
    var btns=fm.querySelectorAll('.lt-btn');[].forEach.call(btns,function(b){b.disabled=true});
    var sb=fm.querySelector('[data-via=email]');var old=sb.textContent;sb.textContent='Sending…';
    var body={access_key:KEY,subject:topic+' from '+d.name+(d.company?' ('+d.company+')':''),from_name:'Crea8Hub website',replyto:d.email,
      'Enquiry type':topic,'Name':d.name,'Email':d.email,'WhatsApp':d.phone||'-','Company':d.company||'-','Stage':d.stage||'-','Needs':d.services||'-','Link':d.link||'-','Message':d.note||'-','Page':location.href,botcheck:false};
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)})
      .then(function(r){return r.json().then(function(j){if(!r.ok||!j.success)throw new Error(j.message||'fail');return j})})
      .then(function(){done(d.name,'email')})
      .catch(function(){[].forEach.call(btns,function(b){b.disabled=false});sb.textContent=old;
        err.innerHTML='That didn’t go through. Please try again, send it on WhatsApp, or email <a href="mailto:'+MAIL+'" style="color:#fff">'+MAIL+'</a>.'});
  }

  function done(name,via){
    var first=esc(name.split(/\s+/)[0]);
    inner.innerHTML='<div class="lt-done"><p class="lt-k">'+(via==='email'?'Message sent':'Over to WhatsApp')+'</p><h2>Thanks, '+first+'.</h2><p>'+
      (via==='email'?'Your message is with us and we’ll reply by email. If it’s urgent, WhatsApp us on +234 806 059 9741.':'WhatsApp should have opened with your message ready. Press send there and we’ll pick it up. If it didn’t open, message us on +234 806 059 9741.')+
      '</p><button class="lt-btn ghost" type="button">Back to the site</button></div>';
    inner.querySelector('button').onclick=close;inner.querySelector('button').focus();scroller.scrollTop=0;
  }

  function track(via,mode){try{if(window.gtag)window.gtag('event','generate_lead',{method:via,lead_type:mode})}catch(e){}}

  function open(e,mode){
    if(e&&e.preventDefault){e.preventDefault()}
    if(!root)build();
    lastFocus=document.activeElement;
    root.classList.add('on');document.documentElement.style.overflow='hidden';
    if(mode==='work'||mode==='join'||mode==='train')form(mode);else doors();
  }
  function close(){
    if(!root)return;root.classList.remove('on');document.documentElement.style.overflow='';
    if(/^#talk/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);
    lastFocus&&lastFocus.focus&&lastFocus.focus();
  }

  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.sn-cta,[data-talk],a[href^="#talk"],a[href^="/#talk"]');
    if(a)open(e,a.getAttribute('data-talk')||(/#talk-(\w+)/.exec(a.getAttribute('href')||'')||[])[1]);
  });
  function hash(){var m=/^#talk(?:-(\w+))?$/.exec(location.hash);if(m)open(null,m[1])}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hash);else hash();
  window.addEventListener('hashchange',hash);
  window.c8talk={open:open,close:close};
})();
