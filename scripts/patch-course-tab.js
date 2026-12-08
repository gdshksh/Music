const fs = require('fs'), path = require('path');
const dir = path.resolve(__dirname, '..');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
let patched = 0;
files.forEach(f => {
  const p = path.join(dir, f);
  let c = fs.readFileSync(p, 'utf8');
  const orig = c;
  // 课程按钮已经 href=index.html#map 但带了 is-active → 清掉 is-active
  c = c.replace(
    /(<a class="hn-tabbar__item) is-active(" href="index\.html#map">)/g,
    '$1$2'
  );
  if (c !== orig) {
    fs.writeFileSync(p, c, 'utf8');
    console.log('cleaned is-active: ' + f);
    patched++;
  }
});
console.log('Total cleaned: ' + patched);
