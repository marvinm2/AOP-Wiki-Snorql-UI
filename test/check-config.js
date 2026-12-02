// Sanity checks for this instance's config.js, run in CI with plain node (no dependencies).
const assert = require('assert');
const fs = require('fs');
const path = require('path');

global.window = {};
require(path.join(__dirname, '..', 'config.js'));
const c = window.SNORQL_CONFIG;

assert.ok(c, 'window.SNORQL_CONFIG is defined');
assert.strictEqual(c.endpoint, 'https://aopwiki.rdf.bigcat-bioinformatics.org/sparql');
assert.strictEqual(c.examplesBranch, 'main');
assert.strictEqual(c.namespaces.chebi, 'https://identifiers.org/chebi/CHEBI:');
for (const t of ['aop', 'keyEvent', 'stressor', 'chemical', 'taxon']) {
  const a = c.autocompleteTypes[t];
  assert.ok(a && typeof a.sparql === 'string' && a.sparql.length > 0, `autocomplete type ${t} has a query`);
  assert.ok(a.valueField, `autocomplete type ${t} has a valueField`);
}

// Every local image referenced from config.js must be in images/.
const footerItems = (c.footer || []).every(Array.isArray) ? [].concat(...c.footer) : (c.footer || []);
const refs = [c.logo && c.logo.src, c.favicon].concat(footerItems.map((i) => i && i.image));
assert.ok(refs.includes('assets/images/Logo-TGX.png'), 'the footer still shows the TGX logo');
for (const ref of refs.filter((r) => typeof r === 'string' && r.startsWith('assets/images/'))) {
  const file = path.join(__dirname, '..', 'images', ref.slice('assets/images/'.length));
  assert.ok(fs.existsSync(file), `missing image ${ref}`);
}

// The data version line (engine 1.8.0+) names the dataset that carries pav:version.
assert.ok(c.dataVersion && /AOPWikiRDF> pav:version \?version/.test(c.dataVersion.query), 'dataVersion query names the dataset');
assert.strictEqual(c.dataVersion.var, 'version');

// Second footer row: the registries that list AOP-Wiki RDF, all https.
const listed = c.footer[1].filter((i) => i && i.url).map((i) => i.url);
assert.strictEqual(listed.length, 4);
assert.ok(listed.every((u) => u.startsWith('https://')), 'registry links are https');

// script.sh rewrites these keys line by line, so each must stay on one line.
const src = fs.readFileSync(path.join(__dirname, '..', 'config.js'), 'utf8');
for (const k of ['endpoint', 'examplesRepo', 'examplesBranch', 'defaultGraph', 'title', 'welcomeTitle', 'welcomeMessage', 'bitlyToken']) {
  assert.ok(new RegExp('^    ' + k + ': ".*",?$', 'm').test(src), `${k} is a single-line string`);
}

console.log('config.js OK');
