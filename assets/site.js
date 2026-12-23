(() => {
  const nav = document.querySelector('#nav');
  const toggle = document.querySelector('.nav-toggle');
  const close = () => { nav?.classList.remove('open'); toggle?.setAttribute('aria-expanded','false'); };
  toggle?.addEventListener('click', () => {
    const opened=toggle.getAttribute('aria-expanded')==='true';
    toggle.setAttribute('aria-expanded', String(!opened));
    nav?.classList.toggle('open', !opened);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));

  const buttons=[...document.querySelectorAll('[data-filter]')];
  const cards=[...document.querySelectorAll('[data-project]')];
  const search=document.querySelector('#project-search');
  const count=document.querySelector('#result-count');
  const empty=document.querySelector('#no-results');
  const reset=document.querySelector('#reset-filters');
  if(!buttons.length)return;
  const params=new URLSearchParams(window.location.search);
  let active=buttons.some(b=>b.dataset.filter===params.get('track'))?params.get('track'):'All';
  function update(){
    const query=(search?.value||'').toLowerCase().trim();
    let visible=0;
    for(const card of cards){
      const matches=(active==='All'||card.dataset.tracks.split('|').includes(active)) && (!query||query.split(/\s+/).every(word=>card.dataset.search.includes(word)));
      card.hidden=!matches;
      if(matches)visible++;
    }
    for(const b of buttons){const checked=b.dataset.filter===active;b.classList.toggle('active',checked);b.setAttribute('aria-pressed',String(checked))}
    count.textContent=`${visible} ${visible===1?'project':'projects'}`;
    empty.hidden=visible>0;
  }
  buttons.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;update()}));
  search?.addEventListener('input',update);
  reset?.addEventListener('click',()=>{active='All';if(search)search.value='';update();buttons[0]?.focus()});
  update();
})();
