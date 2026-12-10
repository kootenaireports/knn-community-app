export const routes=['home','map','know','account'];
export function route(tab,views,root=document.querySelector('#app')){
 const name=routes.includes(tab)?tab:'home';
 const view=views[name];
 if(root&&typeof view==='function'){root.replaceChildren();view(root);}
 document.querySelectorAll('[data-tab]').forEach(button=>{
  const active=button.dataset.tab===name;
  button.classList.toggle('active',active);
  button.setAttribute('aria-current',active?'page':'false');
 });
 return name;
}
