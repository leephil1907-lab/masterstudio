const examples = [
  { id: 'hero', name: 'Editorial hero', category: 'Layout', description: 'A responsive split hero with clear hierarchy and a primary action.', markup: '<section class="dl-hero"><div><span class="dl-kicker">DIGITAL EXPERIENCE / 01</span><h2>Make your next idea <em>unmissable.</em></h2><p>Build a clear story around your product, then give visitors one useful next step.</p><a class="dl-action" href="#">Explore the work <span>↗</span></a></div><div class="dl-visual"><div class="dl-orbit"></div><div class="dl-orb"></div><span>STUDIO / 2026</span></div></section>' },
  { id: 'cards', name: 'Feature grid', category: 'Content', description: 'A flexible three-column card system that collapses cleanly on smaller screens.', markup: '<section class="dl-features"><article><span>01 / DISCOVER</span><h3>Find the signal.</h3><p>Lead with the benefit and keep supporting detail concise.</p></article><article><span>02 / DESIGN</span><h3>Make it clear.</h3><p>Use consistent spacing, contrast and meaningful visual grouping.</p></article><article><span>03 / DELIVER</span><h3>Ship with proof.</h3><p>Make the next action obvious and test every interaction.</p></article></section>' },
  { id: 'form', name: 'Account form', category: 'Forms', description: 'A compact, accessible sign-in pattern with explicit labels and focus states.', markup: '<form class="dl-form"><span class="dl-kicker">MEMBER ACCESS</span><h3>Welcome back.</h3><label>Email address<input type="email" placeholder="you@example.com" autocomplete="email"></label><label>Password<input type="password" placeholder="Enter your password" autocomplete="current-password"></label><button type="button" class="dl-action">Continue <span>→</span></button><small>Connect this form to a real authentication provider before production use.</small></form>' }
];

export function showDesignLab(dialog) {
  const content = dialog.querySelector('#dialog-content');
  content.innerHTML = `
    <div class="dl-head"><div><div class="eyebrow">MASTER STUDIO / DESIGN SYSTEM</div><h2>Web Design Lab</h2><p>Reusable, responsive patterns informed by the WebSiteDesign coursework. Rebuilt as original components for this workspace.</p></div><a class="dl-source" href="https://github.com/leephil1907-lab/WebSiteDesign" target="_blank" rel="noreferrer">Source repository ↗</a></div>
    <div class="dl-tabs" role="tablist" aria-label="Design patterns">
      <button class="active" data-dl-tab="hero" role="tab" aria-selected="true">Hero layout</button>
      <button data-dl-tab="cards" role="tab" aria-selected="false">Feature grid</button>
      <button data-dl-tab="form" role="tab" aria-selected="false">Account form</button>
    </div>
    <div class="dl-workspace">
      <section class="dl-preview-wrap"><div class="dl-preview-label"><span>LIVE PREVIEW</span><span>RESPONSIVE / FLUID</span></div><div class="dl-preview" id="dl-preview">${examples[0].markup}</div></section>
      <aside class="dl-inspector"><span class="dl-kicker">COMPONENT NOTES</span><h3 id="dl-name">Editorial hero</h3><p id="dl-description">${examples[0].description}</p><div class="dl-meta"><span>Category</span><b id="dl-category">Layout</b></div><div class="dl-meta"><span>Source</span><b>Original implementation</b></div><button class="dl-copy" id="dl-copy">Copy HTML snippet <span>↗</span></button><p class="dl-copy-status" id="dl-copy-status" aria-live="polite"></p></aside>
    </div>
    <p class="dl-footnote">These are front-end patterns, not connected product features. Authentication, form submission, navigation and external data must be wired to verified services before production use.</p>`;
  const preview = content.querySelector('#dl-preview');
  let active = examples[0];
  content.querySelectorAll('[data-dl-tab]').forEach(tab => tab.addEventListener('click', () => {
    active = examples.find(item => item.id === tab.dataset.dlTab);
    content.querySelectorAll('[data-dl-tab]').forEach(item => { const selected = item === tab; item.classList.toggle('active', selected); item.setAttribute('aria-selected', String(selected)); });
    preview.innerHTML = active.markup;
    content.querySelector('#dl-name').textContent = active.name;
    content.querySelector('#dl-description').textContent = active.description;
    content.querySelector('#dl-category').textContent = active.category;
    content.querySelector('#dl-copy-status').textContent = '';
  }));
  content.querySelector('#dl-copy').addEventListener('click', async () => {
    const status = content.querySelector('#dl-copy-status');
    try { await navigator.clipboard.writeText(active.markup); status.textContent = 'HTML snippet copied.'; }
    catch { status.textContent = 'Clipboard unavailable in this browser. Select the preview markup from the source file.'; }
  });
  dialog.showModal();
}
