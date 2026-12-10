export const state={calls:[],activeTab:'home',filter:'All',selectedCall:null,previousScroll:0,onboardingComplete:localStorage.getItem('knn-onboarded')==='yes',openCount:Number(localStorage.getItem('knn-open-count')||0),offenderAgreed:localStorage.getItem('knn-offender-agreed')==='yes'};
export const subscribe=fn=>{document.addEventListener('knn:state',fn);return()=>document.removeEventListener('knn:state',fn)};
export function update(patch){Object.assign(state,patch);document.dispatchEvent(new Event('knn:state'))}
export function setCalls(calls){update({calls:[...calls].sort((a,b)=>new Date(b.reported_at||0)-new Date(a.reported_at||0))})}
export function completeOnboarding(){localStorage.setItem('knn-onboarded','yes');update({onboardingComplete:true})}
export function agreeOffenderMap(){localStorage.setItem('knn-offender-agreed','yes');update({offenderAgreed:true})}
