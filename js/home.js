function text(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
export function HomeView({calls=[],onSelect=()=>{}}={}){
 const section=document.createElement('section'); section.className='feed-grid'; section.setAttribute('aria-label','Public call reports');
 if(!calls.length){section.innerHTML='<p class="empty-state" role="status">No public calls are available right now.</p>';return section;}
 for(const item of calls){
  const card=document.createElement('button'); card.type='button'; card.className='story-card';
  const title=item.incident_type||'Public call';
  const place=item.location?.trim()||'Location not provided';
  card.innerHTML=`<span class="story-kicker">${text(item.status||'Unverified dispatch report')}</span><h2>${text(title)}</h2><p class="story-location">${text(place)}${item.city?`, ${text(item.city)}`:''}</p><p class="story-meta">${text(item.reported_at||'')}</p>`;
  card.setAttribute('aria-label',`${title}. Location: ${place}`); card.addEventListener('click',()=>onSelect(item)); section.append(card);
 }
 return section;
}
