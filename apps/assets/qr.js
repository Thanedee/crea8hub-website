/* Crea8Hub QR Code Generator. Everything runs in the browser; nothing is sent anywhere. */
(function(){
  'use strict';
  if(typeof qrcode!=='function')return;
  qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var form=$('#qrForm');if(!form)return;
  var KEY='c8-qr';
  var out={svg:$('#qrSvg'),msg:$('#qrMsg'),payload:$('#qrPayload'),warn:$('#qrWarn')};

  function val(id){var e=$('#'+id);return e?e.value.trim():''}
  function type(){var r=$('input[name=qtype]:checked');return r?r.value:'link'}

  function ngPhone(raw){
    var d=raw.replace(/[^\d+]/g,'');
    if(!d)return '';
    if(d[0]==='+')d=d.slice(1);
    if(d.indexOf('234')===0)d=d.slice(3);
    if(d[0]==='0')d=d.slice(1);
    return /^[789]\d{9}$/.test(d)?'234'+d:null;
  }
  function wifiEsc(s){return s.replace(/([\\;,:"])/g,'\\$1')}

  function payload(){
    var t=type();
    if(t==='link'){var u=val('qLink');if(!u)return {err:'Type the web address you want the code to open.'};
      if(!/^[a-z][a-z0-9+.-]*:/i.test(u))u='https://'+u;
      if(!/^https?:\/\/[^\s.]+\.[^\s]{2,}/i.test(u))return {err:'That doesn’t look like a web address. Check for typos.'};
      return {data:u,label:u.replace(/^https?:\/\//,'').replace(/\/$/,'')}}
    if(t==='whatsapp'){var p=ngPhone(val('qWa'));if(p===''||p===undefined)return {err:'Type your WhatsApp number, for example 0803 123 4567.'};
      if(p===null)return {err:'Use a Nigerian mobile number, like 0803 123 4567 or +234 803 123 4567.'};
      var m=val('qWaMsg');return {data:'https://wa.me/'+p+(m?'?text='+encodeURIComponent(m):''),label:'+'+p.slice(0,3)+' '+p.slice(3,6)+' '+p.slice(6,9)+' '+p.slice(9)}}
    if(t==='wifi'){var s=val('qSsid');if(!s)return {err:'Type the Wi-Fi network name.'};
      var sec=$('#qSec').value,pw=val('qPass');
      if(sec!=='nopass'&&!pw)return {err:'Type the Wi-Fi password, or choose “No password”.'};
      return {data:'WIFI:T:'+sec+';S:'+wifiEsc(s)+';'+(sec!=='nopass'?'P:'+wifiEsc(pw)+';':'')+($('#qHidden').checked?'H:true;':'')+';',label:'Wi-Fi: '+s}}
    if(t==='email'){var e=val('qEmail');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))return {err:'Type a valid email address.'};
      var sub=val('qSubj'),q=sub?'?subject='+encodeURIComponent(sub):'';return {data:'mailto:'+e+q,label:e}}
    if(t==='phone'){var ph=ngPhone(val('qPhone'));if(!ph)return {err:'Type a Nigerian phone number, like 0803 123 4567.'};
      return {data:'tel:+'+ph,label:'0'+ph.slice(3,6)+' '+ph.slice(6,9)+' '+ph.slice(9)}}
    var tx=val('qText');if(!tx)return {err:'Type the text you want the code to show.'};
    return {data:tx,label:''};
  }

  function hexLum(h){h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');
    var c=[0,2,4].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});
    return .2126*c[0]+.7152*c[1]+.0722*c[2]}
  function colour(){var c=$('input[name=qcol]:checked').value;return c==='custom'?$('#qColour').value:c}

  var cur=null;
  function matrix(data){
    var ec=$('#qStrong').checked?'H':'M';
    var q=qrcode(0,ec);q.addData(data);q.make();
    var n=q.getModuleCount(),m=[];for(var r=0;r<n;r++){m[r]=[];for(var c=0;c<n;c++)m[r][c]=q.isDark(r,c)}
    return m;
  }
  function svgFor(m,col){
    var n=m.length,qz=4,s=n+qz*2,d='';
    for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(m[r][c])d+='M'+(c+qz)+' '+(r+qz)+'h1v1h-1z';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+s+' '+s+'" shape-rendering="crispEdges"><rect width="'+s+'" height="'+s+'" fill="#fff"/><path d="'+d+'" fill="'+col+'"/></svg>';
  }

  function render(){
    var p=payload();out.warn.textContent='';
    var dl=$$('[data-dl]');
    if(p.err){out.msg.textContent=p.err;out.svg.innerHTML='';out.payload.textContent='';dl.forEach(function(b){b.disabled=true});cur=null;save();return}
    var col=colour();
    var contrast=(1.05)/(hexLum(col)+.05);
    if(contrast<4.5)out.warn.textContent='This colour is quite light. Some phones may struggle to scan it. Pick a darker shade.';
    try{var m=matrix(p.data)}catch(e){out.msg.textContent='That’s too much text for one code. Shorten it.';out.svg.innerHTML='';cur=null;return}
    out.msg.textContent='';
    out.svg.innerHTML=svgFor(m,col);
    out.payload.textContent=p.data;
    cur={m:m,col:col,label:val('qCaption')||defaultCaption(),name:val('qName'),sub:p.label};
    $('#qCardName').textContent=cur.name||'';
    $('#qCardCap').textContent=cur.label;
    $('#qCardSub').textContent=cur.sub||'';
    $('#qCardQr').innerHTML=svgFor(m,col);
    dl.forEach(function(b){b.disabled=false});
    save();
  }
  function defaultCaption(){return {link:'Scan to visit our website',whatsapp:'Scan to chat with us on WhatsApp',wifi:'Scan to join our Wi-Fi',email:'Scan to email us',phone:'Scan to call us',text:'Scan me'}[type()]}

  function showFields(){var t=type();$$('[data-for]').forEach(function(f){f.hidden=f.getAttribute('data-for')!==t});
    $('#qCaption').placeholder=defaultCaption();}

  function download(name,blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
  function fname(ext){return 'crea8hub-qr-'+type()+'.'+ext}

  function png(){
    if(!cur)return;
    var m=cur.m,n=m.length,qz=4,cell=Math.floor(1000/(n+qz*2)),size=cell*(n+qz*2);
    var cap=$('#qAddCap').checked?cur.label:'',extra=cap?Math.round(size*0.14):0;
    var cv=document.createElement('canvas');cv.width=size;cv.height=size+extra;
    var x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.fillStyle=cur.col;
    for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(m[r][c])x.fillRect((c+qz)*cell,(r+qz)*cell,cell,cell);
    if(cap){x.fillStyle='#000';var fs=Math.round(size*0.05);x.font='700 '+fs+'px Raleway, Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';
      while(x.measureText(cap).width>size*0.9&&fs>12){fs--;x.font='700 '+fs+'px Raleway, Arial, sans-serif'}
      x.fillText(cap,size/2,size+extra/2-cell);}
    cv.toBlob(function(b){download(fname('png'),b)},'image/png');
  }
  function svg(){if(!cur)return;download(fname('svg'),new Blob([svgFor(cur.m,cur.col)],{type:'image/svg+xml'}))}

  function save(){try{var o={};$$('input,select,textarea',form).forEach(function(e){if(!e.id||e.type==='password')return;o[e.id]=e.type==='checkbox'||e.type==='radio'?e.checked:e.value});
    o.qtype=type();o.qcol=$('input[name=qcol]:checked').value;localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(!o)return;
    Object.keys(o).forEach(function(k){var e=document.getElementById(k);if(!e)return;if(e.type==='checkbox')e.checked=o[k];else if(e.type!=='radio')e.value=o[k]});
    var t=$('input[name=qtype][value="'+o.qtype+'"]');if(t)t.checked=true;var c=$('input[name=qcol][value="'+o.qcol+'"]');if(c)c.checked=true}catch(e){}}

  load();showFields();render();
  form.addEventListener('input',function(e){if(e.target.name==='qtype')showFields();render()});
  form.addEventListener('change',function(e){if(e.target.name==='qtype')showFields();if(e.target.id==='qColour'){$('input[name=qcol][value=custom]').checked=true}render()});
  $('#dlPng').onclick=png;$('#dlSvg').onclick=svg;
  $('#dlPrint').onclick=function(){if(cur)window.print()};
  $('#copyLink').onclick=function(){if(!cur)return;var t=out.payload.textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){flash('Copied')},function(){flash('Select the text above to copy it')})};
  function flash(t){var s=$('#qCopied');s.textContent=t;setTimeout(function(){s.textContent=''},2500)}
})();
