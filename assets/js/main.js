(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var C='cross',B='mid';function st(){var h=+$('st-h').value;$('st-hv').textContent=h+' cm ('+Math.floor(h/30.48)+' ft '+Math.round((h/2.54)%12)+' in)';var add=B==='slim'?-2:B==='deep'?3:0,drop,total;
 if(C==='cross'){drop=Math.round(h*.33+add);total=Math.round(drop*2+8);}else if(C==='shoulder'){drop=Math.round(h*.14+4+add);total=Math.round(drop*2+6);}else{drop=Math.round(h*.38+add);total=Math.round(drop*2+8);}
 $('st-d').textContent=drop+' cm drop';$('st-x').textContent='About '+total+' cm of strap in total ('+Math.round(total/2.54)+' in). '+(C==='shoulder'?'The bag should tuck neatly under your arm.':C==='back'?'The bag sits low at your hip for a relaxed look.':'The bag should rest at hip height, easy to swing to the front.');
 var y=C==='shoulder'?110:C==='back'?190:160;$('st-bag').setAttribute('y',y);$('st-line').setAttribute('d',C==='shoulder'?'M100 58L118 '+(y+2):'M58 58L120 '+(y+10));}
function seg(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
if($('st-h')){$('st-h').addEventListener('input',st);seg('st-c',function(v){C=v;},st);seg('st-b',function(v){B=v;},st);st();}
var Z={main:'Main compartment',sleeve:'Padded sleeve',pocket:'Inner pocket',front:'Front pocket',side:'Side or strap',slot:'Pen slots'};
function pk(){var w=+$('pk-w').value;$('pk-wv').textContent=w+' kg';var g={},kg=0.9,lap=false;[].slice.call(document.querySelectorAll('#pk-i input')).forEach(function(c){if(!c.checked)return;var z=c.dataset.z,n=c.parentNode.textContent.trim();if(n.indexOf('Laptop')===0){z='sleeve';lap=true;}(g[z]=g[z]||[]).push(n);kg+=+c.value;});
 var order=['main','sleeve','pocket','front','side','slot'];$('pk-c').innerHTML=order.map(function(z){return '<div class="'+(z==='main'?'main':'')+'"><b>'+Z[z]+'</b><span>'+(g[z]?g[z].join(', '):'Empty')+'</span></div>';}).join('');
 var lim=w*.1,pc=Math.min(100,kg/lim*100);$('pk-m').style.width=pc+'%';var bag=kg>lim?'a leather backpack, which spreads the weight across both shoulders':lap&&kg>3?'a structured briefcase or satchel with a padded sleeve':'a satchel or messenger bag';
 $('pk-x').textContent='About '+kg.toFixed(1)+' kg including the bag. Comfortable limit for you: '+lim.toFixed(1)+' kg. Best carried in '+bag+'.';}
if($('pk-c')){[].slice.call(document.querySelectorAll('#pk-i input')).forEach(function(c){c.addEventListener('change',pk);});$('pk-w').addEventListener('input',pk);pk();}
})();
