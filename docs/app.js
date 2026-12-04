/* Claude skills site: loads skills from the repo at runtime and renders them. */
(function () {
  'use strict';
  const { esc, plain, slugify } = MD;
  const $ = (s, r) => (r || document).querySelector(s);
  const main = $('#main');
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } },
  };
  const LOCAL = /[?&]local=1\b/.test(location.search) || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const S = { manifest: null, skills: [], links: [], ready: null, os: store.get('os') || (/Windows/i.test(navigator.userAgent) ? 'win' : 'unix') };
  const live = (msg) => { $('#live').textContent = ''; setTimeout(() => { $('#live').textContent = msg; }, 30); };

  /* ---------- theme ---------- */
  const themeBtn = $('#theme');
  function syncTheme() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store.set('theme', next);
    syncTheme();
  });
  syncTheme();

  /* ---------- clipboard ---------- */
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall through */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:-9999px';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  async function copyFrom(btn, text) {
    const label = btn.dataset.label || btn.textContent;
    btn.dataset.label = label;
    const ok = await copyText(text);
    btn.textContent = ok ? 'Copied' : 'Copy failed';
    if (ok) btn.setAttribute('data-done', '');
    live(ok ? 'Copied to clipboard' : 'Could not copy. Select the text and copy it by hand.');
    setTimeout(() => { btn.textContent = label; btn.removeAttribute('data-done'); }, 1800);
  }

  /* ---------- data ---------- */
  const rawBase = (s) => 'https://raw.githubusercontent.com/' + s.repo + '/' + s.branch + '/';
  const useLocal = (s) => LOCAL && s.repo === S.manifest.repo;
  const fileUrl = (s, file) => (useLocal(s) ? '../' : rawBase(s)) + s.path + '/' + file;
  const ghTree = (s) => 'https://github.com/' + s.repo + '/tree/' + s.branch + '/' + s.path;
  const ghBlob = (s, file) => 'https://github.com/' + s.repo + '/blob/' + s.branch + '/' + s.path + '/' + file;
  const repoName = (s) => s.repo.split('/')[1];

  function installCmd(s, os) {
    const url = 'https://github.com/' + s.repo + '.git';
    if (os === 'win') {
      return 'git clone --depth 1 ' + url + '\nNew-Item -ItemType Directory -Force "$HOME\\.claude\\skills" | Out-Null\nCopy-Item -Recurse "' + repoName(s) + '\\' + s.path.replace(/\//g, '\\') + '" "$HOME\\.claude\\skills\\"';
    }
    return 'git clone --depth 1 ' + url + '\nmkdir -p ~/.claude/skills\ncp -r ' + repoName(s) + '/' + s.path + ' ~/.claude/skills/';
  }
  function installAll(os) {
    const url = 'https://github.com/' + S.manifest.repo + '.git', n = S.manifest.repo.split('/')[1];
    if (os === 'win') return 'git clone --depth 1 ' + url + '\nNew-Item -ItemType Directory -Force "$HOME\\.claude\\skills" | Out-Null\nCopy-Item -Recurse "' + n + '\\skills\\*" "$HOME\\.claude\\skills\\"';
    return 'git clone --depth 1 ' + url + '\nmkdir -p ~/.claude/skills\ncp -r ' + n + '/skills/* ~/.claude/skills/';
  }

  async function fetchText(url) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 12000);
    try {
      const r = await fetch(url, { signal: ctl.signal, cache: 'no-cache' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.text();
    } finally { clearTimeout(t); }
  }

  function resolveLink(s, file, key) {
    return (u) => {
      u = u.trim();
      const doc = '#/skill/' + s.id + '/' + key;
      if (u.startsWith('#')) return { href: doc + '?h=' + encodeURIComponent(u.slice(1)) };
      if (/^https?:/i.test(u)) return { href: u, ext: true };
      if (/^mailto:/i.test(u)) return { href: u };
      if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.startsWith('//')) return null;
      const parts = u.split('#');
      let path;
      try { path = new URL(parts[0], 'https://x/' + s.path + '/' + file).pathname.slice(1); } catch (e) { return null; }
      const rel = path.startsWith(s.path + '/') ? path.slice(s.path.length + 1) : null;
      const target = rel && s.docs.find((d) => d.file === rel);
      if (target) return { href: '#/skill/' + s.id + '/' + target.key + (parts[1] ? '?h=' + encodeURIComponent(parts[1]) : '') };
      return { href: 'https://github.com/' + s.repo + '/blob/' + s.branch + '/' + decodeURI(path), ext: true };
    };
  }

  async function loadSkill(s) {
    s.docs = [{ key: 'skill', file: 'SKILL.md', label: 'SKILL.md' }].concat((s.references || []).map((f) => ({
      key: f.replace(/\.md$/i, '').replace(/[^\w-]+/g, '-'), file: 'references/' + f, label: f,
    })));
    await Promise.all(s.docs.map(async (d) => {
      try {
        const text = await fetchText(fileUrl(s, d.file));
        const fm = MD.parseFront(text);
        d.meta = fm.meta;
        const r = MD.render(fm.body, {
          anchor: (id) => '#/skill/' + s.id + '/' + d.key + '?h=' + id,
          link: resolveLink(s, d.file, d.key),
        });
        d.ok = true; d.html = r.html; d.headings = r.headings; d.tables = r.tables; d.body = fm.body;
        const h1 = r.headings.find((h) => h.level === 1);
        if (d.key !== 'skill' && h1) d.label = h1.text;
      } catch (e) { d.ok = false; }
    }));
    const main = s.docs[0];
    s.ok = !!main.ok;
    s.title = (main.meta && main.meta.name) || s.id;
    s.description = (main.meta && main.meta.description) || '';
  }

  /* ---------- link explorer data ---------- */
  const URL_IN = /\]\((https?:\/\/[^)\s]+)\)|(https?:\/\/[^\s)|<>]+)/;
  const firstUrl = (c) => {
    const m = URL_IN.exec(c || '');
    if (m) return (m[1] || m[2]).replace(/[.,;]+$/, '');
    const t = plain(c || '').trim();
    let b = /^((?:[a-z0-9-]+\.)+[a-z]{2,}\/[^\s|]*)$/i.exec(t);   // bare domain/path, e.g. github.com/a/b
    if (b) return 'https://' + b[1].replace(/[.,;]+$/, '');
    b = /^([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)$/.exec(t);              // owner/repo shorthand
    return b ? 'https://github.com/' + b[1] : '';
  };
  // Group free-text verdicts into a few buckets, judged by how the verdict starts.
  const BUCKETS = [
    [/^(not evaluated|could not|unverified|n\/a)/, 'Not evaluated', 'neutral'],
    [/^(use with|adopted with|conditional|tried|try|caution|maybe|depends|paid)/, 'Use with care', 'maybe'],
    [/^(use|adopt|recommended|yes|keep|ship)/, 'Use', 'yes'],
    [/^(study|reference|inspiration|learn|read)/, 'Study / reference', 'neutral'],
    [/^(defer|later|placeholder|parked|planned|on hold|not yet)/, 'Later', 'neutral'],
    [/^(reject|avoid|drop|not used|no|don'?t|skip|never|dead|excluded|banned)/, 'Avoid', 'no'],
  ];
  const bucketOf = (t) => {
    const s = (t || '').toLowerCase().replace(/^[^a-z]+/, '');
    for (const [re, label, tone] of BUCKETS) if (re.test(s)) return [label, tone];
    return [s ? 'Other' : 'No verdict', 'neutral'];
  };
  const toneOf = (t) => {
    t = t.toLowerCase();
    if (/\b(avoid|no|not|don'?t|skip|reject\w*|declined|never|dead|closed|bad|risky|ban\w*)\b/.test(t)) return 'no';
    if (/\b(maybe|caution|careful|check|conditional|situational|depends|partial|mixed|limited|watch|review|ask|verify|later|optional|mind)\b/.test(t)) return 'maybe';
    if (/\b(use|yes|recommended?|good|great|safe|best|ok|okay|ship|adopt|works?|trusted|keep|fine|free|open)\b/.test(t)) return 'yes';
    return 'neutral';
  };
  const GLYPH = { yes: '✓', maybe: '~', no: '×', neutral: '•' };

  function buildLinks() {
    const rows = [];
    S.skills.forEach((s) => s.docs.forEach((d) => {
      if (!d.ok) return;
      d.tables.forEach((t) => {
        const H = t.headers.map((h) => plain(h).toLowerCase());
        const col = (re, skip) => H.findIndex((h, i) => re.test(h) && !skip.includes(i));
        const hasUrl = (i) => t.rows.some((r) => firstUrl(r[i]));
        let u = H.findIndex((h, i) => /url|link|href|website|site|source|page/.test(h) && hasUrl(i));
        if (u < 0) {
          let best = -1, n = 0;
          H.forEach((h, i) => { const c = t.rows.filter((r) => firstUrl(r[i])).length; if (c > n) { n = c; best = i; } });
          if (best >= 0 && n * 2 >= t.rows.length) u = best;
        }
        if (u < 0) return;
        const used = [u];
        const pick = (re) => { const i = col(re, used); if (i >= 0) used.push(i); return i; };
        const v = pick(/verdict|status|rating|recommend|decision|fit/);
        const lic = pick(/licen[cs]e|terms/);
        const w = pick(/when|use (it )?(for|when)|best for|why|notes?|purpose|good for|what|description|about/);
        let n = pick(/^(name|tool|site|project|resource|title|portal|library|asset|pack|service|platform|engine|item)/);
        if (n < 0) { n = H.findIndex((h, i) => !used.includes(i)); if (n >= 0) used.push(n); }
        t.rows.forEach((r) => {
          const url = firstUrl(r[u]);
          if (!url) return;
          const nameSrc = n >= 0 ? r[n] : r[u];
          const linkText = /\[([^\]]+)\]\(/.exec(r[u] || '');
          const name = plain(nameSrc || (linkText && linkText[1]) || url) || url;
          const verdict = v >= 0 ? plain(r[v] || '') : '';
          const extra = H.map((h, i) => [t.headers[i], plain(r[i] || '')]).filter(([, val], i) => !used.includes(i) && val);
          let host = url;
          try { host = new URL(url).hostname.replace(/^www\./, '') + (new URL(url).pathname.length > 1 ? new URL(url).pathname.replace(/\/$/, '') : ''); } catch (e) { /* keep url */ }
          const [vkey, vtone] = bucketOf(verdict);
          let section = (t.section || d.label).replace(/^\d+(\.\d+)*\.?\s+/, '');
          const isNew = /^Added \d{4}-\d\d-\d\d/.test(section);
          if (isNew) section = 'Recently added';
          else if (/^What changed since/.test(section)) section = 'Corrections';
          rows.push({
            name, url, host, verdict, vkey, tone: vtone, license: lic >= 0 ? plain(r[lic] || '') : '',
            when: w >= 0 ? plain(r[w] || '') : '', extra, section, isNew, heading: t.heading,
            hash: '#/skill/' + s.id + '/' + d.key + '?h=' + slugify(t.heading || ''), where: s.title + ' / ' + d.label,
          });
        });
      });
    }));
    S.links = rows;
  }

  /* ---------- views ---------- */
  function setNav(name) {
    document.querySelectorAll('[data-nav]').forEach((a) => {
      if (a.dataset.nav === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  const loadingHtml = '<div class="wrap" style="padding:60px var(--gutter)"><p>Loading skills from the repository…</p></div>';

  /* ---------- router demo: runs the real SKILL.md router table over the real reference files ---------- */
  const STOP = new Set('the a an my i to of in on and or for is it its can how make with this that from at by be are do does not into our your you me we some when what why get got very too so as'.split(' '));
  const stem = (w) => (w.length > 5 && w.endsWith('ing') ? w.slice(0, -3) : w.length > 4 && w.endsWith('es') ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w.length > 4 && w.endsWith('ed') ? w.slice(0, -2) : w);
  const words = (t) => (t || '').toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w)).map(stem);
  const EXAMPLES = [
    'Shader shows black rings on some GPUs',
    'My sprite animation jitters between frames',
    'Can I put Quaternius models in a public repo?',
    'Run a voice model on a 4 GB GPU',
    'Get my browser game accepted by Poki',
    'Rig a character I made with image-to-3D',
    'Codex keeps hitting its usage limit',
  ];

  function routerIndex(s) {
    if (s.rindex) return s.rindex;
    const top = s.docs[0];
    const table = top.ok && top.tables.find((t) => t.headers.some((h) => /read it when/i.test(plain(h))));
    if (!table) return null;
    const files = table.rows.map((r) => {
      const file = plain(r[0]).replace(/`/g, '').trim();
      const d = s.docs.find((x) => x.file === 'references/' + file);
      if (!d || !d.ok) return null;
      // Split the file into rule-sized lines, each tagged with the heading it sits under.
      const lines = [];
      let hi = -1, fence = false;
      d.body.split('\n').forEach((ln) => {
        if (/^\s*```/.test(ln)) { fence = !fence; return; }
        if (fence) return;
        if (/^#{1,6}\s/.test(ln)) { hi++; return; }
        const t = ln.replace(/^\s*(?:[-*]|\d+\.)\s+/, '').trim();
        const h = d.headings[hi];
        if (!h || h.level < 2 || t.length < 40 || /^\|?\s*-{3}/.test(t) || /^\|\s*(Check|Tier|Old|Need|Thing|File|Link)\s*\|/.test(t)) return;   // skip intros and table headers
        const codes = [];                                   // keep * and _ inside code spans
        const kept = t.replace(/`([^`]*)`/g, (m, c) => { codes.push(c); return '\u0001' + (codes.length - 1) + '\u0001'; });
        const txt = plain(kept.replace(/\|/g, ' · ').replace(/^\s*·\s*|\s*·\s*$/g, '')).replace(/\u0001(\d+)\u0001/g, (m, i) => codes[+i]);
        lines.push({ txt, w: new Set(words(txt)), h: d.headings[hi] || null });
      });
      const all = new Set(); lines.forEach((l) => l.w.forEach((w) => all.add(w)));
      return { file, d, when: plain(r[1]), whenW: new Set(words(r[1] + ' ' + file.replace(/\.md$/, ''))), headW: new Set(words(d.headings.map((h) => h.text).join(' '))), all, lines };
    }).filter(Boolean);
    const df = new Map();
    files.forEach((f) => f.all.forEach((w) => df.set(w, (df.get(w) || 0) + 1)));
    s.rindex = { files, df, n: files.length };
    return s.rindex;
  }

  function runRouter(s, q) {
    const ix = routerIndex(s);
    if (!ix) return null;
    const terms = [...new Set(words(q))];
    if (!terms.length) return { terms, ranked: [] };
    const idf = (w) => Math.log(1 + ix.n / (ix.df.get(w) || 0.5));
    const ranked = ix.files.map((f) => {
      let score = 0;
      terms.forEach((w) => {
        if (f.whenW.has(w)) score += 3 * idf(w);
        if (f.headW.has(w)) score += 1.5 * idf(w);
        if (f.all.has(w)) score += idf(w);
      });
      return { f, score };
    }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
    const best = ranked[0];
    let rules = [];
    if (best) {
      const L = best.f.lines, ldf = (w) => L.filter((l) => l.w.has(w)).length;
      const lidf = new Map(terms.map((w) => [w, Math.log(1 + L.length / (ldf(w) || 1))]));   // words rare inside this file count most
      rules = L.map((l) => {
        let sc = 0; terms.forEach((w) => { if (l.w.has(w)) sc += lidf.get(w) * idf(w); });
        if (sc && /\d/.test(l.txt)) sc += 0.6;             // numbers beat adjectives
        if (sc && l.txt.length > 420) sc *= 0.8;          // prefer a rule over a paragraph
        return { l, sc };
      }).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 2);
    }
    return { terms, ranked, rules };
  }

  function hilite(text, terms) {
    let h = esc(text.length > 240 ? text.slice(0, text.lastIndexOf(' ', 236)) + ' …' : text);
    terms.filter((t) => t.length > 2).forEach((t) => {
      h = h.replace(new RegExp('\\b(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[a-z]*)', 'gi'), '<mark>$1</mark>');
    });
    return h;
  }

  function routerResult(s, q) {
    const r = runRouter(s, q);
    if (!r) return '<p class="r-note">The router table did not load. <a href="' + esc(ghTree(s)) + '" target="_blank" rel="noopener noreferrer">Read the skill on GitHub</a>.</p>';
    if (!r.ranked.length) return '<p class="r-note">No reference file matches those words. Try naming the thing: sprite, shader, subtitle, licence, portal.</p>';
    const b = r.ranked[0], f = b.f;
    const href = '#/skill/' + s.id + '/' + f.d.key;
    const alt = r.ranked.slice(1, 3).map((x) => '<a href="#/skill/' + s.id + '/' + x.f.d.key + '">' + esc(x.f.file) + '</a>').join(', ');
    return '<div class="r-out">' +
      '<p class="r-step">Claude opens</p><p class="r-file"><a href="' + href + '">references/' + esc(f.file) + '</a></p>' +
      '<p class="r-why"><span>Why this file:</span> read it when you ' + hilite(f.when, r.terms) + '</p>' +
      (r.rules.length ? '<p class="r-step">Rules it finds there</p><ol class="r-rules">' + r.rules.map((x) =>
        '<li><p>' + hilite(x.l.txt, r.terms) + '</p>' + (x.l.h ? '<a class="r-src" href="' + href + '?h=' + esc(x.l.h.id) + '">' + esc(x.l.h.text) + '</a>' : '') + '</li>').join('') + '</ol>' : '') +
      (alt ? '<p class="r-alt">Also relevant: ' + alt + '</p>' : '') + '</div>';
  }

  function routerPanel(s) {
    return '<section class="router" aria-labelledby="rt"><div class="r-bar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 1h7l3 3v11H3z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><span>' + esc(s.path) + '/SKILL.md, router</span></div>' +
      '<div class="r-body"><h2 id="rt">Try the router</h2>' +
      '<form class="r-form" id="rform"><label for="rq">Describe a task the way you would tell Claude</label>' +
      '<div class="r-row"><input id="rq" type="text" autocomplete="off" value="' + esc(EXAMPLES[0]) + '"><button type="submit" class="btn">Route it</button></div></form>' +
      '<div class="r-ex" role="group" aria-label="Example tasks">' + EXAMPLES.slice(1).map((e) => '<button type="button" class="chip" data-ex="' + esc(e) + '">' + esc(e) + '</button>').join('') + '</div>' +
      '<div id="rres" aria-live="polite">' + routerResult(s, EXAMPLES[0]) + '</div>' +
      '<p class="r-note">This page runs the skill\'s own router table and searches its ' + (s.docs.length - 1) + ' reference files by keyword. Claude matches by meaning, so it does better than this.</p></div></section>';
  }

  // "Adjectives in, numbers out": each line is quoted from a reference file.
  const NUMBERS = [
    ['Make the hit feel juicier', 'Medium hit: trauma 0.30-0.50, hit-stop 0.04-0.06 s, 6-12 particles and a flash. Shake = trauma squared, decaying in real time.', 'prototyping-and-game-feel', 'Game feel numbers'],
    ['The pixel art looks noisy', 'Measured at native size: stray pixels at most 2%, specks at most 7%, flat clusters at least 25%. Values are FLAT if the luminance range is under 90/255.', 'pixel-art-and-sprites', 'Measured QA gates for a pixel PNG'],
    ['The trailer is too quiet', '-14 LUFS integrated, true peak at most -1 dBTP, voice about 10 dB above music, bass checked in mono.', 'audio-and-voice', 'Mix and loudness numbers'],
    ['The subtitles go by too fast', 'Hold each line at least max(1.8 s, spoken length + 0.6 s); title cards at least 4 s.', 'audio-and-voice', 'Voice, narration and subtitles'],
    ['The shader is slow', 'Remove large local arrays first (2.01x in the measured case). Keep a speed-up only if output is bit-exact or PSNR is at least 65 dB.', 'shaders-and-vfx', 'Performance rules (keep only measured wins)'],
    ['The page looks AI-made', '4 px grid, one accent on a few percent of the screen, weights 400-500, no violet gradients, one easing curve, animate only transform and opacity.', 'web-design', 'What "slop" is'],
  ];
  function numbersSection(s) {
    const fl = s && s.docs.length > 1;
    return '<section class="nums" aria-labelledby="nm"><div class="section-head"><h2 id="nm">What changes with the skill</h2>' +
      '<p>A vague request becomes a brief with numbers you can test. Each line is quoted from a reference file.</p></div>' +
      '<div class="pairs-head" aria-hidden="true"><span>You tell Claude</span><span>With the skill, the brief says</span><span>Source</span></div><ul class="pairs">' +
      NUMBERS.map(([say, rule, file, head]) => {
        const d = fl && s.docs.find((x) => x.key === file);
        const hd = d && d.ok && d.headings.find((h) => plain(h.text).replace(/^\d+(\.\d+)*\.?\s+/, '').startsWith(head));
        const href = '#/skill/' + (s ? s.id : '') + '/' + file + (hd ? '?h=' + hd.id : '');
        return '<li><p class="say">' + esc(say) + '</p><p class="rule">' + esc(rule) + '</p><a class="r-src" href="' + href + '">' + esc(file) + '.md</a></li>';
      }).join('') + '</ul></section>';
  }

  function renderHome() {
    setNav('home');
    document.title = 'Claude Skills by Exizal';
    const feat = S.skills.find((s) => s.id === 'indie-dev-field-notes' && s.ok) || S.skills.find((s) => s.ok);
    const total = S.links.length;
    const fresh = S.links.filter((r) => r.isNew).length;
    const refs = feat ? feat.docs.length - 1 : 0;
    main.innerHTML =
      '<div class="wrap"><section class="hero" aria-labelledby="h1"><div class="hero-text">' +
      '<h1 id="h1" tabindex="-1">Tell Claude “do it, make no mistakes.” Get results back.</h1>' +
      '<p class="lede">Claude Code skills for indie game developers. ' +
      (feat ? refs + ' reference files of field notes and ' + total + ' rated links' : 'Field notes and rated links') + '; Claude opens only the file your task needs.</p>' +
      '<p class="origin">Written while building browser games, mods and code-made videos with AI agents, October to December 2026, including two portal rejections we learned from.</p>' +
      '<div class="hero-cta"><button type="button" class="btn" id="toinstall">Install</button><a class="btn ghost" href="https://github.com/' + esc(S.manifest.repo) + '" target="_blank" rel="noopener noreferrer">View on GitHub</a></div>' +
      '</div>' + (feat ? routerPanel(feat) : '') + '</section>' +
      numbersSection(feat) +
      '<section aria-labelledby="gal"><div class="section-head"><h2 id="gal">Skills in this collection</h2><p>' + S.skills.length + ' skills, plain Markdown, MIT licensed.</p></div>' +
      '<div class="grid">' + S.skills.map(card).join('') + '</div></section>' +
      '<section class="install" id="install" aria-labelledby="ih"><div class="install-head"><h2 id="ih">Install</h2>' +
      '<div class="seg" role="radiogroup" aria-label="Your system">' +
      '<button type="button" role="radio" data-os="unix" aria-checked="' + (S.os === 'unix') + '">macOS / Linux</button>' +
      '<button type="button" role="radio" data-os="win" aria-checked="' + (S.os === 'win') + '">Windows</button></div></div>' +
      '<div class="cmd"><pre><code id="cmd"></code></pre><button type="button" class="btn" id="copycmd">Copy</button></div>' +
      '<p>This installs the ' + S.skills.filter((x) => x.repo === S.manifest.repo).length + ' skills in this repository. web-game-portal lives in its own repository: use the copy button on its card. Then start a new Claude Code session; Claude reads each skill\'s short description and opens the rest only when a task matches.</p></section>' +
      '<section class="band" aria-labelledby="bx"><div><h2 id="bx">Link explorer</h2><p>' +
      (total ? total + ' tools, libraries and asset sources with licence, cost and a verdict' + (fresh ? ', ' + fresh + ' of them new and read in depth' : '') + '.' : 'Every link table in the skills, in one searchable list.') +
      '</p></div><a class="btn ghost" href="#/links">Search the links</a></section></div>';
    $('#toinstall').addEventListener('click', () => { const t = $('#install'); t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); $('#copycmd').focus({ preventScroll: true }); });
    if (feat && $('#rform')) {
      const out = $('#rres'), inp = $('#rq');
      const go = (q) => { out.innerHTML = routerResult(feat, q); out.firstElementChild && out.firstElementChild.classList.add('fresh'); };
      $('#rform').addEventListener('submit', (e) => { e.preventDefault(); go(inp.value); });
      main.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => { inp.value = b.dataset.ex; go(b.dataset.ex); }));
    }
    const cmd = $('#cmd');
    const showCmd = () => { cmd.textContent = installAll(S.os); };
    showCmd();
    main.querySelectorAll('[data-os]').forEach((b) => b.addEventListener('click', () => {
      S.os = b.dataset.os; store.set('os', S.os); showCmd();
      main.querySelectorAll('[data-os]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    }));
    $('#copycmd').addEventListener('click', (e) => copyFrom(e.currentTarget, installAll(S.os)));
    main.querySelectorAll('[data-install]').forEach((b) => b.addEventListener('click', () => copyFrom(b, installCmd(S.skills.find((s) => s.id === b.dataset.install), S.os))));
  }

  function card(s) {
    const refs = s.docs.length - 1;
    const ext = s.repo !== S.manifest.repo;
    return '<article class="card"><h3><a href="#/skill/' + s.id + '">' + esc(s.title) + '</a></h3>' +
      (s.ok ? '<p class="desc">' + esc(s.blurb || s.description) + '</p>' : '<p class="desc">This skill could not be loaded right now. <a href="' + esc(ghTree(s)) + '" target="_blank" rel="noopener noreferrer">View it on GitHub</a>.</p>') +
      '<div class="meta"><span>' + (refs ? 'SKILL.md + ' + refs + ' reference' + (refs > 1 ? 's' : '') : 'SKILL.md') + '</span>' + (ext ? '<span class="tag">in ' + esc(repoName(s)) + '</span>' : '') + '</div>' +
      '<button type="button" class="btn ghost" data-install="' + esc(s.id) + '">Copy install command</button></article>';
  }

  function renderSkill(id, key, h) {
    const s = S.skills.find((x) => x.id === id);
    setNav('home');
    if (!s) { main.innerHTML = '<div class="wrap" style="padding:60px var(--gutter)"><h1>Skill not found</h1><p><a href="#/">Back to all skills</a></p></div>'; return; }
    const d = s.docs.find((x) => x.key === (key || 'skill')) || s.docs[0];
    document.title = s.title + (d.key === 'skill' ? '' : ' / ' + d.label) + ' | Claude Skills';
    const nav = s.docs.map((x) => {
      if (!x.ok) return '<li class="off"><span title="Could not be loaded">' + esc(x.label) + ' (unavailable)</span></li>';
      const cur = x === d;
      const toc = cur ? '<ul class="toc">' + x.headings.filter((hd) => hd.level === 2 || hd.level === 3).map((hd) => '<li class="l' + hd.level + '"><a href="#/skill/' + s.id + '/' + x.key + '?h=' + hd.id + '">' + esc(hd.text) + '</a></li>').join('') + '</ul>' : '';
      return '<li><a href="#/skill/' + s.id + (x.key === 'skill' ? '' : '/' + x.key) + '"' + (cur ? ' aria-current="page"' : '') + '>' + esc(x.label) + '</a>' + toc + '</li>';
    }).join('');
    let body;
    if (d.ok) {
      const fm = d.key === 'skill' ? '<div class="fm"><p><b>' + esc(s.title) + '</b></p><p>' + esc(s.description) + '</p></div>' : '';
      body = '<p class="crumb">' + esc(s.path + '/' + d.file) + '</p>' + fm + d.html;
    } else {
      body = '<div class="fail"><h2>This file did not load</h2><p>The page could not fetch ' + esc(d.file) + ' from the repository. You can read it on GitHub instead.</p><a class="btn" href="' + esc(ghBlob(s, d.file)) + '" target="_blank" rel="noopener noreferrer">View on GitHub</a></div>';
    }
    main.innerHTML = '<div class="wrap"><div class="reader"><aside class="rnav"><a class="back" href="#/">All skills</a><h2>' + esc(s.title) + '</h2><nav aria-label="Files in this skill"><ul>' + nav + '</ul></nav>' +
      '<div class="rtools"><button type="button" class="btn ghost" data-install="' + esc(s.id) + '">Copy install command</button><a class="btn ghost" href="' + esc(ghBlob(s, d.file)) + '" target="_blank" rel="noopener noreferrer">View on GitHub</a></div></aside>' +
      '<article class="prose" id="doc" tabindex="-1">' + body + '</article></div></div>';
    main.querySelector('[data-install]').addEventListener('click', (e) => copyFrom(e.currentTarget, installCmd(s, S.os)));
    $('#doc').addEventListener('click', (e) => {
      const b = e.target.closest('[data-copy-code]');
      if (b) copyFrom(b, b.parentElement.querySelector('code').textContent);
    });
    return h;
  }

  /* explorer */
  function renderLinks(params) {
    setNav('links');
    document.title = 'Link explorer | Claude Skills';
    const st = {
      q: params.get('q') || '',
      sec: new Set((params.get('section') || '').split('|').filter(Boolean)),
      ver: new Set((params.get('verdict') || '').split('|').filter(Boolean)),
    };
    const count = (key, val) => S.links.filter((r) => (key === 'section' ? r.section : r.vkey.toLowerCase()) === val).length;
    const secs = [...new Set(S.links.map((r) => r.section))];
    const vmap = new Map();
    S.links.forEach((r) => { if (r.vkey && !vmap.has(r.vkey.toLowerCase())) vmap.set(r.vkey.toLowerCase(), r.vkey); });
    const vers = [...vmap.entries()];
    const chips = (list, key, label, active) => list.length < 1 ? '' : '<div class="fgroup" role="group" aria-label="' + label + '"><span class="fl">' + label + '</span>' +
      list.map(([val, text]) => '<button type="button" class="chip" data-g="' + key + '" data-v="' + esc(val) + '" aria-pressed="' + active.has(val) + '">' + esc(text) + '<span class="n">' + count(key, val) + '</span></button>').join('') + '</div>';
    main.innerHTML = '<div class="wrap xp"><h1 id="h1" tabindex="-1">Link explorer</h1><p class="lede">Every link table in the skills, in one list. Search it, or narrow it by section and verdict.</p>' +
      (S.links.length ? '<div class="search"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m21 21-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><label class="sr" for="q">Search links</label><input id="q" type="search" placeholder="Search names, notes, licenses" autocomplete="off" value="' + esc(st.q) + '"></div>' +
        '<div class="filters">' + chips(secs.map((x) => [x, x]), 'section', 'Section', st.sec) + chips(vers, 'verdict', 'Verdict', st.ver) + '</div>' +
        '<div class="rcount"><span id="count"></span><button type="button" id="clear" hidden>Clear filters</button></div><ul class="rows" id="rows"></ul>'
        : '<div class="empty"><p>No link tables found yet. A table with a URL column in any skill file shows up here.</p><a class="btn" href="https://github.com/' + esc(S.manifest.repo) + '/tree/' + esc(S.manifest.branch) + '/skills" target="_blank" rel="noopener noreferrer">View skills on GitHub</a></div>') + '</div>';
    if (!S.links.length) return;
    const rowsEl = $('#rows');
    const apply = () => {
      const terms = st.q.toLowerCase().split(/\s+/).filter(Boolean);
      const out = S.links.filter((r) => {
        if (st.sec.size && !st.sec.has(r.section)) return false;
        if (st.ver.size && !st.ver.has(r.vkey.toLowerCase())) return false;
        const hay = (r.name + ' ' + r.url + ' ' + r.verdict + ' ' + r.license + ' ' + r.when + ' ' + r.section + ' ' + r.extra.map((e) => e.join(' ')).join(' ')).toLowerCase();
        return terms.every((t) => hay.includes(t));
      });
      rowsEl.innerHTML = out.length ? out.map(rowHtml).join('') : '<li class="empty">Nothing matches. Try fewer words or clear the filters.</li>';
      const msg = out.length + ' of ' + S.links.length + ' links';
      $('#count').textContent = msg;
      live(msg);
      const filtered = st.q || st.sec.size || st.ver.size;
      $('#clear').hidden = !filtered;
      const p = new URLSearchParams();
      if (st.q) p.set('q', st.q);
      if (st.sec.size) p.set('section', [...st.sec].join('|'));
      if (st.ver.size) p.set('verdict', [...st.ver].join('|'));
      try { history.replaceState(null, '', '#/links' + (p.toString() ? '?' + p.toString() : '')); } catch (e) { /* ignore */ }
    };
    let timer;
    $('#q').addEventListener('input', (e) => { st.q = e.target.value; clearTimeout(timer); timer = setTimeout(apply, 120); });
    main.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
      const set = c.dataset.g === 'section' ? st.sec : st.ver;
      if (set.has(c.dataset.v)) set.delete(c.dataset.v); else set.add(c.dataset.v);
      c.setAttribute('aria-pressed', String(set.has(c.dataset.v)));
      apply();
    }));
    $('#clear').addEventListener('click', () => {
      st.q = ''; st.sec.clear(); st.ver.clear(); $('#q').value = '';
      main.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
      apply(); $('#q').focus();
    });
    apply();
  }

  function rowHtml(r) {
    return '<li class="row"><div><h3>' + esc(r.name) + (r.isNew ? ' <span class="new">new</span>' : '') + '</h3><a class="url" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.host) + '</a>' +
      '<p class="src"><a href="' + esc(r.hash) + '">' + esc(r.section) + '</a></p></div>' +
      '<div>' + (r.when ? '<p class="when">' + esc(r.when) + '</p>' : '') +
      (r.extra.length ? '<p class="extra">' + r.extra.map((e) => esc(e[0]) + ': ' + esc(e[1])).join(' · ') + '</p>' : '') + '</div>' +
      '<div class="side">' + (r.verdict ? '<span class="badge ' + r.tone + '"><span aria-hidden="true">' + GLYPH[r.tone] + '</span>' + esc(r.verdict) + '</span>' : '') +
      (r.license ? '<span class="lic">License: ' + esc(r.license) + '</span>' : '') + '</div></li>';
  }

  /* ---------- router ---------- */
  async function route() {
    const hash = location.hash.replace(/^#\/?/, '');
    const [pathPart, query] = hash.split('?');
    const seg = pathPart.split('/').filter(Boolean).map(decodeURIComponent);
    const params = new URLSearchParams(query || '');
    main.innerHTML = loadingHtml;
    try { await S.ready; } catch (e) {
      main.innerHTML = '<div class="wrap" style="padding:60px var(--gutter)"><h1>Could not load the skill list</h1><p>The page could not read skills.json. You can browse the skills on GitHub instead.</p><a class="btn" href="https://github.com/Exizal/claude-skills/tree/main/skills" target="_blank" rel="noopener noreferrer">View skills on GitHub</a></div>';
      return;
    }
    if (seg[0] === 'skill' && seg[1]) renderSkill(seg[1], seg[2], params.get('h'));
    else if (seg[0] === 'links') renderLinks(params);
    else renderHome();
    const h = params.get('h');
    const target = h && document.getElementById(h);
    if (target) {
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    } else {
      window.scrollTo(0, 0);
      const f = $('#h1') || $('#doc');
      if (f && seg.length) f.focus({ preventScroll: true });
    }
  }

  S.ready = (async () => {
    S.manifest = await (await fetch('skills.json', { cache: 'no-cache' })).json();
    S.skills = S.manifest.skills.map((s) => Object.assign({}, s, {
      repo: s.repo || S.manifest.repo, branch: s.branch || S.manifest.branch, path: s.path || 'skills/' + s.id,
    }));
    await Promise.all(S.skills.map(loadSkill));
    buildLinks();
  })();
  window.addEventListener('hashchange', route);
  route();
})();
