const app = document.querySelector('#app');
const nav = document.querySelector('.tabbar');
const state = { selectedCallId: null };
function callIdFromPage() {
  const match = location.hash.match(/(?:call|incident|story)[-/:]?([A-Za-z0-9_-]+)/i);
  return match?.[1] || state.selectedCallId || '';
}
function renderTips() {
  if (!app) return;
  app.innerHTML = `<section class="page"><p class="eyebrow">PRIVATE TO YOUR ACCOUNT</p><h1 class="page-title">Your tips</h1><div class="unavailable"><strong>Tip history unavailable</strong><p>The Worker does not currently provide a public or authenticated tips-read endpoint. No submissions or statuses can be shown here.</p></div></section>`;
}
function renderTipForm() {
  if (!app) return;
  const id = callIdFromPage();
  app.innerHTML = `<section class="page"><p class="eyebrow">COMMUNITY TIP</p><h1 class="page-title">Send a Tip</h1><p>Share information with KNN. This is not an emergency service. Call 911 for immediate danger.</p><form class="tip-form" id="tip-form"><label for="incident-id">Incident ID</label><input id="incident-id" name="incidentId" value="${id.replace(/[&<>\"]/g,'')}" readonly placeholder="Open an incident to attach its ID"><label for="tip-location">Location</label><input id="tip-location" name="location" autocomplete="off"><label for="tip-description">What would you like to share?</label><textarea id="tip-description" name="description"></textarea><label for="tip-photos">Photo attachments</label><input id="tip-photos" type="file" accept="image/*" multiple disabled><p class="notice">Photo upload is unavailable until the Worker supports authenticated storage. Photos are plan-gated and will not be previewed here.</p><button type="submit" disabled>Submit tip unavailable</button><p class="tip-state" id="tip-status" role="status">The Worker has no tip-submission endpoint. This form will not send or save anything.</p></form><div class="separator"></div><button type="button" data-show-tips>View your tips</button></section>`;
  app.querySelector('#tip-form')?.addEventListener('submit', e => e.preventDefault());
  app.querySelector('[data-show-tips]')?.addEventListener('click', renderTips);
}
nav?.addEventListener('click', event => {
  const button = event.target.closest('[data-tab="tips"]');
  if (!button) return;
  event.preventDefault();
  nav.querySelectorAll('[data-tab]').forEach(item => item.classList.toggle('active', item === button));
  renderTips();
});
window.addEventListener('hashchange', () => {
  const opened = document.querySelector('[data-call-id], [data-incident-id]');
  state.selectedCallId = opened?.dataset.callId || opened?.dataset.incidentId || callIdFromPage();
});
window.KNNCommunityTips = { renderTipForm, renderTips, setCurrentCall(id) { state.selectedCallId = String(id || ''); } };
