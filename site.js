const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu.hidden=false;
function toggle(open){
 menu.setAttribute('aria-expanded',String(open));
 nav.classList.toggle('show',open);
}
menu.onclick=()=>toggle(!nav.classList.contains('show'));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && nav.classList.contains('show')){toggle(false);menu.focus()}
});
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
const group=document.querySelector('.filters');
const projects=Array.from(document.querySelectorAll("#work details"));if(group){
 group.hidden=false;

 group.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button)return;
  for(const item of group.children)item.setAttribute('aria-pressed',String(item===button));
  for(const project of projects)project.hidden=button.dataset.filter!=='0'&&project.dataset.group!==button.dataset.filter;
  document.querySelector('.sr').textContent=projects.filter(p=>!p.hidden).length+' projects shown';
 });
}
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let motion=!reduced.matches;
function setMotion(value){
 motion=value&&!reduced.matches;
 document.documentElement.classList.toggle('still',!motion);
 if(!motion)document.getAnimations().forEach(x=>x.cancel());
}
setMotion(motion);reduced.onchange=()=>setMotion(!reduced.matches);
function enter(el,n=0){
 if(motion&&el)el.animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:540,delay:n*80,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'});
}
function observe(els){
 let io=new IntersectionObserver(entries=>{let n=0;entries.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);enter(e.target,n++);}})},{threshold:.08});
 els.forEach(el=>io.observe(el));
}
const h=$('.hero'),story=$('.hala');
if(story && story.querySelector('.atlas')){
 const articles=$$('.roles article'),now=$('.now');
 const steps=[
 ['2016','Local council leadership','Leading public services in Idlib','As the elected head of the Maaret al-Numan Local Council, I led 12 executive officers and worked with NGO partners to restore water supplies after the city’s water station was damaged.','Water access','The repairs restored water at home for an estimated 120,000 people.'],
 ['2018','Research & outreach','Joining an international technology team','I moved to Gaziantep in January 2017 and monitored projects across more than 20 Syrian local councils. In January 2018, I joined Hala Systems as a Research & Outreach Officer, bringing feedback from local partners to our programme teams.','Research','I validated social media data for machine learning research.'],
 ['2020','Move to Lisbon','Continuing my work from Portugal','I continued as a Research & Outreach Officer at Hala after moving to Lisbon. I worked with local partners on training and shared community feedback with our programme teams.','31 Aug 2020','I moved from Gaziantep to Lisbon.'],
 ['2021','Talent acquisition','Improving technical recruitment','In October 2021, I became a Talent Associate at Hala. I helped hiring managers clarify role requirements.','Recruitment','I coordinated interviews with hiring managers.'],
 ['Today','People Operations','Coordinating audits across teams','As a Talent Associate, I now focus on People Operations. I review employee records, identify gaps in documentation and coordinate audit requests. I also explain changes to internal procedures to remote colleagues.','Audit support','I helped our international team complete an audit successfully.']
 ];
 const all=document.createElement('details');all.className='halaall';all.innerHTML='<summary>Read both Hala Systems roles in full<i aria-hidden="true"></i></summary>';all.append($('.roles'),now);story.append(all);
 all.insertAdjacentHTML('beforebegin','<div class="rail" role="group" aria-label="Career milestones"></div><div class="panel" aria-live="polite"></div>');
 const rail=$('.rail'),panel=$('.panel');
 let current=0, timer, visible=false, paused=reduced.matches;
 const controls=document.createElement('div');
 controls.className='journeyControl';
 controls.innerHTML='<span></span><button type="button"></button>';
 rail.before(controls);
 const play=controls.querySelector('button');
 function schedule(){
   clearTimeout(timer);
   play.textContent=paused?'Play timeline':'Pause timeline';
   play.dataset.paused=String(paused);
   controls.firstChild.textContent=(current+1)+' / '+steps.length+(paused?' · Paused':' · 15 seconds per step');
   panel.setAttribute('aria-live',paused?'polite':'off');
   if(visible && !paused && !document.hidden)
     timer=setTimeout(()=>select((current+1)%steps.length),15000);
 }
 function select(n){
 current=n;
 schedule();
 const k=Math.min(n,2); $$(".leg").forEach((el,i)=>el.classList.toggle("past",i<k)); $$(".pin").forEach((b,i)=>b.setAttribute("aria-pressed",String(k===i)));let [date,label,title,desc,num,caption]=steps[n];Array.from(rail.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 panel.innerHTML='<div><small>'+(['Idlib','Gaziantep','Lisbon'][k]+' · '+date)+'</small><h3>'+title+'</h3><p>'+desc+'</p></div><aside>'+'<div class="big">'+num+'</div><p>'+caption+'</p>'+'</aside>';enter(panel.firstChild);enter(panel.lastChild,1)}
 steps.forEach(([date,label],i)=>{let b=document.createElement('button');b.innerHTML='<small>'+['Syria','Turkey','Portugal','Portugal','Portugal'][i]+'</small><strong>'+date+'</strong><span>'+label+'</span>';b.onclick=()=>{paused=true;select(i)};rail.append(b)});
 play.onclick=()=>{paused=!paused;schedule()};
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{if(reduced.matches){paused=true;schedule()}});
 new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;
   schedule();
 },{threshold:0}).observe(rail);
 select(0); $$(".pin").forEach((b,i)=>b.onclick=()=>{paused=true;select(i)});
}
if(h){
 const pic=h.querySelector('img');
 const sky=document.createElementNS('http://www.w3.org/2000/svg','svg');
 sky.setAttribute('class','sky');sky.setAttribute('viewBox','0 0 180 65');sky.setAttribute('aria-hidden','true');
 sky.innerHTML='<g fill="none" stroke="#193e30" stroke-width="2.2" stroke-linecap="round"><path d="M12 30q9-2 15 7 4-9 13-11"/><path d="M53 16q6-1 10 5 5-9 12-9"/><path d="M78 42q6-2 12 4 2-6 10-9"/></g>';h.append(sky);
 const spots=[[.877,.29,'Water project',0],[.54,.50,'City bakery',4]].map(([x,y,name,n])=>{
 let b=document.createElement('button');b.className='spot';b.setAttribute('aria-label','Open '+name);b.innerHTML='<b aria-hidden="true">+</b><span>'+name+' ↘</span>';
 b.onclick=()=>{group.querySelector('button').click();projects.forEach((p,i)=>p.open=i===n);let s=projects[n].querySelector('summary');s.focus({preventScroll:true});s.scrollIntoView({block:'center'})};
 h.append(b);return [x,y,b]});
 function place(){let w=pic.offsetWidth,t=pic.offsetHeight,W=Math.max(w,t*1.5),T=W/1.5;let xy=(x,y,b)=>{b.style.left=(pic.offsetLeft+(w-W)*.77+x*W)+'px';b.style.top=(pic.offsetTop+(t-T)*.5+y*T)+'px'};spots.forEach(a=>xy(...a));xy(.455,.195,sky)}
 new ResizeObserver(place).observe(h);place();if(motion)sky.animate([{transform:'translate(-24%,14%)',opacity:0},{opacity:1,offset:.3},{transform:'none',opacity:1}],{duration:2850,easing:'ease-out'});
 $$('.copy>*').forEach(enter);
 group.addEventListener('click',()=>projects.filter(p=>!p.hidden).forEach(enter));
 projects.forEach(p=>p.ontoggle=()=>{if(p.open)enter(p.querySelector('.story'))})
}
observe($$('.figures>div,.stats>div,.panel,div.canvas article,.timeline article,.pressgroup article,.mentions>div,.intro>*,.featured img'));

