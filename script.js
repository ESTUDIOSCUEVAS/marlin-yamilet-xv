(()=>{
const target=Date.parse('2026-12-26T18:00:00-06:00');
const countdown=document.getElementById('countdown'),status=document.getElementById('event-status');
let timer;
function tick(){const diff=target-Date.now();if(diff<=0){countdown.hidden=true;status.hidden=false;status.textContent='¡Llegó la fecha de la celebración!';if(timer)clearInterval(timer);return;}const n=Math.floor(diff/1000);[Math.floor(n/86400),Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60].forEach((v,i)=>document.getElementById(['days','hours','minutes','seconds'][i]).textContent=String(v).padStart(2,'0'));}
tick();if(!countdown.hidden)timer=setInterval(tick,1000);
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){const nodes=document.querySelectorAll('.invitation-note,.reception,.countdown-wrap');const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}}),{threshold:.08});document.documentElement.classList.add('js');nodes.forEach(n=>{n.classList.add('reveal');obs.observe(n)});}
const share=document.getElementById('share'), feedback=document.getElementById('share-status');
if(/^https?:$/.test(location.protocol)){share.hidden=false;share.addEventListener('click',async()=>{const url=location.href.split('#')[0];try{if(navigator.share){await navigator.share({title:'Marlin Yamilet · Mis XV',text:'26 de diciembre de 2026',url});return;}if(navigator.clipboard){await navigator.clipboard.writeText(url);feedback.textContent='Enlace copiado';return;} }catch(e){if(e.name==='AbortError')return;}window.prompt('Copia el enlace de la invitación:',url);});}
})();
