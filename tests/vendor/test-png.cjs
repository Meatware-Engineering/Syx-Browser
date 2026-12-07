const assert = require('node:assert/strict');
const { PNG } = require('../../vendor/pngjs.js');

const image = new PNG({ width: 2, height: 1 });
const pixels = [255, 0, 0, 255, 0, 128, 255, 64];
image.data.set(pixels);

const decoded = PNG.sync.read(PNG.sync.write(image));
assert.equal(decoded.width, 2);
assert.equal(decoded.height, 1);
assert.deepEqual(Array.from(decoded.data), pixels);