const linksGraphic=document.querySelector('.figures');
if(linksGraphic && motion){
 const draw=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
     draw.disconnect();
     if(motion) linksGraphic.querySelector('path').animate([{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],{duration:1100,easing:'ease-out'});
   }
 });
 draw.observe(linksGraphic);
}

const jobFold=document.querySelector('.jobFold');
if(jobFold){
  const revealJobs=()=>{jobFold.open=true};
  document.querySelectorAll('a[href="#experience"]').forEach(link=>link.addEventListener('click',revealJobs));
  function handleJobsHash(){if(location.hash==='#experience')revealJobs()}
  handleJobsHash();
  window.addEventListener('hashchange',handleJobsHash);
}

// Optional portfolio measurement. No Google request before opt-in.
;(() => {
  if (location.hostname !== 'naserhez.github.io') return;
  const id = 'G-H7L30QZR93', key = 'portfolio-analytics-v1';
  const lifetime = 15552000;
  let active = false;
  function preference() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value && value.until > Date.now() ? value.choice : null;
    } catch { return null; }
  }
  function start() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function tag() { window.dataLayer.push(arguments); }
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    let source = '';
    try { source = new URL(document.referrer).origin + '/'; } catch {}
    tag('config',id,{
      page_location:location.origin + location.pathname, page_referrer:source,
      cookie_domain:location.hostname, cookie_expires:lifetime, cookie_update:false,
      allow_google_signals:false, allow_ad_personalization_signals:false
    });
    const lib = document.createElement('script');
    lib.async = true;
    lib.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(lib);
    const record = name => { if (active) tag('event',name); };
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      if (a.protocol === 'mailto:') record('email_click');
      else if (a.hostname === 'www.linkedin.com') record('linkedin_click');
      else if (a.origin === location.origin) {
        if (a.pathname === '/Naser_Hezaber_Project_Management_CV.pdf') record('resume_project_click');
        if (a.pathname === '/Naser_Hezaber_Organisational_Development_CV.pdf') record('resume_operations_click');
      }
    },true);
    const stories = ['water','emergency','council','monitoring','bakery','audit','recruitment'];
    document.querySelectorAll('#work details').forEach((story,i) => {
      story.addEventListener('toggle', () => {
        if (story.open && stories[i]) record('project_' + stories[i]);
      });
    });
  }
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.style.cssText = 'background:transparent;color:inherit;font:inherit;cursor:pointer;border:none;padding:10px 0;text-decoration:underline;text-underline-offset:4px;min-height:44px';
  settings.textContent = 'Cookie settings';
  document.querySelector('footer .foot a')?.parentElement.append(settings);
  const panel = document.createElement('aside');
  panel.setAttribute('aria-label','Optional analytics cookies');
  panel.style.cssText = 'position:fixed;bottom:12px;right:12px;z-index:5000;box-sizing:border-box;width:min(410px,calc(100% - 24px));max-height:65vh;overflow:auto;background:#fbf8ef;color:#103e34;padding:16px 18px;font:16px/1.45 Lato,system-ui,sans-serif;border:1px solid #aebfb2;border-radius:12px;box-shadow:0 6px 26px #103e3430;text-align:left';
  panel.innerHTML = '<strong>Optional analytics cookies</strong><div style="font-size:15px;margin:5px 0">May I use Google Analytics to count visits, project views and clicks on Resume and contact links?</div><details style="border:0;font:inherit"><summary style="display:block;cursor:pointer;padding:4px 0;text-decoration:underline;font:inherit">Privacy details</summary>With your permission, Google processes a cookie identifier, pages visited, referral site, device information, approximate location and interactions for Naser Hezaber. No advertising features are enabled. Your choice is saved for up to 180 days on this browser. You can change it at any time using Cookie settings in the footer. <a style="text-decoration:underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a> · <a style="text-decoration:underline" href="mailto:eng.hezaber@gmail.com">Contact Naser</a></details><div style="display:flex;gap:10px;margin-top:10px"><button type="button">Decline</button><button type="button">Accept</button></div>';
  const buttons = panel.querySelectorAll('button');
  buttons.forEach((b,i) => {
    b.style.cssText = 'flex:1;background:#103e34;color:white;font:inherit;min-height:44px;padding:8px;cursor:pointer;border:0;border-radius:6px';
    b.onclick = () => {
      const choice = i ? 'yes' : 'no';
      try { localStorage.setItem(key,JSON.stringify({choice,until:Date.now()+lifetime*1000})); } catch {}
      panel.remove();
      if (i) start();
      else if (active) {
        active = false;
        window['ga-disable-'+id] = true;
        for (const name of ['_ga','_ga_'+id.slice(2)]) {
          document.cookie = name+'=; Max-Age=0; Path=/; Secure';
          document.cookie = name+'=; Max-Age=0; Path=/; Domain='+location.hostname+'; Secure';
        }
        location.reload();
      }
    };
  });
  const show = () => { panel.querySelector('details').open = false; document.body.append(panel); };
  settings.onclick = () => { show(); buttons[0].focus({preventScroll:true}); };
  window.addEventListener('storage',e=>{ if(e.key===key && active && preference()!=='yes') location.reload(); });
  window.addEventListener('pageshow',e=>{ if(e.persisted && (active !== (preference()==='yes') || panel.isConnected)) location.reload(); });
  const choice = preference();
  if (choice === 'yes') start();
  else if (choice !== 'no') show();
})();
