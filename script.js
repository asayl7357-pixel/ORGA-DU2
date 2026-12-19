document.addEventListener('DOMContentLoaded',()=>{const m=document.querySelector('.menu'),n=document.querySelector('.nav');if(m)m.addEventListener('click',()=>n.classList.toggle('open'));document.querySelectorAll('[data-login]').forEach(b=>b.addEventListener('click',()=>document.querySelector('#loginModal')?.classList.add('show')));document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>document.querySelector('#loginModal')?.classList.remove('show')));const f=document.querySelector('#contactForm');if(f)f.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(f);let s=encodeURIComponent('رسالة من موقع ORGA DU - '+d.get('name'));let b=encodeURIComponent('الاسم: '+d.get('name')+'\nالبريد: '+d.get('email')+'\n\n'+d.get('message'));document.querySelector('#sentToast').classList.add('show');location.href='mailto:info@orga-du.com?subject='+s+'&body='+b})});
document.addEventListener('DOMContentLoaded',()=>{
 const slides=[...document.querySelectorAll('.slide')],dots=[...document.querySelectorAll('.dot')],counter=document.querySelector('.slide-counter');
 if(!slides.length)return;
 let current=0,timer;
 function show(i){current=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===current));dots.forEach((d,n)=>d.classList.toggle('active',n===current));if(counter)counter.textContent=String(current+1).padStart(2,'0')+' / 04';}
 function restart(){clearInterval(timer);timer=setInterval(()=>show(current+1),3000);}
 dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);restart()}));
 document.querySelector('.slide-next')?.addEventListener('click',()=>{show(current+1);restart()});
 document.querySelector('.slide-prev')?.addEventListener('click',()=>{show(current-1);restart()});
 restart();
});
