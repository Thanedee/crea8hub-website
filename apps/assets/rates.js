/* Crea8Hub Influencer Rate Checker. Estimates only; runs in the browser. */
(function(){
  'use strict';
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var form=$('#rateForm');if(!form)return;
  var KEY='c8-rates';
  // Instagram feed post, naira, from published Nigerian guides (see Sources on the page).
  var TIERS=[
    {name:'Nano',min:1000,max:10000,lo:20000,hi:80000},
    {name:'Micro',min:10000,max:50000,lo:60000,hi:250000},
    {name:'Mid-tier',min:50000,max:200000,lo:250000,hi:900000},
    {name:'Macro',min:200000,max:1000000,lo:800000,hi:3000000},
    {name:'Celebrity',min:1000000,max:10000000,lo:3000000,hi:15000000}
  ];
  var FORMATS={feed:{label:'Instagram feed post',x:1},reel:{label:'Instagram Reel',x:1.3},story:{label:'Instagram Stories (set of 3)',x:0.5},tiktok:{label:'TikTok video',x:1.25},x:{label:'X (Twitter) post',x:0.4}};
  var ADDONS={usage:{label:'Use in our ads for 30 days',x:0.3},excl:{label:'No competitor work for 30 days',x:0.2},rush:{label:'Delivered within 72 hours',x:0.15}};

  function num(id){var s=($('#'+id).value||'').replace(/[^\d.]/g,'');return s?parseFloat(s):0}
  function naira(n){if(n>=1e6){var m=n/1e6;return '₦'+(m>=10?Math.round(m):Math.round(m*10)/10)+'m'}if(n>=1e3)return '₦'+Math.round(n/1e3).toLocaleString('en-NG')+'k';return '₦'+Math.round(n)}
  function round(n){var p=n>=1e6?50000:n>=1e5?5000:1000;return Math.round(n/p)*p}

  function tierFor(f){for(var i=0;i<TIERS.length;i++){if(f<TIERS[i].max||i===TIERS.length-1)return TIERS[i]}}
  function base(f){
    var t=tierFor(f),c=Math.min(Math.max(f,t.min),t.max);
    var pos=(Math.log(c)-Math.log(t.min))/(Math.log(t.max)-Math.log(t.min));
    var mid=t.lo*Math.pow(t.hi/t.lo,pos);
    return {tier:t,lo:Math.max(t.lo,mid*0.75),hi:Math.min(t.hi,mid*1.3)};
  }
  function erBand(er){if(!er)return {x:1,label:'Not given',note:'Add average likes and comments to adjust for engagement.'};
    if(er<1)return {x:0.8,label:'Low',note:'Below 1%. Ask for screenshots of reach and audience location before you agree a fee.'};
    if(er<3)return {x:1,label:'Typical',note:'Between 1% and 3%, which is common for most accounts.'};
    if(er<6)return {x:1.15,label:'Strong',note:'Between 3% and 6%. An engaged audience is worth paying a bit more for.'};
    return {x:1.3,label:'Very strong',note:'Above 6%. Rare at larger sizes, so check the comments look genuine.'}}

  function calc(){
    var f=num('rFollowers'),eng=num('rEng'),er=f&&eng?eng/f*100:0;
    var out=$('#rOut');
    if(f<1000){out.hidden=true;$('#rEmpty').hidden=false;$('#rEmpty').textContent=f?'Rates are for accounts with at least 1,000 followers.':'Enter the follower count to see a rate.';save();return}
    out.hidden=false;$('#rEmpty').hidden=true;
    var b=base(f),e=erBand(er),add=0;
    $$('input[name=rAdd]:checked').forEach(function(c){add+=ADDONS[c.value].x});
    var rows='',tlo=0,thi=0,count=0;
    Object.keys(FORMATS).forEach(function(k){
      var q=Math.max(0,Math.round(num('q_'+k)));if(!q)return;count+=q;
      var lo=round(b.lo*FORMATS[k].x*e.x*(1+add)),hi=round(b.hi*FORMATS[k].x*e.x*(1+add));
      tlo+=lo*q;thi+=hi*q;
      rows+='<li><span>'+q+' × '+FORMATS[k].label+'</span><span>'+naira(lo)+' – '+naira(hi)+(q>1?' each':'')+'</span></li>';
    });
    var mode=$('input[name=rMode]:checked').value;
    $('#rHead').textContent=mode==='creator'?'Your suggested rate':'A fair budget for this creator';
    $('#rTotal').textContent=count?naira(tlo)+' – '+naira(thi):'Add at least one post';
    $('#rTier').textContent=b.tier.name+' ('+f.toLocaleString('en-NG')+' followers)';
    $('#rEr').textContent=er?(Math.round(er*10)/10)+'% · '+e.label:'Not given';
    $('#rErNote').textContent=e.note;
    $('#rList').innerHTML=rows||'<li><span>No posts chosen</span><span>–</span></li>';
    var per=count?Math.round(((tlo+thi)/2)/count/(f/1000)):0;
    $('#rPer').textContent=per?naira(per)+' per 1,000 followers, per post':'–';
    var niche=$('#rNiche').value;
    $('#rNicheNote').hidden=!(niche==='finance'||niche==='tech');
    save();
  }

  function save(){try{var o={};$$('input,select',form).forEach(function(e){if(e.type==='checkbox'||e.type==='radio'){if(e.checked)(o['c:'+e.name]=o['c:'+e.name]||[]).push(e.value)}else o[e.id]=e.value});localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(!o)return;
    $$('input[type=checkbox]',form).forEach(function(c){c.checked=false});
    Object.keys(o).forEach(function(k){if(k.indexOf('c:')===0){o[k].forEach(function(v){var c=$('input[name='+k.slice(2)+'][value="'+v+'"]');if(c)c.checked=true})}else{var e=document.getElementById(k);if(e)e.value=o[k]}})}catch(e){}}

  $$('#rFollowers,#rEng').forEach(function(i){i.addEventListener('blur',function(){var n=num(i.id);if(n)i.value=Math.round(n).toLocaleString('en-NG')})});
  $$('[data-f]').forEach(function(b){b.onclick=function(){$('#rFollowers').value=(+b.getAttribute('data-f')).toLocaleString('en-NG');calc()}});
  load();calc();
  form.addEventListener('input',calc);form.addEventListener('change',calc);
})();
