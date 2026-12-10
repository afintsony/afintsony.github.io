/* Afin T Sony portfolio scripts */
(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// scroll progress
var bar=document.getElementById('bar');
function sp(){var h=document.documentElement;bar.style.transform='scaleX('+(h.scrollTop/(h.scrollHeight-h.clientHeight||1))+')'}
addEventListener('scroll',sp,{passive:true});sp();
// rotating role
var roles=['graphic designer','front-end developer','UI designer','photographer','computer science student'],ri=0,ci=0,del=false,el=document.getElementById('rot');
function type(){var w=roles[ri];ci+=del?-1:1;el.textContent=w.slice(0,ci);
var t=del?35:70;if(!del&&ci===w.length){del=true;t=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;t=300}setTimeout(type,t)}
if(rm){el.textContent=roles[0]}else{type()}
// forti tabs
var D=[['Forti Design','Visual identity, branding, posters, thumbnails and everything creative, with a clean geometric look.',''],
['Forti Tech','Software, coding tools and automation systems that speed up real-world tasks. Built for performance and simplicity.',''],
['Forti Security','AI and machine learning security concepts: real-time protection that evolves on its own, with no manual updates or scans.','Concept stage'],
['Forti Media','Content creation from video editing to visual storytelling, with consistent style and clarity.',''],
['Forti Labs','Experimental research and development. Building what doesn’t exist yet.','Experimental']];
var tabs=document.getElementById('tabs'),pane=document.getElementById('pane');
function show(i){[].forEach.call(tabs.children,function(b,j){b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
var d=D[i];pane.className='pane';void pane.offsetWidth;pane.className='pane sw';
pane.innerHTML=(d[2]?'<span class="tag">'+d[2]+'</span>':'')+'<h3>'+d[0]+'</h3><p>'+d[1]+'</p><a href="https://meet-forti.github.io">Visit the Forti site</a>'}
D.forEach(function(d,i){var b=document.createElement('button');b.setAttribute('role','tab');b.textContent=d[0];
b.onclick=function(){show(i)};b.onkeydown=function(e){var n=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;
if(n){var k=(i+n+D.length)%D.length;show(k);tabs.children[k].focus();e.preventDefault()}};tabs.appendChild(b)});
show(0);
// interactive dot grid
var c=document.getElementById('grid'),x=c.getContext('2d'),W,H,dpr,mx=-999,my=-999,S=36,raf;
function cv(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
var cDot,cHot,holes=[];
function size(){dpr=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);cDot=cv('--dot');cHot=cv('--blue');var cr=c.getBoundingClientRect();holes=[].map.call(document.querySelectorAll('.role,.lede,.btns,.avail'),function(e){var r=e.getBoundingClientRect();return [r.left-cr.left-16,r.top-cr.top-12,Math.min(r.right,r.left+620)-cr.left+16,r.bottom-cr.top+12]});draw(performance.now())}
function draw(t){x.clearRect(0,0,W,H);
for(var gx=S/2;gx<W;gx+=S)for(var gy=S/2;gy<H;gy+=S){
var hid=false;for(var k=0;k<holes.length;k++){var h=holes[k];if(gx>h[0]&&gx<h[2]&&gy>h[1]&&gy<h[3]){hid=true;break}}if(hid)continue;
var dx=gx-mx,dy=gy-my,d=Math.sqrt(dx*dx+dy*dy),R=170,f=d<R?(1-d/R):0;
var w=rm?0:Math.sin(gx*.012+gy*.01+t*.0012)*1.2;
var px=gx+(d?dx/d:0)*f*26,py=gy+(d?dy/d:0)*f*26+w,s=2+f*6;
x.fillStyle=f>.02?cHot:cDot;x.globalAlpha=f>.02?.4+f*.6:1;
x.save();x.translate(px,py);x.rotate(f*Math.PI/2);x.fillRect(-s/2,-s/2,s,s);x.restore()}
x.globalAlpha=1}
function loop(t){draw(t);raf=requestAnimationFrame(loop)}
var hero=document.getElementById('hero');
hero.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;if(rm)draw(0)});
hero.addEventListener('pointerleave',function(){mx=my=-999;if(rm)draw(0)});
addEventListener('resize',size);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',size);
size();
if(!rm&&'IntersectionObserver' in window){new IntersectionObserver(function(en){if(en[0].isIntersecting){if(!raf)raf=requestAnimationFrame(loop)}else{cancelAnimationFrame(raf);raf=0}}).observe(hero)}
addEventListener('load',size);
// row hint
[].forEach.call(document.querySelectorAll('.row'),function(r){var l=r.querySelector('.lang');if(!l)return;var g=document.createElement('span');g.className='go';g.innerHTML=l.outerHTML+' '+(r.dataset.go||'View code')+' <b>\u2197</b>';l.replaceWith(g)});
// reveal
var io=null;function setProg(){}
var rvs=document.querySelectorAll('h2,.box,.row,.tl li,.edu .main,.facts li,.cc,.cf,.forti,.ph,.trio div');
[].forEach.call(rvs,function(e){e.classList.add('rv');e.style.setProperty('--n',[].indexOf.call(e.parentNode.children,e)%6)});
if('IntersectionObserver' in window){io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');if(x.target.classList.contains('main'))setProg();io.unobserve(x.target)}})},{threshold:.15});[].forEach.call(rvs,function(e){io.observe(e)})}else{[].forEach.call(rvs,function(e){e.classList.add('in')});setProg()}
// active nav
var secs=[].slice.call(document.querySelectorAll('main>section[id]')),nl=document.querySelectorAll('nav a');
function act(){var cur='';secs.forEach(function(s){if(s.getBoundingClientRect().top<160)cur=s.id});[].forEach.call(nl,function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',act,{passive:true});act();
// form
var fs=document.getElementById('fs');
function val(){var ok=true;['fn','fe','fm'].forEach(function(i){var f=document.getElementById(i),bad=!f.value.trim()||(i==='fe'&&!/^\S+@\S+\.\S+$/.test(f.value));f.classList.toggle('bad',bad);if(bad)ok=false});if(!ok)fs.textContent='Please fill in your name, a valid email and a message.';return ok}
function txt(){return 'Hi Afin,\n\n'+document.getElementById('fm').value.trim()+'\n\nFrom: '+document.getElementById('fn').value.trim()+' ('+document.getElementById('fe').value.trim()+')'}
var cf=document.getElementById('cf');
cf.addEventListener('submit',function(e){e.preventDefault();if(!val())return;fs.textContent='Sending...';fetch(cf.action,{method:'POST',body:new FormData(cf),headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;cf.reset();fs.textContent='Thank you, your message is sent. I will reply by email.'}).catch(function(){fs.textContent='Opening the secure form page to send your message. If nothing happens, use the email or WhatsApp cards above.';cf.submit()})});
document.getElementById('fw').addEventListener('click',function(){if(!val())return;open('https://wa.me/918089868938?text='+encodeURIComponent(document.getElementById('ft').value+': '+txt()),'_blank','noopener');fs.textContent='Opening WhatsApp with your message.'});
})();
