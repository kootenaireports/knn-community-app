export function KnowView(){
 const section=document.createElement('section'); section.className='know-view'; section.setAttribute('aria-label','Be in the Know');
 const heading=document.createElement('h1'); heading.textContent='Be in the Know';
 const note=document.createElement('p'); note.className='empty-state'; note.setAttribute('role','status'); note.textContent='Tips have not been delivered yet.';
 section.append(heading,note); return section;
}
