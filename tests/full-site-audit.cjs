const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const puppeteer = require('puppeteer');
const {execFileSync} = require('node:child_process');
const inventory = require('../docs/redesign/route-inventory.json');
const production = require('../docs/redesign/production-routes.json');
const dedicated = require('../docs/redesign/dedicated-integration.json');
const {allowedFrames} = require('../scripts/pelican-policy.cjs');
const readingSimulatorScroll = {
  'workshops/faf-vs-agent-forge/demo-agent-forge-pelican.html': [{selector:'#doc-box',reason:'Preserved simulator document/code artifact inspector; reading manifest dedicated-design exception.'}],
  'workshops/faf-vs-agent-forge/demo-faf-pelican.html': [{selector:'#doc-box',reason:'Preserved simulator document/code artifact inspector; reading manifest dedicated-design exception.'}],
  'workshops/faf-vs-agent-forge/demo-hve-pelican.html': [{selector:'#artifactContent',reason:'Preserved generated implementation-notes inspector; reading manifest dedicated-design exception.'}],
  'workshops/data-lab/demos/contoso-fabric/index.html': [{selector:'#telemetryDrawer',reason:'Interactive live telemetry & KQL trace drawer.'},{selector:'.code-block',reason:'Bounded SQL/KQL/JSON protocol payload inspector.'}],
  'workshops/data-lab/demos/contoso-fabric/index.en.html': [{selector:'#telemetryDrawer',reason:'Interactive live telemetry & KQL trace drawer.'},{selector:'.code-block',reason:'Bounded SQL/KQL/JSON protocol payload inspector.'}],
  'workshops/data-lab/demos/contoso-fabric/fabric-studio.html': [{selector:'#wsItemsTableCard',reason:'Workspace items explorer pane inside simulated Fabric Studio console.'}],
  'workshops/data-lab/demos/contoso-fabric/fabric-studio.en.html': [{selector:'#wsItemsTableCard',reason:'Workspace items explorer pane inside simulated Fabric Studio console.'}],
  'workshops/diamond-demos/contoso-fabric/index.html': [{selector:'#telemetryDrawer',reason:'Interactive live telemetry & KQL trace drawer.'},{selector:'.code-block',reason:'Bounded SQL/KQL/JSON protocol payload inspector.'}],
  'workshops/diamond-demos/contoso-fabric/index.en.html': [{selector:'#telemetryDrawer',reason:'Interactive live telemetry & KQL trace drawer.'},{selector:'.code-block',reason:'Bounded SQL/KQL/JSON protocol payload inspector.'}],
  'workshops/diamond-demos/contoso-fabric/fabric-studio.html': [{selector:'#wsItemsTableCard',reason:'Workspace items explorer pane inside simulated Fabric Studio console.'}],
  'workshops/diamond-demos/contoso-fabric/fabric-studio.en.html': [{selector:'#wsItemsTableCard',reason:'Workspace items explorer pane inside simulated Fabric Studio console.'}],
  'workshops/diamond-demos/contoso-kitchen/index.html': [{selector:'#telemetryDrawer',reason:'Interactive live telemetry & KQL trace drawer.'},{selector:'.code-block',reason:'Bounded SQL/KQL/JSON protocol payload inspector.'}],
  'workshops/diamond-demos/contoso-kitchen/index.en.html': [{selector:'#telemetryDrawer',reason:'Interactive live telemetry & KQL trace drawer.'},{selector:'.code-block',reason:'Bounded SQL/KQL/JSON protocol payload inspector.'}],
  'workshops/diamond-demos/contoso-kitchen/supply-chain-triad.html': [{selector:'#telemetryDrawer',reason:'Interactive live telemetry & KQL trace drawer.'},{selector:'.code-block',reason:'Bounded SQL/KQL/JSON protocol payload inspector.'}],
  'workshops/diamond-demos/contoso-kitchen/supply-chain-triad.en.html': [{selector:'#telemetryDrawer',reason:'Interactive live telemetry & KQL trace drawer.'},{selector:'.code-block',reason:'Bounded SQL/KQL/JSON protocol payload inspector.'}],
  'workshops/diamond-demos/contoso-kitchen/fabric-studio.html': [{selector:'#wsItemsTableCard',reason:'Workspace items explorer pane inside simulated Fabric Studio console.'}],
  'workshops/diamond-demos/contoso-kitchen/fabric-studio.en.html': [{selector:'#wsItemsTableCard',reason:'Workspace items explorer pane inside simulated Fabric Studio console.'}]
};
const runtimeFragments = Object.fromEntries(['animation', 'generative-visual-lab'].flatMap(directory => ['index.html', 'index.en.html'].map(name => [`${directory}/demos/knowledge-explainer-studio/${name}`, {'tpl-mcp':'xiaozhe-mcp-node-graph','tpl-rag':'xiaozhe-rag-pipeline-flow','tpl-finops':'chimp-deepseek-unit-economics'}])));
const root = path.join(__dirname, '..');
const base = process.env.SITE_TEST_URL || 'http://127.0.0.1:8797';
const output = process.env.SITE_ARTIFACT_DIR || path.join(root, 'site-test-artifacts');
const currentHtml = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z', '--', '*.html'], {cwd:root,encoding:'utf8'}).split('\0').filter(f=>f&&!f.startsWith('design-preview/')&&!f.startsWith('site-test-artifacts/')&&!f.startsWith('scripts/clean-baselines/')&&!f.endsWith('-raw.html'));
const files = [...new Set([...inventory.content.map(p => p.path).filter(p => fs.existsSync(path.join(root, p))), ...production.portalPages, ...currentHtml])];
const auditFiles = (() => {
  if (process.env.AUDIT_ONLY_CHANGED !== '1') return files;
  const baseRef = process.env.AUDIT_BASE_REF || 'HEAD';
  const diffOut = [
    execFileSync('git', ['diff', '--name-only', baseRef, '--', '*.html'], {cwd:root,encoding:'utf8'}),
    execFileSync('git', ['diff', '--cached', '--name-only', '--', '*.html'], {cwd:root,encoding:'utf8'})
  ].join('\n');
  const changed = new Set(diffOut.split(/\r?\n/).map(s => s.trim()).filter(Boolean));
  return files.filter(f => changed.has(f));
})();
const report = { result: 'RUNNING', scope: 'Every baseline HTML plus all current production HTML, including new translations; static references and optional real-browser layout audit', pages: [], missingFiles: [], missingFragments: [], layouts: [], runtimeFailures: [], runtimeFragments: [], externalRedirects: [], errors: [] };
async function main() {
  fs.mkdirSync(output, {recursive:true});
  const browser = await puppeteer.launch({ headless:'shell', pipe:true, protocolTimeout:120000, args:['--no-sandbox','--enable-unsafe-swiftshader'] });
  try {
    const parser = await browser.newPage();
    const parsed = new Map();
    for(const file of files) {
      assert.ok(fs.existsSync(path.join(root,file)), 'Removed original: ' + file);
      const html = fs.readFileSync(path.join(root,file),'utf8');
      const record = await parser.evaluate(source => {
        const doc = new DOMParser().parseFromString(source,'text/html');
        const ids = [...doc.querySelectorAll('[id]')].map(e=>e.id);
        return { title:doc.title, lang:doc.documentElement.lang, ids, duplicateIds:ids.filter((id,i)=>ids.indexOf(id)!==i), frames:[...doc.querySelectorAll('iframe')].map(e=>({src:e.getAttribute('src'),title:e.title})), references:[...doc.querySelectorAll('[href],[src]')].flatMap(e=>['href','src'].filter(a=>e.hasAttribute(a)).map(a=>({tag:e.tagName,attribute:a,value:e.getAttribute(a)}))) };
      },html);
      parsed.set(file,record);
    }
    for (const [file,record] of parsed) {
      for(const ref of record.references) {
        if(!ref.value || /^(?:https?:|\/\/|data:|blob:|javascript:|mailto:|tel:)/i.test(ref.value)) continue;
        const url = new URL(ref.value, `http://local.invalid/${file}`);
        let relative = decodeURIComponent(url.pathname).slice(1);
        if(relative.endsWith('/') || !relative) relative += 'index.html';
        const target = path.join(root,relative);
        if(!fs.existsSync(target)) { report.missingFiles.push({file,...ref,target:relative}); continue; }
        if(url.hash && parsed.has(relative) && relative !== 'frontier-ai-studio.html') {
          const fragment = decodeURIComponent(url.hash.slice(1));
          if(!parsed.get(relative).ids.includes(fragment) && !runtimeFragments[relative]?.[fragment]) report.missingFragments.push({file,...ref,target:relative,fragment});
        }
      }
      report.pages.push({file,title:record.title,lang:record.lang,duplicateIds:record.duplicateIds,frames:record.frames,references:record.references.length});
    }
    await parser.close();
    if(process.env.FULL_BROWSER_AUDIT === '1') {
      const launchAuditBrowser = () => puppeteer.launch({ headless:'shell', pipe:true, protocolTimeout:120000, args:['--no-sandbox','--enable-unsafe-swiftshader'] });
      const queue = [...auditFiles];
      await Promise.all(Array.from({length: Math.min(4, Math.max(1, queue.length))}, async () => {
        if (!queue.length) return;
        let workerBrowser = null;
        let workerPage = null;
        let seen = 0;
        const errors = [];
        const resetWorker = async () => {
          if(workerBrowser) await workerBrowser.close().catch(()=>{});
          workerBrowser = await launchAuditBrowser();
          workerPage = await workerBrowser.newPage();
          workerPage.on('pageerror',err=>errors.push(err.message));
          seen = 0;
        };
        await resetWorker();
        try {
          while (queue.length) {
            const file = queue.shift();
            if(/^workshops\/azure-vm-modernization\/index(?:\.zh)?\.html$/.test(file)) {
              const response = await fetch(`${base}/${file}`, {signal:AbortSignal.timeout(30000)});
              assert.equal(response.status,200,file);
              const page = await workerBrowser.newPage();
              await page.setJavaScriptEnabled(false);
              await page.goto(`${base}/${file}`,{waitUntil:'domcontentloaded'});
              const fallback = await page.$$eval('a[href]', links=>links.map(a=>a.href).filter(h=>/^https?:/.test(h)&&new URL(h).origin!==location.origin));
              assert.ok(fallback.length, 'External redirect must retain a native fallback');
              report.externalRedirects.push({file,localStatus:response.status,fallback,limitation:'Existing external destination; remote availability is not local-render acceptance.'});
              await page.close().catch(()=>{});
              continue;
            }
            if(seen >= 250) await resetWorker();
            const sourceFile=file.replace(/\.(?:en|zh)\.html$/,'.html');
            const allowedScroll = dedicated.records.find(r=>r.path===sourceFile)?.verticalScrollRegions || readingSimulatorScroll[sourceFile] || [];
            const isSpecial = /astra-planet|wanan-midnight|scrap-swarm|rocket-launch|feitian|data-lab\/live-demo/.test(file);
            const openSpecialPage = async () => {
              const p = await workerBrowser.newPage();
              if(/astra-planet|wanan-midnight|scrap-swarm|rocket-launch|feitian/.test(file)) {
                await p.evaluateOnNewDocument(()=>{let n=0;const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>n++<3?raf(cb):window.setTimeout(()=>cb(performance.now()),500);});
              }
              p.on('pageerror',err=>errors.push(err.message));
              return p;
            };
            let activePage = isSpecial ? await openSpecialPage() : workerPage;
            for(const width of [390,768,1440]) {
              for(let attempt=0; attempt<2; attempt++) {
                errors.length = 0;
                await activePage.setViewport({width,height:900});
                try {
                  const response=await activePage.goto(`${base}/${file}`,{waitUntil:file.includes('data-lab/live-demo')?'networkidle0':'domcontentloaded',timeout:90000});
                  if(isSpecial) await new Promise(resolve=>setTimeout(resolve,180));
                  else await activePage.evaluate(()=>new Promise(r=>{const t=setTimeout(r,40);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(t);r();}));}));
                  await activePage.evaluate(()=>scrollTo(0,600));
                  const state=await activePage.evaluate(allowed=>({
                    documentWidth:document.documentElement.scrollWidth,
                    bodyOverflow:getComputedStyle(document.body).overflowY,
                    frames:document.querySelectorAll('iframe').length,
                    localHtmlFrames:[...document.querySelectorAll('iframe[src]')].filter(e=>{const u=new URL(e.src,location.href);return u.origin===location.origin&&(/\.html?$/.test(u.pathname)||u.pathname.endsWith('/'));}).map(e=>e.getAttribute('src')),
                    scrollContainers:[...document.querySelectorAll('body *')].filter(e=>e.checkVisibility({checkVisibilityCSS:true})&&e.scrollHeight>e.clientHeight+3&&/auto|scroll/.test(getComputedStyle(e).overflowY)).map(e=>({tag:e.tagName,id:e.id,className:String(e.className),height:e.clientHeight,scrollHeight:e.scrollHeight,reviewed:allowed.find(region=>e.matches(region.selector))||null})),
                    shell:!!document.querySelector('.site-header,[data-professional-header]'),
                    headerTop:document.querySelector('.site-header,[data-professional-header]')?.getBoundingClientRect().top,
                    search:!!document.querySelector('.site-header input[type=search],[data-professional-header] input[type=search]')
                  }),allowedScroll);
                  report.layouts.push({file,width,status:response?.status(),...state,errors:[...new Set(errors)]});
                  break;
                }catch(error){
                  if(attempt===0){
                    if(isSpecial) await activePage.close().catch(()=>{});
                    await resetWorker();
                    activePage = isSpecial ? await openSpecialPage() : workerPage;
                    continue;
                  }
                  report.layouts.push({file,width,error:error.message});
                }
              }
            }
            if(isSpecial) await activePage.close().catch(()=>{});
            else seen++;
            console.log(`Audited ${file}`);
          }
        } finally {
          if(workerBrowser) await workerBrowser.close().catch(()=>{});
        }
      }));
      for(const [file,aliases] of Object.entries(runtimeFragments)) {
        if(process.env.AUDIT_ONLY_CHANGED === '1' && !auditFiles.includes(file)) continue;
        for(const [fragment,expected] of Object.entries(aliases)) {
          const page=await browser.newPage();
          await page.goto(`${base}/${file}#${fragment}`,{waitUntil:'domcontentloaded',timeout:30000});
          await page.waitForFunction(()=>Boolean(window.explainerStudio));
          const actual=await page.evaluate(()=>({template:window.explainerStudio.snapshot().templateId,activeTab:document.querySelector('.tpl-tab.active')?.dataset.template}));
          report.runtimeFragments.push({file,fragment,expected,...actual});
          assert.equal(actual.template,expected,file+'#'+fragment);
          assert.equal(actual.activeTab,expected,file+'#'+fragment);
          await page.close();
        }
      }
    }
    for(const layout of report.layouts) {
      const failures=[];
      if(layout.error) failures.push(layout.error);
      else {
        if(!layout.shell || !layout.search) failures.push('Missing shared header or global search');
        if(Math.abs(layout.headerTop)>1) failures.push(`Header not sticky: ${layout.headerTop}`);
        if(layout.status!==200) failures.push(`HTTP status ${layout.status}`);
        if(layout.documentWidth>layout.width+2) failures.push(`Document overflow: ${layout.documentWidth} > ${layout.width}`);
        if(layout.errors.length) failures.push(...layout.errors);
        if(layout.localHtmlFrames.length && !allowedFrames(layout.file,layout.localHtmlFrames)) failures.push(`Nested local HTML outside the three-engine Pelican allowlist: ${layout.localHtmlFrames.join(', ')}`);
        const pageScrollers=layout.scrollContainers.filter(e=>!['PRE','CODE','TEXTAREA'].includes(e.tag)&&!e.reviewed);
        if(pageScrollers.length) failures.push(`Unreviewed scrolling containers: ${pageScrollers.map(e=>`${e.tag}#${e.id}.${e.className}`).join(', ')}`);
      }
      if(failures.length) report.runtimeFailures.push({file:layout.file,width:layout.width,failures});
    }
    assert.deepEqual(report.runtimeFailures,[],'Runtime failures; inspect full-site-audit.json');
    assert.deepEqual(report.missingFiles,[],'Broken local files; inspect full-site-audit.json');
    assert.deepEqual(report.missingFragments,[],'Broken local fragments; inspect full-site-audit.json');
    report.result='PASS';
    console.log(`PASS: ${files.length} HTML pages; ${report.pages.reduce((n,p)=>n+p.references,0)} references; ${report.layouts.length} runtime layouts.`);
  }catch(error){report.result='FAIL';report.errors.push(error.stack);throw error;}
  finally{fs.writeFileSync(path.join(output,'full-site-audit.json'),JSON.stringify(report,null,2));await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
