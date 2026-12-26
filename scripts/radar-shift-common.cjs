const crypto = require('node:crypto');
const hash = text => crypto.createHash('sha256').update(text).digest('hex');
const bjt = () => new Date(Date.now() + 8 * 3600000).toISOString().replace('Z', '+08:00');
const decode = text => text.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&')
  .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const integer = text => {
  if (!/^\d[\d,]*$/.test(text)) throw new Error(`Expected an exact star count, received: ${text}`);
  const value = Number(text.replace(/,/g, ''));
  if (!Number.isSafeInteger(value)) throw new Error(`Unsafe star count: ${text}`);
  return value;
};
function parseTrending(html) {
  return [...html.matchAll(/<article\b[^>]*class="[^"]*\bBox-row\b[^"]*"[^>]*>([\s\S]*?)<\/article>/g)]
    .map((match, index) => {
      const article = match[1], heading = article.match(/<h2\b[\s\S]*?<\/h2>/)?.[0];
      const repo = heading?.match(/href="\/([^"/]+\/[^"/]+)"/)?.[1];
      if (!repo) throw new Error(`Trending row ${index + 1}: repository missing`);
      const star = article.match(new RegExp(`href="/${repo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/stargazers"[^>]*>([\\s\\S]*?)</a>`));
      const today = decode(article).match(/([\d,]+)\s+stars today/);
      return {source_position: index + 1, full_name: repo,
        description: decode(article.match(/<p\b[\s\S]*?<\/p>/)?.[0] || ''),
        stars_displayed: star ? integer(decode(star[1])) : null,
        stars_today_displayed: today ? integer(today[1]) : null};
    });
}
const theme = `
:root{color-scheme:light;--cp-bg:#f7f4ef;--cp-bg-elevated:#fcfbf8;--cp-surface:#ffffff;--cp-surface-soft:#f5f5f5;--cp-border:#dedede;--cp-border-strong:#919191;--cp-text:#242424;--cp-text-muted:#5c5c5c;--cp-text-soft:#6f6f6f;--cp-accent:#b11f4b;--cp-accent-hover:#9a1a41;--cp-accent-soft:rgba(177,31,75,.08);--cp-accent-fg:#ffffff;--cp-success:#16a34a;--cp-danger:#dc2626;--cp-warning:#f59e0b;--cp-link:#0078d4;--cp-shadow:0 18px 48px rgba(0,0,0,.12);--cp-overlay:rgba(255,255,255,.8);--cp-panel:rgba(255,255,255,.86);--cp-panel-strong:rgba(255,255,255,.96);--cp-sheen:rgba(255,255,255,.55);--cp-highlight:rgba(177,31,75,.12)}
html[data-theme="dark"]{color-scheme:dark;--cp-bg:#3d3b3a;--cp-bg-elevated:#343231;--cp-surface:#292929;--cp-surface-soft:#2e2e2e;--cp-border:#474747;--cp-border-strong:#5f5f5f;--cp-text:#dedede;--cp-text-muted:#919191;--cp-text-soft:#b0b0b0;--cp-accent:#fd8ea1;--cp-accent-hover:#fb7b91;--cp-accent-soft:rgba(253,142,161,.14);--cp-accent-fg:#1a1a1a;--cp-success:#4ade80;--cp-danger:#f87171;--cp-warning:#fbbf24;--cp-link:#4da6ff;--cp-shadow:0 18px 48px rgba(0,0,0,.32);--cp-overlay:rgba(41,41,41,.88);--cp-panel:rgba(41,41,41,.72);--cp-panel-strong:rgba(41,41,41,.96);--cp-sheen:rgba(255,255,255,.04);--cp-highlight:rgba(253,142,161,.12)}
*{box-sizing:border-box}body{margin:0;background:var(--cp-bg);color:var(--cp-text);font-family:"Segoe UI",Aptos,Calibri,-apple-system,BlinkMacSystemFont,sans-serif;line-height:1.6}main{max-width:1280px;margin:auto;padding:28px;overflow-wrap:anywhere}a{color:var(--cp-link)}nav{display:flex;flex-wrap:wrap;gap:16px}h1{font-size:clamp(28px,4vw,46px);line-height:1.15}h2{margin-top:36px}section,.notice{background:var(--cp-surface);border:1px solid var(--cp-border);border-radius:16px;padding:24px;margin:20px 0}.notice{border-left:5px solid var(--cp-accent)}.tag{color:var(--cp-accent);font-weight:700}code,pre{font-family:Consolas,"Courier New",monospace}.table-scroll{overflow-x:auto;max-width:100%}table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:12px 10px;text-align:left;border-bottom:1px solid var(--cp-border);vertical-align:top}th{color:var(--cp-text-soft)}input,button{font:inherit;padding:10px 14px;border:1px solid var(--cp-border-strong);border-radius:10px;background:var(--cp-surface);color:var(--cp-text)}input{width:min(100%,520px)}svg{width:100%;height:auto}summary{cursor:pointer;font-weight:700}a:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid var(--cp-accent);outline-offset:3px}@media(max-width:700px){main{padding:16px}section,.notice{padding:16px}td,th{min-width:130px}}
`;
module.exports = {hash, bjt, theme, parseTrending};
