const d=document.getElementById('zoom'),zi=document.getElementById('zimg'),zc=document.getElementById('zcap');
document.querySelectorAll('.gal button').forEach(b=>b.addEventListener('click',()=>{
  const i=b.querySelector('img');zi.src=i.src;zi.alt=i.alt;zc.textContent=b.dataset.cap;d.showModal();
}));
document.getElementById('close').onclick=()=>d.close();
d.addEventListener('click',e=>{if(e.target===d)d.close()});
