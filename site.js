const $=s=>document.querySelector(s), dlg=$('dialog'), film=$('video'), still=$('#still'), desc=$('#desc'), caption=$('#caption'), title=caption.textContent, shots=[...document.querySelectorAll('.shot')], strip=$('.strip');
let index=0;
function gallery(n){
  index=(n+shots.length)%shots.length;
  const shot=shots[index];
  film.hidden=true;
  still.hidden=desc.hidden=$('dialog .arrows').hidden=false;
  still.src=shot.querySelector('img').src;
  caption.textContent=still.alt=shot.innerText;
  desc.textContent=shot.dataset.desc;
  if(!dlg.open)dlg.showModal();
}
shots.forEach((s,i)=>s.onclick=()=>gallery(i));
$('.watch').onclick=e=>{
  e.preventDefault();
  still.hidden=desc.hidden=$('dialog .arrows').hidden=true;
  caption.textContent=title;
  film.hidden=false;
  dlg.showModal();
  film.play().catch(()=>{film.controls=true});
};
$('.close').onclick=()=>dlg.close();
dlg.onclick=e=>{const r=dlg.getBoundingClientRect();if(e.target===dlg && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dlg.close()};
dlg.onclose=()=>film.pause();
for(const [c,step] of [['.prev',-1],['.next',1]]){
  $('dialog '+c).onclick=()=>gallery(index+step);
  $('#places '+c).onclick=()=>{
    if(strip.scrollWidth<=strip.clientWidth+1)return gallery(index+step);
    let left=strip.scrollLeft+step*(shots[1].offsetLeft-shots[0].offsetLeft);
    if(step>0 && strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2)left=0;
    if(step<0 && strip.scrollLeft<2)left=strip.scrollWidth;
    strip.scrollTo({left});
  };
}
dlg.onkeydown=e=>{if(film.hidden && ['ArrowLeft','ArrowRight'].includes(e.key)) gallery(index+(e.key==='ArrowLeft'?-1:1))};