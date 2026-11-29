/* Crea8Hub Marketing Brief Builder. Answers stay in this browser until the visitor chooses to send them. */
(function(){
  'use strict';
  var KEY='c8-brief',W3='b95e6710-46ed-4d03-9cc9-b4fd565e7ec3',WA='2348060599741';
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var form=$('#briefForm');if(!form)return;
  var doc=$('#briefDoc');

  function v(id){var e=$('#'+id);return e?e.value.trim():''}
  function radio(n){var e=$('input[name='+n+']:checked');return e?e.value:''}
  function checks(n){return $$('input[name='+n+']:checked').map(function(e){return e.value})}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  function data(){return{
    biz:v('bBiz'),name:v('bName'),email:v('bEmail'),phone:v('bPhone'),industry:v('bInd'),link:v('bLink'),
    goal:radio('bGoal'),project:v('bProject'),success:checks('bSucc'),successNote:v('bSuccNote'),
    audience:v('bAud'),where:checks('bWhere'),age:checks('bAge'),
    services:checks('bSvc'),budget:radio('bBudget'),start:v('bStart'),deadline:v('bDeadline'),
    admire:v('bAdmire'),must:v('bMust'),notes:v('bNotes')}}

  var TOTAL=['biz','name','email','industry','goal','project','success','audience','where','services','budget','start'];
  function filled(d){return TOTAL.filter(function(k){var x=d[k];return Array.isArray(x)?x.length:!!x}).length}

  function fmtMonth(m){if(!m)return '';var p=m.split('-');var mo=['January','February','March','April','May','June','July','August','September','October','November','December'][+p[1]-1];return mo?mo+' '+p[0]:m}
  function line(label,val){return '<div class="bd-row"><dt>'+label+'</dt><dd>'+(val?esc(val):'<span class="bd-miss">Not given yet</span>')+'</dd></div>'}
  function list(a){return a&&a.length?a.join(', '):''}

  function render(){
    var d=data(),today=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
    doc.innerHTML=
      '<p class="bd-k">Marketing brief</p><h3 class="bd-t">'+(d.biz?esc(d.biz):'Your business')+'</h3>'+
      '<p class="bd-date">'+today+(d.name?' · Prepared by '+esc(d.name):'')+'</p>'+
      '<h4>1. The business</h4><dl>'+line('Industry',d.industry)+line('Website or page',d.link)+line('Contact',[d.name,d.email,d.phone].filter(Boolean).join(' · '))+'</dl>'+
      '<h4>2. The goal</h4><dl>'+line('Main goal',d.goal)+line('The project',d.project)+line('Success looks like',[list(d.success),d.successNote].filter(Boolean).join('. '))+'</dl>'+
      '<h4>3. The audience</h4><dl>'+line('Who they are',d.audience)+line('Where',list(d.where))+line('Age',list(d.age))+'</dl>'+
      '<h4>4. What’s needed</h4><dl>'+line('Services',list(d.services))+'</dl>'+
      '<h4>5. Budget and timing</h4><dl>'+line('Budget',d.budget)+line('Start',fmtMonth(d.start))+line('Key date or deadline',d.deadline)+'</dl>'+
      ((d.admire||d.must||d.notes)?'<h4>6. Anything else</h4><dl>'+(d.admire?line('Brands we admire / competitors',d.admire):'')+(d.must?line('Must-haves',d.must):'')+(d.notes?line('Notes',d.notes):'')+'</dl>':'')+
      '<p class="bd-foot">Made with the free Marketing Brief Builder at crea8hub.com/apps/marketing-brief-builder</p>';
    var n=filled(d),pct=Math.round(n/TOTAL.length*100);
    $('#bMeter').style.width=pct+'%';$('#bPct').textContent=pct+'% complete';
    $('#bMeterWrap').setAttribute('aria-valuenow',pct);
    save();
  }

  function text(){
    var d=data(),L=[];
    L.push('MARKETING BRIEF: '+(d.biz||'(business name)'));
    L.push('');
    L.push('Business: '+[d.biz,d.industry,d.link].filter(Boolean).join(' · '));
    L.push('Contact: '+[d.name,d.email,d.phone].filter(Boolean).join(' · '));
    L.push('Goal: '+(d.goal||'-'));
    L.push('Project: '+(d.project||'-'));
    L.push('Success looks like: '+([list(d.success),d.successNote].filter(Boolean).join('. ')||'-'));
    L.push('Audience: '+(d.audience||'-')+(d.where.length?' | Where: '+list(d.where):'')+(d.age.length?' | Age: '+list(d.age):''));
    L.push('Services: '+(list(d.services)||'-'));
    L.push('Budget: '+(d.budget||'-'));
    L.push('Start: '+(fmtMonth(d.start)||'-')+(d.deadline?' | Key date: '+d.deadline:''));
    if(d.admire)L.push('Brands we admire / competitors: '+d.admire);
    if(d.must)L.push('Must-haves: '+d.must);
    if(d.notes)L.push('Notes: '+d.notes);
    return L.join('\n');
  }

  function save(){try{var o={};$$('input,select,textarea',form).forEach(function(e){if(!e.name&&!e.id)return;
      if(e.type==='radio'){if(e.checked)o['r:'+e.name]=e.value}else if(e.type==='checkbox'){if(e.checked)(o['c:'+e.name]=o['c:'+e.name]||[]).push(e.value)}else o[e.id]=e.value});
    localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(!o)return;
    Object.keys(o).forEach(function(k){if(k.indexOf('r:')===0){var r=$('input[name='+k.slice(2)+'][value="'+o[k]+'"]');if(r)r.checked=true}
      else if(k.indexOf('c:')===0){o[k].forEach(function(x){var c=$('input[name='+k.slice(2)+'][value="'+x+'"]');if(c)c.checked=true})}
      else{var e=document.getElementById(k);if(e)e.value=o[k]}})}catch(e){}}

  function status(t,ok){var s=$('#bStatus');s.textContent=t;s.className='b-status'+(ok?' ok':'')}
  function need(){var d=data(),m=[];if(!d.biz)m.push('your business name');if(!d.name)m.push('your name');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))m.push('a valid email');
    return m.length?'Please add '+(m.length>1?m.slice(0,-1).join(', ')+' and '+m[m.length-1]:m[0])+' in section 1 first.':''}
  function track(n,p){try{if(window.gtag)window.gtag('event',n,p||{})}catch(e){}}

  load();render();
  form.addEventListener('input',render);form.addEventListener('change',render);
  $('#bPrint').onclick=function(){track('brief_download');window.print()};
  $('#bCopy').onclick=function(){var t=text();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){status('Copied. Paste it into an email or document.',true)},function(){status('Your browser blocked copying. Use “Download PDF” instead.')})};
  $('#bWa').onclick=function(){var n=need();if(n){status(n);$('#bBiz').scrollIntoView({block:'center'});return}
    track('generate_lead',{method:'whatsapp',lead_type:'brief'});window.open('https://wa.me/'+WA+'?text='+encodeURIComponent('Hi Crea8Hub, here is our brief.\n\n'+text()),'_blank','noopener');status('WhatsApp should have opened with your brief. Press send there.',true)};
  $('#bSend').onclick=function(){var n=need();if(n){status(n);$('#bBiz').scrollIntoView({block:'center'});return}
    var d=data(),b=this;b.disabled=true;var old=b.textContent;b.textContent='Sending…';status('');
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({access_key:W3,subject:'Marketing brief from '+d.biz,from_name:'Crea8Hub website',replyto:d.email,'Enquiry type':'Brief builder','Brief':text(),'Page':location.href,botcheck:false})})
      .then(function(r){return r.json().then(function(j){if(!r.ok||!j.success)throw 0;return j})})
      .then(function(){track('generate_lead',{method:'email',lead_type:'brief'});b.textContent='Sent';status('Thanks, '+d.name.split(/\s+/)[0]+'. Your brief is with us and we’ll reply by email.',true)})
      .catch(function(){b.disabled=false;b.textContent=old;status('That didn’t send. Try again, use WhatsApp, or email info@crea8hub.com.')});
  };
  $('#bReset').onclick=function(){if(!confirm('Clear every answer and start again?'))return;try{localStorage.removeItem(KEY)}catch(e){}form.reset();render();status('')};
})();
