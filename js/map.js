export function MapView({calls=[],onSelect=()=>{},onOffender=()=>{}}={}){
 const section=document.createElement('section'); section.className='map-view'; section.setAttribute('aria-label','Call map');
 const heading=document.createElement('h1'); heading.textContent='Map'; section.append(heading);
 const mapped=calls.filter(c=>Number.isFinite(Number(c.lat))&&Number.isFinite(Number(c.lng)));
 const notice=document.createElement('p'); notice.className='map-notice'; notice.setAttribute('role','status'); notice.textContent=mapped.length?'Map pins require the map service to load. Showing reports with published coordinates below.':'No public calls with map coordinates are available.'; section.append(notice);
 const list=document.createElement('ul'); list.className='grouped-list';
 for(const call of mapped){const row=document.createElement('li');const button=document.createElement('button');button.type='button';button.className='list-row';button.innerHTML=`<strong>${escapeText(call.incident_type||'Public call')}</strong><span>${escapeText(call.location?.trim()||'Location not provided')}${call.city?`, ${escapeText(call.city)}`:''}</span>`;button.addEventListener('click',()=>onSelect(call));row.append(button);list.append(row);}
 section.append(list);
 const offender=document.createElement('button'); offender.type='button'; offender.className='secondary-button'; offender.textContent='Offender map'; offender.addEventListener('click',onOffender); section.append(offender);
 return section;
}
function escapeText(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
