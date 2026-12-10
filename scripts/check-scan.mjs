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
