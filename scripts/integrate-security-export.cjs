const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {inside, destination, inspectHtml, validateLinks, sha256} = require('./integrate-homepage-packet.cjs');

const root = path.resolve(__dirname, '..');

function publicExportProfile(manifest, shift) {
  const visual = manifest.producer === 'visual';
  assert.ok(visual || manifest.producer === undefined || manifest.producer === 'security', 'Unknown private-source export producer');
  if (visual) {
    assert.equal(manifest.authorized_for_publication, true, 'Explicit public-export authorization is required');
    assert.equal(manifest.public_export_declaration?.status, 'sanitized_static_export', 'Explicit sanitized export declaration is required');
    assert.equal(manifest.public_export_declaration.source_identifiers_in_public_ledger, false, 'Private source identifiers must be excluded');
  }
  assert.match(manifest.source_repository_visibility || manifest.source_visibility, /private/i, 'This route is only for declared private-source public exports');
  const webRoot = visual ? `animation/night-${shift}` : `workshops/security-public-night-${shift}`;
  assert.equal(manifest.requested_web_root, webRoot);
  return {visual, domain: visual ? 'visual' : 'security', webRoot, payloadDirectory: visual ? 'public' : 'payload'};
}

function integrateSecurityExport(manifestPath, expectedShift, denyListPath, checkOnly = false) {
  assert.match(expectedShift, /^\d{4}-\d{2}-\d{2}$/);
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.shift_date, expectedShift, 'Only the explicitly selected shift is permitted');
  const profile = publicExportProfile(manifest, expectedShift);
  const denyList = JSON.parse(fs.readFileSync(denyListPath, 'utf8'));
  assert.ok(Array.isArray(denyList) && denyList.length && denyList.every(value => typeof value === 'string' && value.length >= 8), 'A session-only private-origin denylist is required');
  const privateFragments = [...denyList, manifest.source_head, manifest.source_tree, manifest.source_repository].filter(Boolean);
  const {webRoot} = profile;
  const envelope = path.dirname(path.resolve(manifestPath));
  assert.equal(path.resolve(manifest.package_directory), path.join(envelope, profile.payloadDirectory), 'Expected the declared public payload directory');
  const registryFile = path.join(root, 'docs', 'nightly', expectedShift, 'integrated-packages.json');
  const registry = fs.existsSync(registryFile) ? JSON.parse(fs.readFileSync(registryFile, 'utf8')) :
    {schema_version: 'nightly-integrated-packages/1', shift_date: expectedShift, packages: []};
  assert.equal(registry.shift_date, expectedShift);
  const previous = registry.packages.find(item => item.web_root === webRoot);
  const records = manifest.files.map(item => {
    const target = item.target.startsWith(webRoot + '/') ? item.target : webRoot + '/' + item.target;
    inside(path.join(root, webRoot), target.slice(webRoot.length + 1));
    assert.match(target, profile.visual ? /\.(?:html|svg|json|md|css|js|mjs|txt)$/i : /\.(?:html|svg|json|md|css|js|mjs)$/i, 'Only explicit static export assets are permitted');
    const input = destination(profile.visual ? manifest.package_directory : envelope, item.packet_path);
    assert.ok(input.startsWith(path.resolve(manifest.package_directory) + path.sep), 'Asset must remain inside public payload');
    const stat = fs.lstatSync(input);
    assert.ok(stat.isFile() && !stat.isSymbolicLink(), 'Expected a regular public-export file');
    const content = fs.readFileSync(input);
    assert.equal(content.length, item.bytes, `${target}: byte count`);
    assert.equal(sha256(content), item.sha256, `${target}: output hash`);
    const text = content.toString('utf8');
    assert.doesNotMatch(text, /[A-Za-z]:[\\/]Users[\\/]|\.copilot[\\/]|gh[pousr]_[A-Za-z\d]{25,}/i, `${target}: private path or credential`);
    assert.doesNotMatch(text, /https?:\/\/[^"'<> \t\r\n]*(?:sharepoint\.com|\.corp\.)/i, `${target}: private origin must not be public`);
    assert.ok(privateFragments.every(fragment => !text.includes(fragment)), `${target}: private origin fragment must not be public`);
    if (target.endsWith('.svg')) assert.doesNotMatch(text, /<script\b|(?:href|src)=["']https?:/i, `${target}: active or external SVG content`);
    const file = destination(root, target);
    if (fs.existsSync(file)) {
      const old = previous?.files.find(record => record.target === target);
      assert.ok(old, `${target}: refusing to overwrite an unowned file`);
      assert.equal(sha256(fs.readFileSync(file)), old.sha256, `${target}: unexpected local modification`);
    }
    return {target, destination: file, content, sha256: item.sha256, bytes: item.bytes,
      inspection: target.endsWith('.html') ? inspectHtml(text, target, true) : null};
  });
  assert.equal(new Set(records.map(item => item.target)).size, records.length);
  const declaredTargets = new Set(records.map(item => item.target));
  for (const record of records) for (const resource of record.inspection?.local_resources || []) {
    const resolved = path.resolve(path.dirname(record.destination), resource.url.split(/[?#]/)[0].replace(/[\\/]/g, path.sep));
    const target = path.relative(root, resolved).split(path.sep).join('/');
    assert.ok(declaredTargets.has(target), `${record.target}: undeclared local resource ${resource.url}`);
  }
  const entrypoints = Object.fromEntries(Object.entries(manifest.entrypoints || manifest.bilingual_entrypoints).map(([lang, entry]) =>
    [lang, entry.startsWith(webRoot + '/') ? entry : webRoot + '/' + entry]));
  for (const entry of Object.values(entrypoints)) {
    assert.ok(records.some(item => item.target === entry.split(/[?#]/)[0]), 'Undeclared entrypoint');
  }
  const external = validateLinks(records, registry, true);
  if (checkOnly) {
    const result = {files: records.length, web_root: webRoot, private_source_accessed: false, staged: false};
    console.log(JSON.stringify(result));
    return result;
  }
  for (const record of records) {
    fs.mkdirSync(path.dirname(record.destination), {recursive: true});
    fs.writeFileSync(record.destination, record.content);
    assert.equal(sha256(fs.readFileSync(record.destination)), record.sha256);
  }
  const publicFiles = records.map(({target, sha256, bytes, inspection}) => ({target, sha256, bytes, inspection}));
  const entry = {domain: profile.domain, web_root: webRoot, source_repository: 'Private source not inspected',
    source_commit: null, provenance: manifest.provenance, independently_reproduced: false,
    public_export_digest_sha256: sha256(Buffer.from(JSON.stringify(publicFiles))),
    source_validation: 'Producer-reported only; no private source, internal source manifest or source URL inspected.',
    publisher_validation: 'Explicit public assets only: byte counts, output hashes, CSP, private-origin checks and local links.',
    publication_gate: 'hold_pending_public_export_content_layout_and_final_producer_receipt',
    entrypoints, external_links: external, files: publicFiles};
  registry.packages = registry.packages.filter(item => item.web_root !== webRoot);
  registry.packages.push(entry);
  fs.mkdirSync(path.dirname(registryFile), {recursive: true});
  fs.writeFileSync(registryFile, JSON.stringify(registry, null, 2) + '\n');
  const attributesFile = path.join(root, '.gitattributes');
  const attribute = `${webRoot}/** -text -whitespace`;
  if (!fs.readFileSync(attributesFile, 'utf8').split(/\r?\n/).includes(attribute)) fs.appendFileSync(attributesFile, attribute + '\n');
  console.log(JSON.stringify({files: records.length, web_root: webRoot, private_source_accessed: false,
    public_export_digest_sha256: entry.public_export_digest_sha256, gate: entry.publication_gate}, null, 2));
}

if (require.main === module) integrateSecurityExport(process.argv[2], process.argv[3], process.argv[4], process.argv[5] === '--check-only');
module.exports = {integrateSecurityExport, publicExportProfile};
