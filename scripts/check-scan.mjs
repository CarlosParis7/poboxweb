import assert from 'node:assert';
import { normalizeTracking, normalizeLocker } from '../src/utils/scan.js';

assert.equal(normalizeTracking(' 1z999aa10123456784 '), '1Z999AA10123456784');           // UPS tal cual
assert.equal(normalizeTracking('42033166' + '9400111899223100000000'), '9400111899223100000000'); // USPS con 420+ZIP5
assert.equal(normalizeTracking('420331661234' + '9400111899223100000000'), '9400111899223100000000'); // USPS con 420+ZIP9
assert.equal(normalizeTracking('9622001560000000000000794887326147'), '794887326147');    // FedEx 34 dígitos
assert.equal(normalizeTracking('TBA304958201000'), 'TBA304958201000');                    // Amazon
assert.equal(normalizeLocker('1001'), 'MIA-1001');
assert.equal(normalizeLocker('mia1001'), 'MIA-1001');
assert.equal(normalizeLocker('MIA-1001'), 'MIA-1001');
assert.equal(normalizeLocker(''), '');
console.log('scan.js ok');
