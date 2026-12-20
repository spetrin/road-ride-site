
const root=document.documentElement,d=document.querySelector('dialog'),large=document.querySelector('#large'),caption=document.querySelector('#modal-caption');
for(const b of document.querySelectorAll('.photo'))b.addEventListener('click',()=>{const t=b.dataset[root.dataset.view];large.src=b.querySelector('img').src;large.alt=t;caption.textContent=t;d.showModal()});
document.querySelector('#close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
