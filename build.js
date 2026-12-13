const archiver = require('archiver');
const fs = require('fs');

const { version } = require('./manifest.json');
const output = `image-details-inspector-v${version}.zip`;

const stream = fs.createWriteStream(output);
const archive = archiver('zip', { zlib: { level: 9 } });

stream.on('close', () => console.log(`Built: ${output} (${archive.pointer()} bytes)`));
archive.on('error', err => { throw err; });

archive.pipe(stream);

for (const file of [
  'manifest.json',
  'background.js',
  'imageDetails.js',
  'imageUtils.js',
  'inspectorMode.js',
  'popup.html',
  'popup.js',
]) {
  archive.file(file);
}
archive.glob('icons/icon*.png');

archive.finalize();
