import { route } from './router.js';
import { HomeView } from './home.js';
import { MapView } from './map.js';
import { KnowView } from './know.js';
import { AccountView } from './account.js';

const root = document.querySelector('#app');
const viewRoot = document.querySelector('#view');
const tabButtons = [...document.querySelectorAll('[data-tab]')];
let calls = [];
let activeTab = 'home';
let storyScroll = 0;
let feedError = false;
const visitCount = Number(localStorage.getItem('knn-open-count') || 0) + 1;
localStorage.setItem('knn-open-count', String(visitCount));
function addMeta(name, content, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let meta = document.head.querySelector(selector);
  if (!meta) { meta = document.createElement('meta'); meta.setAttribute(property ? 'property' : 'name', name); document.head.append(meta); }
  meta.content = content;
}
function updateStoryMetadata(item = null) {
  const title = item ? `${item.incident_type || 'Public call'} | Kootenai News Network` : 'Kootenai News Network';
  const location = item?.location?.trim() || 'Location not provided';
  const description = item ? `${location}${item.city ? `, ${item.city}` : ''}. Public call report from Kootenai County.` : 'Local news and public safety updates for Kootenai County.';
  document.title = title;
  addMeta('description', description); addMeta('og:title', title, true); addMeta('og:description', description, true); addMeta('og:type', item ? 'article' : 'website', true); addMeta('twitter:card', 'summary');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f5f5f7');
}
function makeButton(label, className, onClick) { const b=document.createElement('button'); b.type='button'; b.className=className; b.textContent=label; b.addEventListener('click',onClick); return b; }
function render() {
  if (!viewRoot) return;
  const views = {
    home: target => target.append(HomeView({calls,onSelect:openStory})),
    map: target => target.append(MapView({calls,onSelect:openStory,onOffender:showOffenderMap})),
    know: target => target.append(KnowView()),
    account: target => target.append(AccountView())
  };
  activeTab = route(activeTab, views, viewRoot);
  const empty=viewRoot.querySelector('.empty-state'); if(empty&&feedError) empty.textContent='Public calls are temporarily unavailable.';
}
function openStory(item) {
  storyScroll=window.scrollY;
  const sheet=document.createElement('section'); sheet.className='story-sheet'; sheet.id='story-sheet'; sheet.setAttribute('role','dialog'); sheet.setAttribute('aria-modal','true'); sheet.setAttribute('aria-labelledby','story-title');
  const back=makeButton('Back to reports','secondary-button',closeStory);
  const status=document.createElement('p'); status.className='story-kicker'; status.textContent=item.status||'Unverified dispatch report';
  const title=document.createElement('h1'); title.id='story-title'; title.textContent=item.incident_type||'Public call';
  const place=document.createElement('p'); place.className='story-location'; place.textContent=`${item.location?.trim()||'Location not provided'}${item.city?`, ${item.city}`:''}`;
  const time=document.createElement('p'); time.className='story-meta'; time.textContent=item.reported_at||'';
  const body=document.createElement('div'); body.className='story-detail-body'; const note=document.createElement('p'); note.textContent='This is a public call report. Details may change as information is verified.'; body.append(note);
  sheet.append(back,status,title,place,time,body); root.append(sheet); updateStoryMetadata(item); history.pushState({story:true},'',`#story-${encodeURIComponent(item.id||item.reported_at||'report')}`); back.focus();
}
function closeStory() { document.querySelector('#story-sheet')?.remove(); if(location.hash.startsWith('#story')) history.back(); updateStoryMetadata(); window.scrollTo(0,storyScroll); }
window.addEventListener('popstate',()=>{if(!location.hash.startsWith('#story')){document.querySelector('#story-sheet')?.remove();updateStoryMetadata();window.scrollTo(0,storyScroll);}});
function showOffenderMap() {
  const accepted=localStorage.getItem('knn-lawful-use-accepted')==='yes';
  const panel=document.createElement('section'); panel.className='agreement-sheet'; panel.setAttribute('role','dialog'); panel.setAttribute('aria-modal','true'); panel.setAttribute('aria-label','Offender map use agreement');
  const heading=document.createElement('h2'); heading.textContent=accepted?'Offender map':'Lawful use agreement'; panel.append(heading);
  const message=document.createElement('p'); message.textContent=accepted?'Offender map data is not available in the public calls feed.':'Use this information only for lawful safety planning. Do not use it to harass, threaten, or confront anyone.'; panel.append(message);
  if(!accepted) panel.append(makeButton('Agree and continue','primary-button',()=>{localStorage.setItem('knn-lawful-use-accepted','yes');panel.remove();showOffenderMap();}));
  panel.append(makeButton('Close','secondary-button',()=>panel.remove())); viewRoot.append(panel);
}
async function loadCalls() {
  try { const response=await fetch('https://knn-admin.kootenaireports.workers.dev/api/public/calls',{cache:'no-store'}); if(!response.ok) throw new Error('Feed unavailable'); const payload=await response.json(); calls=Array.isArray(payload.calls)?payload.calls:[]; feedError=false; }
  catch { calls=[]; feedError=true; }
  render();
}
function attachBrandAsset() {
  fetch('./old-index.html').then(r=>r.ok?r.text():'').then(source=>{
    const logo=source.match(/data:image\/webp;base64,[A-Za-z0-9+/=]+/); if(!logo) return;
    document.querySelectorAll('[data-knn-logo]').forEach(img=>{img.src=logo[0];img.hidden=false;});
    for(const rel of ['icon','apple-touch-icon']){let link=document.querySelector(`link[rel="${rel}"]`);if(!link){link=document.createElement('link');link.rel=rel;document.head.append(link);}link.href=logo[0];}
  }).catch(()=>{});
}
function showOnboarding() {
  if(localStorage.getItem('knn-onboarding-done')==='yes') return;
  const cards=[['Local reports','Read public call reports from the Kootenai County feed.'],['Location details','Reports show location information when it is supplied.'],['Use information responsibly','Dispatch reports can be unverified and may change.']]; let index=0;
  const dialog=document.createElement('section');dialog.className='onboarding-sheet';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Welcome to Kootenai News Network');
  const draw=()=>{dialog.replaceChildren();const h=document.createElement('h2');h.textContent=cards[index][0];const p=document.createElement('p');p.textContent=cards[index][1];const count=document.createElement('p');count.className='story-meta';count.textContent=`${index+1} of ${cards.length}`;const next=makeButton(index===2?'Done':'Continue','primary-button',()=>{if(index<2){index++;draw();}else{localStorage.setItem('knn-onboarding-done','yes');dialog.remove();maybePlanOffer();}});dialog.append(h,p,count,next);};draw();document.body.append(dialog);
}
function maybePlanOffer() {
  if(visitCount!==2||localStorage.getItem('knn-plan-offer-dismissed')==='yes') return;
  const offer=document.createElement('section');offer.className='plan-note';offer.setAttribute('role','dialog');offer.setAttribute('aria-label','Plan information');const p=document.createElement('p');p.textContent='Plan information is not available yet.';offer.append(p,makeButton('Not now','secondary-button',()=>{localStorage.setItem('knn-plan-offer-dismissed','yes');offer.remove();}));document.body.append(offer);
}
function launch() {
  const splash=document.createElement('div');splash.id='launch-screen';splash.className='launch-screen';splash.innerHTML='<img data-knn-logo alt="Kootenai News Network logo" hidden><span>Kootenai News Network</span>';document.body.append(splash);attachBrandAsset();
  const finish=()=>{splash.classList.add('launch-hidden');setTimeout(()=>splash.remove(),220);showOnboarding();}; if(matchMedia('(prefers-reduced-motion: reduce)').matches) finish(); else setTimeout(finish,1000);
}
tabButtons.forEach(button=>button.addEventListener('click',()=>{document.querySelector('#story-sheet')?.remove();activeTab=button.dataset.tab;render();window.scrollTo(0,0);}));
render(); loadCalls(); setInterval(loadCalls,60000); launch();
