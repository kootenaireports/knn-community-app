export function AccountView({onSignIn=()=>{}}={}){
 const section=document.createElement('section'); section.className='account-view'; section.setAttribute('aria-label','Account');
 const heading=document.createElement('h1'); heading.textContent='Account';
 const message=document.createElement('p'); message.textContent='Account details are shown only after sign in.';
 const button=document.createElement('button'); button.type='button'; button.className='primary-button'; button.textContent='Sign in'; button.addEventListener('click',onSignIn);
 const note=document.createElement('p'); note.className='empty-state'; note.textContent='Sign in service is not available yet.'; note.hidden=true;
 button.addEventListener('click',()=>{note.hidden=false;});
 section.append(heading,message,button,note); return section;
}
