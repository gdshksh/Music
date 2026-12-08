const fs = require('fs');
const path = require('path');
const t = fs.readFileSync(path.join(__dirname, '..', 'lab.html'), 'utf8');
const re = /<section[^>]*id="(\w+)"[\s\S]*?<\/section>/g;
let m, arr = [];
while ((m = re.exec(t))) {
  const seg = m[0];
  const h2 = (seg.match(/<h2[^>]*>([^<]+)<\/h2>/) || [])[1] || '';
  const num = (seg.match(/chapter__num">([^<]+)</) || [])[1] || '';
  const labId = (seg.match(/id="(lab-[\w-]+)"/) || [])[1] || '-';
  arr.push({ id: m[1], labId, num, h2, piano: seg.includes('class="piano"') });
}
console.log(JSON.stringify(arr, null, 2));
