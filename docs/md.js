/* Small, safe Markdown renderer. All text is HTML-escaped before any markup is added. */
(function (g) {
  'use strict';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const plain = (s) => String(s).replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\\(.)/g, '$1').replace(/[`*_~]/g, '').replace(/\s+/g, ' ').trim();
  const slugify = (s) => plain(s).toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-') || 'section';

  function emph(t) {
    return t
      .replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, '<strong>$1</strong>')
      .replace(/__(?=\S)([\s\S]*?\S)__/g, '<strong>$1</strong>')
      .replace(/~~(?=\S)([\s\S]*?\S)~~/g, '<del>$1</del>')
      .replace(/(^|[^\w*])\*(?=[^\s*])([^*]*?[^\s*])\*(?!\w)/g, '$1<em>$2</em>')
      .replace(/(^|[^\w])_(?=[^\s_])([^_]*?[^\s_])_(?!\w)/g, '$1<em>$2</em>');
  }

  function inline(src, ctx) {
    const stash = [];
    const put = (h) => '\u0000' + (stash.push(h) - 1) + '\u0000';
    let s = String(src).replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (m, t, c) => put('<code>' + esc(c.trim()) + '</code>'));
    s = s.replace(/\\([\\`*_{}\[\]()#+\-.!|<>~])/g, (m, c) => put(esc(c)));
    s = s.replace(/(!?)\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/g, (m, bang, t, u) => {
      const l = ctx.link(u);
      if (!l) return put(esc(plain(t)));
      const label = bang ? (t || 'image') : t;
      return put('<a href="' + esc(l.href) + '"' + (l.ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + emph(esc(label)) + '</a>');
    });
    s = esc(s);
    const auto = (u) => '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + '</a>';
    s = s.replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, (m, u) => put(auto(u)));
    s = s.replace(/https?:\/\/[^\s\u0000]+/g, (m) => {
      let u = m, tail = '';
      const cut = u.search(/&(lt|gt|quot|#39);/);
      if (cut >= 0) { tail = u.slice(cut); u = u.slice(0, cut); }
      const t = u.match(/[.,;:!?)]+$/);
      if (t) { tail = t[0] + tail; u = u.slice(0, -t[0].length); }
      return put(auto(u)) + tail;
    });
    s = emph(s);
    while (/\u0000\d+\u0000/.test(s)) s = s.replace(/\u0000(\d+)\u0000/g, (m, i) => stash[i]);
    return s;
  }

  function splitRow(line) {
    line = line.trim();
    if (line.startsWith('|')) line = line.slice(1);
    if (line.endsWith('|') && !line.endsWith('\\|')) line = line.slice(0, -1);
    const cells = [];
    let cur = '', inCode = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '\\' && line[i + 1] === '|') { cur += '|'; i++; continue; }
      if (c === '`') inCode = !inCode;
      if (c === '|' && !inCode) { cells.push(cur.trim()); cur = ''; continue; }
      cur += c;
    }
    cells.push(cur.trim());
    return cells;
  }

  const fenceRe = /^\s{0,3}(`{3,}|~{3,})\s*([\w+#.-]*)/;
  const headRe = /^\s{0,3}(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/;
  const hrRe = /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/;
  const listRe = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;
  const sepRe = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;
  const blank = (l) => /^\s*$/.test(l);

  function blocks(lines, ctx, tight) {
    const out = [];
    let i = 0;
    const tableAt = (k) => k + 1 < lines.length && lines[k].includes('|') && lines[k + 1].includes('|') && sepRe.test(lines[k + 1]);
    const starts = (k) => fenceRe.test(lines[k]) || headRe.test(lines[k]) || hrRe.test(lines[k]) || /^\s{0,3}>/.test(lines[k]) || listRe.test(lines[k]) || tableAt(k);

    while (i < lines.length) {
      const l = lines[i];
      if (blank(l)) { i++; continue; }
      let m;
      if ((m = fenceRe.exec(l))) {
        const fence = m[1], lang = m[2];
        const buf = [];
        i++;
        while (i < lines.length && !(lines[i].trim().startsWith(fence) && /^\s*[`~]+\s*$/.test(lines[i]))) buf.push(lines[i++]);
        i++;
        out.push('<div class="code">' + (lang ? '<span class="lang">' + esc(lang) + '</span>' : '') + '<button type="button" class="copy" data-copy-code>Copy</button><pre><code>' + esc(buf.join('\n')) + '</code></pre></div>');
        continue;
      }
      if ((m = headRe.exec(l))) {
        const level = m[1].length, text = m[2];
        let id = slugify(text), n = 1;
        const base = id;
        while (ctx.used[id]) id = base + '-' + (++n);
        ctx.used[id] = true;
        const ptxt = plain(text);
        ctx.headings.push({ level, text: ptxt, id });
        if (level <= 3) ctx.h2 = ptxt;
        ctx.h = ptxt;
        out.push('<h' + level + ' id="' + id + '">' + inline(text, ctx) + '<a class="anchor" href="' + esc(ctx.anchor(id)) + '" aria-label="Link to this section">#</a></h' + level + '>');
        i++;
        continue;
      }
      if (hrRe.test(l)) { out.push('<hr>'); i++; continue; }
      if (tableAt(i)) {
        const headers = splitRow(l);
        const rows = [];
        i += 2;
        while (i < lines.length && !blank(lines[i]) && lines[i].includes('|')) rows.push(splitRow(lines[i++]));
        ctx.tables.push({ section: ctx.h2 || '', heading: ctx.h || '', headers, rows });
        out.push('<div class="tbl"><table><thead><tr>' + headers.map((c) => '<th>' + inline(c, ctx) + '</th>').join('') + '</tr></thead><tbody>' +
          rows.map((r) => '<tr>' + headers.map((_, c) => '<td>' + inline(r[c] || '', ctx) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
        continue;
      }
      if (/^\s{0,3}>/.test(l)) {
        const buf = [];
        while (i < lines.length && (/^\s{0,3}>/.test(lines[i]) || (!blank(lines[i]) && buf.length && !starts(i)))) buf.push(lines[i++].replace(/^\s{0,3}>\s?/, ''));
        out.push('<blockquote>' + blocks(buf, ctx, false) + '</blockquote>');
        continue;
      }
      if ((m = listRe.exec(l))) {
        const base = m[1].length, ordered = /\d/.test(m[2]);
        const items = [];
        let cur = null, loose = false;
        while (i < lines.length) {
          const ln = lines[i];
          if (blank(ln)) {
            let k = i + 1;
            while (k < lines.length && blank(lines[k])) k++;
            if (k >= lines.length) break;
            const nm = listRe.exec(lines[k]);
            const ind = lines[k].match(/^\s*/)[0].length;
            if (ind > base || (nm && ind === base && /\d/.test(nm[2]) === ordered)) { loose = true; cur.lines.push(''); i++; continue; }
            break;
          }
          const nm = listRe.exec(ln);
          const ind = ln.match(/^\s*/)[0].length;
          if (nm && ind < base) break;
          if (nm && ind === base) {
            if (/\d/.test(nm[2]) !== ordered) break;
            cur = { lines: [nm[3]], indent: ind + nm[2].length + 1, num: parseInt(nm[2], 10) };
            items.push(cur);
          } else if (ind > base) {
            cur.lines.push(ln.slice(Math.min(cur.indent, ind)));
          } else if (!starts(i)) {
            cur.lines.push(ln.trim());
          } else break;
          i++;
        }
        const tag = ordered ? 'ol' : 'ul';
        const start = ordered && items[0].num !== 1 ? ' start="' + items[0].num + '"' : '';
        out.push('<' + tag + start + '>' + items.map((it) => {
          let task = '';
          const tm = /^\[( |x|X)\]\s+/.exec(it.lines[0]);
          if (tm) { it.lines[0] = it.lines[0].slice(tm[0].length); task = '<span class="task" aria-hidden="true">' + (tm[1] === ' ' ? '☐' : '☑') + '</span> '; }
          return '<li>' + task + blocks(it.lines, ctx, !loose) + '</li>';
        }).join('') + '</' + tag + '>');
        continue;
      }
      const buf = [l.trim()];
      i++;
      while (i < lines.length && !blank(lines[i]) && !starts(i)) buf.push(lines[i++].trim());
      const html = inline(buf.join(' '), ctx);
      out.push(tight ? html : '<p>' + html + '</p>');
    }
    return out.join('\n');
  }

  function render(md, opts) {
    const ctx = {
      used: {}, headings: [], tables: [], h2: '', h: '',
      anchor: (opts && opts.anchor) || ((id) => '#' + id),
      link: (opts && opts.link) || ((u) => (/^(https?:|mailto:|#)/i.test(u) ? { href: u, ext: /^https?:/i.test(u) } : null)),
    };
    const html = blocks(String(md).replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n'), ctx, false);
    return { html, headings: ctx.headings, tables: ctx.tables };
  }

  function parseFront(text) {
    text = String(text).replace(/^﻿/, '').replace(/\r\n?/g, '\n');
    const meta = {};
    const m = /^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/.exec(text);
    if (!m) return { meta, body: text };
    let key = null;
    m[1].split('\n').forEach((ln) => {
      const kv = /^([\w-]+):\s*(.*)$/.exec(ln);
      if (kv) {
        key = kv[1];
        let v = kv[2].trim();
        if (/^[>|][+-]?$/.test(v)) v = '';
        meta[key] = v.replace(/^(["'])([\s\S]*)\1$/, '$2');
      } else if (key && ln.trim()) {
        meta[key] = (meta[key] ? meta[key] + ' ' : '') + ln.trim();
      }
    });
    return { meta, body: text.slice(m[0].length) };
  }

  g.MD = { render, parseFront, plain, esc, slugify };
})(window);
