/* Crea8Hub Brand Kit Builder. The logo and answers stay on the visitor's device. */
(function(){
  'use strict';
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var form=$('#kitForm');if(!form)return;
  var KEY='c8-kit',logo='';
  var ROLES=[['cPri','Primary'],['cSec','Secondary'],['cAcc','Accent'],['cDark','Dark'],['cLight','Light']];
  var FONTS={
    modern:{h:"'Raleway',Arial,sans-serif",b:"'Lato',Arial,sans-serif",hn:'Raleway',bn:'Lato'},
    classic:{h:"Georgia,'Times New Roman',serif",b:"'Lato',Arial,sans-serif",hn:'Georgia',bn:'Lato'},
    clean:{h:"Arial,Helvetica,sans-serif",b:"Arial,Helvetica,sans-serif",hn:'Arial',bn:'Arial'},
    editorial:{h:"Georgia,'Times New Roman',serif",b:"Georgia,'Times New Roman',serif",hn:'Georgia',bn:'Georgia'},
    friendly:{h:"'Trebuchet MS',Arial,sans-serif",b:"'Trebuchet MS',Arial,sans-serif",hn:'Trebuchet MS',bn:'Trebuchet MS'}
  };
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function v(id){var e=$('#'+id);return e?e.value.trim():''}
  function hex(h){h=(h||'').trim();if(h[0]!=='#')h='#'+h;return /^#[0-9a-f]{6}$/i.test(h)?h.toUpperCase():null}
  function rgb(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
  function lum(h){return rgb(h).map(function(x){x/=255;return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4)}).reduce(function(a,x,i){return a+x*[.2126,.7152,.0722][i]},0)}
  function ratio(a,b){var A=lum(a),B=lum(b);return (Math.max(A,B)+.05)/(Math.min(A,B)+.05)}
  function textOn(h){var w=ratio(h,'#FFFFFF'),k=ratio(h,'#000000');return w>=k?{c:'#FFFFFF',n:'white',r:w}:{c:'#000000',n:'black',r:k}}
  function grade(r){return r>=7?'AAA':r>=4.5?'AA':r>=3?'AA large text only':'Fails'}

  function colours(){return ROLES.map(function(r){var h=hex(v(r[0]+'Hex'))||$('#'+r[0]).value.toUpperCase();return {id:r[0],role:r[1],hex:h}})}

  function render(){
    var name=v('kName')||'Your brand',tag=v('kTag'),f=FONTS[$('input[name=kFont]:checked').value],cs=colours();
    var dark=cs[3].hex,light=cs[4].hex,pri=cs[0].hex;
    var voice=$$('input[name=kVoice]:checked').map(function(c){return c.value});var cv=v('kVoiceOwn');if(cv)voice.push(cv);
    var logoImg=logo?'<img src="'+logo+'" alt="'+esc(name)+' logo">':'<span class="kg-word" style="font-family:'+f.h+';color:'+pri+'">'+esc(name)+'</span>';
    var sw=cs.map(function(c){var t=textOn(c.hex),r=rgb(c.hex);
      return '<div class="kg-sw"><div class="kg-chip" style="background:'+c.hex+';color:'+t.c+'"><b>'+c.role+'</b><span>Aa</span></div><div class="kg-meta"><b>'+c.hex+'</b><span>RGB '+r.join(', ')+'</span><span>Text: '+t.n+' · '+(Math.round(t.r*10)/10)+':1 '+grade(t.r)+'</span></div></div>'}).join('');
    var pairs=[[dark,light,'Dark text on light'],[pri,light,'Primary on light'],[light,dark,'Light text on dark'],[light,pri,'Light on primary']].map(function(p){var r=ratio(p[0],p[1]);
      return '<li><span class="kg-pair" style="color:'+p[0]+';background:'+p[1]+'">Aa</span><span>'+p[2]+'</span><span class="kg-g '+(r>=4.5?'ok':r>=3?'mid':'bad')+'">'+(Math.round(r*10)/10)+':1 · '+grade(r)+'</span></li>'}).join('');
    $('#kitDoc').innerHTML=
      '<header class="kg-head" style="border-color:'+pri+'"><div class="kg-logo">'+logoImg+'</div><div><p class="kg-k">Brand guidelines</p><h3 style="font-family:'+f.h+'">'+esc(name)+'</h3>'+(tag?'<p class="kg-tag" style="font-family:'+f.b+'">'+esc(tag)+'</p>':'')+'</div></header>'+
      '<h4>Colours</h4><div class="kg-sws">'+sw+'</div>'+
      '<h4>Colour pairs</h4><ul class="kg-pairs">'+pairs+'</ul>'+
      '<h4>Typography</h4><div class="kg-type"><p class="kg-h" style="font-family:'+f.h+';color:'+dark+'">Headline in '+esc(v('kHFont')||f.hn)+'</p><p class="kg-b" style="font-family:'+f.b+'">Body text in '+esc(v('kBFont')||f.bn)+'. Use it for paragraphs, captions and anything people read at length. Keep body text at 16px or larger on screens.</p></div>'+
      '<h4>Logo</h4><div class="kg-logos"><div style="background:'+light+'">'+logoImg+'</div><div style="background:'+dark+'">'+logoImg+'</div><div style="background:'+pri+'">'+logoImg+'</div></div>'+
      '<ul class="kg-rules"><li>Leave clear space around the logo at least the height of its tallest letter.</li><li>Don’t stretch, recolour, rotate or add effects to the logo.</li><li>Use the version that stays clearest on the background: check the three panels above.</li></ul>'+
      (voice.length?'<h4>Voice</h4><p class="kg-voice">'+voice.map(esc).join(' · ')+'</p>':'')+
      '<p class="kg-foot">Made with the free Brand Kit Builder at crea8hub.com/apps/brand-kit-builder</p>';
    ROLES.forEach(function(r){var c=cs.filter(function(x){return x.id===r[0]})[0];$('#'+r[0]).value=c.hex.toLowerCase()});
    save();
  }

  function save(){try{var o={logo:logo.length<400000?logo:''};$$('input',form).forEach(function(e){if(e.type==='file')return;if(e.type==='checkbox'||e.type==='radio'){if(e.checked)(o['c:'+e.name]=o['c:'+e.name]||[]).push(e.value)}else o[e.id]=e.value});localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(!o)return;logo=o.logo||'';
    $$('input[type=checkbox]',form).forEach(function(c){c.checked=false});
    Object.keys(o).forEach(function(k){if(k==='logo')return;if(k.indexOf('c:')===0){o[k].forEach(function(x){var c=$('input[name='+k.slice(2)+'][value="'+x+'"]');if(c)c.checked=true})}else{var e=document.getElementById(k);if(e)e.value=o[k]}})}catch(e){}}

  ROLES.forEach(function(r){var p=$('#'+r[0]),t=$('#'+r[0]+'Hex');
    p.addEventListener('input',function(){t.value=p.value.toUpperCase();render()});
    t.addEventListener('input',function(){var h=hex(t.value);t.classList.toggle('bad',!h);if(h){p.value=h.toLowerCase();render()}});});
  $('#kLogo').addEventListener('change',function(){var f=this.files[0],m=$('#kLogoMsg');if(!f)return;
    if(!/^image\/(png|jpeg|svg\+xml|webp)$/.test(f.type)){m.textContent='Use a PNG, JPG, SVG or WebP file.';return}
    if(f.size>3e6){m.textContent='That file is over 3 MB. Use a smaller version of your logo.';return}
    var rd=new FileReader();rd.onload=function(){logo=rd.result;m.textContent='Logo added. It stays on your device.';render()};rd.readAsDataURL(f)});
  $('#kLogoClear').onclick=function(){logo='';$('#kLogo').value='';$('#kLogoMsg').textContent='';render()};
  $('#kPrint').onclick=function(){try{if(window.gtag)window.gtag('event','brand_kit_download')}catch(e){}window.print()};
  $('#kCss').onclick=function(){var t=':root{\n'+colours().map(function(c){return '  --brand-'+c.role.toLowerCase()+': '+c.hex+';'}).join('\n')+'\n}';
    var s=$('#kStatus');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){s.textContent='Colour codes copied.'},function(){s.textContent=t})};
  var voiceMax=function(e){if(e.target.name!=='kVoice')return;var on=$$('input[name=kVoice]:checked');if(on.length>3){e.target.checked=false;$('#kStatus').textContent='Pick up to three words.'}};
  form.addEventListener('change',voiceMax);
  load();ROLES.forEach(function(r){$('#'+r[0]+'Hex').value=$('#'+r[0]).value.toUpperCase()});render();
  form.addEventListener('input',function(e){if(!/Hex$/.test(e.target.id)&&e.target.type!=='color')render()});
  form.addEventListener('change',function(e){if(e.target.type!=='file')render()});
})();
