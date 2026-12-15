const menuBtn=document.getElementById('menuBtn');
const nav=document.getElementById('nav');
menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('trialForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(!e.currentTarget.reportValidity()) return;
  const d=new FormData(e.currentTarget);
  const subject=encodeURIComponent('Заявка на пробне заняття — Lingua Space');
  const body=encodeURIComponent(`Вітаю! Хочу записатися на пробне заняття.\nІм’я: ${d.get('name')}\nEmail: ${d.get('email')}\nМова: ${d.get('language')}`);
  document.getElementById('formMsg').textContent='Відкриваємо поштову програму для надсилання заявки…';
  location.href=`mailto:o.sihnayevskyy_femp_16_24_b_d@knute.edu.ua?subject=${subject}&body=${body}`;
});
