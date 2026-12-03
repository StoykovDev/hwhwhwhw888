(function(){
var h=document.querySelector('.site-header'),b=document.querySelector('.burger'),n=document.querySelector('.nav');
function sc(){h.classList.toggle('sc',window.scrollY>10)}sc();addEventListener('scroll',sc,{passive:true});
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
document.querySelectorAll('.dd>a').forEach(function(a){a.addEventListener('click',function(e){if(innerWidth<=900){e.preventDefault();a.parentNode.classList.toggle('open')}})});
document.querySelectorAll('.nav a[href*="#"]').forEach(function(a){a.addEventListener('click',function(){if(innerWidth<=900&&!a.parentNode.classList.contains('dd')){n.classList.remove('open');document.body.style.overflow=''}})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var imgs=[].slice.call(document.querySelectorAll('.gallery-images img')),i=0;
if(imgs.length){var lb=document.createElement('div');lb.id='lb';lb.innerHTML='<span class="x">&times;</span><img alt=""><span class="p">&lsaquo;</span><span class="n">&rsaquo;</span>';document.body.appendChild(lb);
var im=lb.querySelector('img');
function show(k){i=(k+imgs.length)%imgs.length;im.src=imgs[i].src;im.alt=imgs[i].alt}
function open(k){show(k);lb.style.display='flex'}function close(){lb.style.display='none'}
imgs.forEach(function(m,k){m.addEventListener('click',function(){open(k)})});
lb.querySelector('.x').onclick=close;lb.querySelector('.p').onclick=function(){show(i-1)};lb.querySelector('.n').onclick=function(){show(i+1)};
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.style.display!=='flex')return;if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);if(e.key==='Escape')close()})}
})();
