(() => {
  if (location.origin !== 'https://gagandeepsk.github.io' || !location.pathname.startsWith('/Portfolio/')) return;
  const key = 'gk-portfolio-analytics-v1';
  const choice = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = v => { try { localStorage.setItem(key,v); } catch {} };
  const panel = document.createElement('section');
  panel.className = 'gk-consent';
  panel.setAttribute('aria-label','Portfolio analytics');
  panel.innerHTML = '<strong>Allow anonymous visit statistics?</strong><p>I use Umami to see which projects visitors read, where visits come from and which links get clicked. This includes approximate location, device type and campaign tags. Your choice is saved in this browser. <a href="https://umami.is/privacy" target="_blank" rel="noopener noreferrer">Umami privacy policy</a></p><button type="button">Allow</button><button type="button">Decline</button>';
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'gk-settings';
  settings.textContent = 'Analytics preferences';
  document.body.append(settings,panel);
  let enabled = choice()==='yes';
  let loaded = false;
  function start(){
    if (loaded) return;
    loaded = true;
    const script=document.createElement('script');
    script.defer=true;
    script.src='https://cloud.umami.is/script.js';
    script.dataset.websiteId='009b2b8f-f92d-4433-a97e-bebd7e58dc2f';
    script.dataset.domains='gagandeepsk.github.io';
    document.head.append(script);
  }
  const [allow,decline]=panel.querySelectorAll('button');
  panel.hidden = ['yes','no'].includes(choice());
  settings.onclick=()=>{panel.hidden=!panel.hidden; if(!panel.hidden) allow.focus();};
  allow.onclick=()=>{save('yes');enabled=true;panel.hidden=true;start();};
  decline.onclick=()=>{save('no');enabled=false;panel.hidden=true;if(loaded) location.reload();};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;settings.focus();}});
  document.addEventListener('click',e=>{
    if(!enabled || !window.umami?.track)return;
    const a=e.target.closest('a[href]');
    if(!a)return;
    const event=a.protocol==='mailto:'?'Email click':({'www.linkedin.com':'LinkedIn click','github.com':'GitHub click','lnkd.in':'Project video click','urss.warwick.ac.uk':'Research record click'})[a.hostname];
    if(event)window.umami.track(event);
  },true);
  if(enabled) start();
})();
