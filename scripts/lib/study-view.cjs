const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..','..');
const esc=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const table=(headers,rows)=>`<div class="table-scroll"><table><thead><tr>${headers.map(value=>`<th>${esc(value)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(value=>`<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function renderDeck(pages,en,title,options={}) {
  const css=fs.readFileSync(path.join(root,'workshops','github-trending-radar','nightly','2026-12-20','cards.html'),'utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
  const footer=options.footer||'REPORTED CAPABILITIES · SYNTHETIC REFERENCE / BUDGET';
  return `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>${esc(title)}</title><style>${css}</style></head><body><main>${pages.map((item,index)=>`<article class="card" id="card-${index+1}"><div class="accent"></div><div class="eye">${index+1} / 7 · ${item.eye}</div><h1>${item.title}</h1><div class="body">${item.body}</div><footer><span>${esc(footer)}</span><span>${index+1} / 7</span></footer></article>`).join('')}</main></body></html>\n`;
}
module.exports={esc,table,renderDeck};
