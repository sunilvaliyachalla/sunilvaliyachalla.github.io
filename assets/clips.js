// Talent Pool for Jobs demo videos and aipg features, shared by demos.html and aipg.html.
(() => {
const MP = 'media/talentpool/';
const MA = 'media/aipg/';
// [file, title, description, portal, uses aipg]
const V = [
['resume-parsing','Resume upload and AI parsing','A candidate uploads a resume, and a local AI model extracts skills and experience in the background.','Candidate portal'],
['review-extraction','Reviewing what the AI found','Every extracted value shows its evidence. The candidate accepts, edits or rejects it before it reaches the profile.','Candidate portal'],
['resume-cross-check','Resume cross-check','aipg re-reads the resume. A phone number the AI missed sends the parse to review, with the reason shown.','Candidate portal',1],
['career-coach','Career coach','Jobs that suit the profile, with the reasons, and what to add to fit a job better.','Candidate portal'],
['adjacent-skills','Adjacent-skill suggestions','The career coach suggests a skill that at least five people in the pool list together with the candidate\'s own, and says which skill it comes from.','Candidate portal',1],
['assistant-memory','Notes for the assistant','A candidate keeps a note on the assistant page; the assistant recalls it with a read-only tool, and the candidate deletes it.','Candidate portal',1],
['job-requirements','AI-drafted job requirements','A recruiter writes a job description. The local model proposes structured requirements, applied only when the recruiter copies them in.','Recruiter portal'],
['plain-language-search','Plain-language talent search','A recruiter describes who they need in plain words, and the AI turns it into filters over candidates who opted in.','Recruiter portal'],
['match-center','Match Center','Candidates ranked for a job, with the arithmetic behind every score.','Recruiter portal'],
['talent-graph-explorer','Talent graph explorer','Skills and places as entities, widened to related skills through the graph, with why each candidate matched.','Recruiter portal',1],
['skill-graph-why','Skill-graph match reasons','Matching runs, and each candidate gets a skill-graph explanation of how they cover the job\'s skills.','Recruiter portal',1],
['duplicate-organizations','Duplicate organizations','A platform admin builds the report of look-alike employer and college names, merges two spellings into one, and keeps two different colleges apart.','Admin portal',1]
];
// [title, description, demo file]
const F = [
['Talent knowledge base','Opted-in candidate profiles become documents, passages and entities in aipg, kept apart from the main database. Contact details never go in, and people are never graph nodes.'],
['Graph-aware talent search','One aipg call combines vector and keyword search, required skills, filters such as years and city, and optional widening to related skills.'],
['Talent graph explorer','A recruiter screen with fuzzy skill look-up ("Javva" finds Java), a related-skills switch and "Why this candidate" with the evidence.','talent-graph-explorer'],
['Retrieval evaluation','A test bench that compares the current search with aipg search on a golden set: recall, ranking quality, speed and zero filter violations.'],
['Skill-graph match reasons','Jobs live in the knowledge base too. The Match Center shows, for each job skill, whether a candidate has it directly, through a related skill, or not.','skill-graph-why'],
['Resume cross-checks','aipg\'s pattern scanner checks the AI parser\'s e-mails, phones, links and dates. A disagreement sends the parse to review with the reason.','resume-cross-check'],
['Duplicate employers and colleges','A daily report finds look-alikes such as "Northwind Traders" and "Northwind Traders Ltd". An admin merges them or keeps them apart, and every decision is audited.','duplicate-organizations'],
['Adjacent-skill suggestions','Skill pairs learned from the pool, kept only when at least 5 people list both, so no single person can be identified. The career coach suggests the strongest.','adjacent-skills'],
['Assistant tools on the graph','The recruiter assistant searches the knowledge base and looks up employers, skills or colleges by an approximate name; its answers are checked against the resumes.'],
['Notes for the assistant','People keep notes for the assistant in aipg\'s agent memory, filtered by account. The assistant only reads them; they are in the data export and deleted with the account.','assistant-memory'],
['One database','The main data and the knowledge base can share one PostgreSQL 18 database with aipg; both test suites pass that way.']
];
// EASE AI document assistant on aipg: [file, title, description, live with the real Qwen models, one of the best three]
const A = [
['live-upload','Upload, read by the real Qwen model','A fictional grievance letter is uploaded. Qwen3-Embedding indexes it, and aipg\'s scanner finds the PAN, Aadhaar, phone number and e-mail; the Aadhaar is stored masked.',1,1],
['live-fields','Fields extracted by Qwen, checked by aipg','qwen3.5:4b reads a government order and fills in its fields: scheme, department, amount, income limit and closing date. aipg validates them against the document type, each linked to the passage it came from.',1,1],
['live-ask','A grounded answer with a checked citation','An officer asks a question. qwen3.5:4b answers on a plain CPU from the uploaded documents only and cites its source, and the answer is kept in the AI register with the model\'s name. The wait of about three minutes is real.',1,1],
['live-smart-search','Smart search','Qwen turns a plain-language question into search conditions, shown as chips, and aipg runs one hybrid vector and keyword search over the database.',1],
['live-erasure','Right to erasure','An admin forgets a person: every document that mentions their PAN is removed, and searching again finds nothing.',1],
['graph-explorer','Graph explorer','Find a scheme by name and open its neighbourhood in aipg\'s graph, such as the department that runs it. Each department sees only its own relations.'],
['recruitment-pack','Recruitment pack','Resumes matched to a job description with the must-have skills checked. A candidate\'s deletion request removes every resume with that e-mail.'],
['kyc-pack','KYC pack','A customer\'s documents checked against the list, names compared across them, and retention that shows what is due first and removes only after you confirm.'],
['insights','Insights','Questions about the extracted fields become read-only SQL with identifiers masked. A question the fields cannot answer gets a plain message.']
];
const aclips = document.getElementById('aclips');
if (aclips) {
  const best = aclips.dataset.set === 'best';
  aclips.innerHTML = A.filter((v) => !best || v[4]).map(([f, t, d, live]) => `<figure class="clip glass" id="a-${f}"><video src="${MA}${f}.mp4" poster="${MA}${f}.jpg" muted loop playsinline controls preload="metadata"${live ? ' data-live="1"' : ''} aria-label="Demo video: ${t}"></video><figcaption><h3>${t}</h3><p>${d}</p><div class="tags">${live ? '<span class="tag ai">Live: real Qwen models</span>' : '<span class="tag">Stand-in model</span>'}<span class="tag ai">aipg</span></div></figcaption></figure>`).join('');
}

const clips = document.getElementById('clips');
if (clips) {
  const only = clips.dataset.only;
  clips.innerHTML = V.filter((v) => only !== 'aipg' || v[4]).map(([f, t, d, w, a]) => `<figure class="clip glass" id="v-${f}"><video src="${MP}${f}.mp4" poster="${MP}${f}.jpg" muted loop playsinline controls preload="metadata" aria-label="Demo video: ${t}"></video><figcaption><h3>${t}</h3><p>${d}</p><div class="tags"><span class="tag">${w}</span>${a ? '<span class="tag ai">aipg</span>' : ''}</div></figcaption></figure>`).join('');
}
const feats = document.getElementById('feats');
if (feats) {
  feats.innerHTML = F.map(([t, d, v]) => `<div class="feat glass"><span class="badge done">Built</span><h3>${t}</h3><p>${d}</p>${v ? `<a class="repo" href="#v-${v}">Watch the demo ↓</a>` : ''}</div>`).join('');
}

// Slow by default: the tests click through in seconds. Play what is on screen, pause the rest.
const vids = [...document.querySelectorAll('.clip video, .dp video')];
let rate = 0.25;
const setRate = (v) => { const r = v.dataset.live ? 1 : rate; v.defaultPlaybackRate = r; v.playbackRate = r; };
vids.forEach((v) => { setRate(v); v.addEventListener('loadedmetadata', () => setRate(v)); v.addEventListener('play', () => setRate(v)); });
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.4 });
  vids.forEach((v) => io.observe(v));
}
const sp = document.getElementById('speed');
if (sp) {
  sp.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    rate = +b.dataset.r;
    sp.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    vids.forEach(setRate);
  });
}
})();
