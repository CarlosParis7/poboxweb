import assert from 'node:assert';
import { normalizeTracking, normalizeLocker, showLocker } from '../src/utils/scan.js';
import { toWhatsApp } from '../src/utils/phone.js';

assert.equal(normalizeTracking(' 1z999aa10123456784 '), '1Z999AA10123456784');           // UPS tal cual
assert.equal(normalizeTracking('42033166' + '9400111899223100000000'), '9400111899223100000000'); // USPS con 420+ZIP5
assert.equal(normalizeTracking('420331661234' + '9400111899223100000000'), '9400111899223100000000'); // USPS con 420+ZIP9
assert.equal(normalizeTracking('9622001560000000000000794887326147'), '794887326147');    // FedEx 34 dígitos
assert.equal(normalizeTracking('TBA304958201000'), 'TBA304958201000');                    // Amazon
assert.equal(normalizeLocker('2001'), 'BOXU2001');
assert.equal(normalizeLocker('boxu2001'), 'BOXU2001');
assert.equal(normalizeLocker('BOXU 2001'), 'BOXU2001');
assert.equal(normalizeLocker(''), '');
assert.equal(showLocker('BOXU2002'), 'BOXU 2002');
assert.equal(showLocker(undefined), undefined);
assert.equal(toWhatsApp('6123-4567'), '50761234567');
assert.equal(toWhatsApp('+507 6123 4567'), '50761234567');
assert.equal(toWhatsApp('+1 (305) 555-0101'), '13055550101');
assert.equal(toWhatsApp('1234'), null);
assert.equal(toWhatsApp(''), null);
console.log('scan.js y phone.js ok');

// Cada página de tienda tiene que estar en el sitemap.
import { readFileSync } from 'node:fs';
import { STORES } from '../src/config/stores.js';
const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
for (const s of STORES) assert.ok(sitemap.includes(`/envios/${s.slug}<`), `falta /envios/${s.slug} en sitemap.xml`);
console.log('sitemap ok');

// Cada texto que pasa por t('…') tiene su traducción en en.js (si falta, la web en inglés mostraría español).
import { readdirSync } from 'node:fs';
import EN from '../src/i18n/en.js';
import { PACKAGE_STATUSES, INVOICE_STATUSES } from '../src/config/business.js';
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap(d =>
    d.isDirectory() ? (d.name === 'app' ? [] : files(`${dir}/${d.name}`)) : d.name.endsWith('.jsx') && d.name !== 'prefs.jsx' ? [`${dir}/${d.name}`] : []);
const missing = new Set();
for (const f of files(new URL('../src', import.meta.url).pathname)) {
    const src = readFileSync(f, 'utf8');
    for (const m of src.matchAll(/\bt\(/g)) {
        // primer argumento de t(...): todas sus comillas simples (cubre t(a ? 'x' : 'y')), sin entrar en { vars }
        let depth = 0, i = m.index + 2, arg = '';
        for (; i < src.length; i++) {
            const c = src[i];
            if (c === "'") { const end = src.indexOf("'", i + 1); arg += src.slice(i, end + 1); i = end; continue; }
            if ('({['.includes(c)) depth++;
            if (')}]'.includes(c)) { if (!depth) break; depth--; }
            if (c === ',' && !depth) break;
            arg += c;
        }
        for (const [, s] of arg.replace(/[=!]==\s*'[^']*'/g, '').matchAll(/'((?:[^'\\]|\\.)*)'/g)) if (!(s.replace(/\\'/g, "'") in EN)) missing.add(s);
    }
}
for (const s of [...PACKAGE_STATUSES, ...INVOICE_STATUSES, ...STORES.flatMap(s => [s.buy, ...s.tips.flat()])]) if (!(s in EN)) missing.add(s);
assert.equal(missing.size, 0, `faltan en src/i18n/en.js:\n${[...missing].join('\n')}`);
console.log('traducciones ok');
