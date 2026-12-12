// 사용법: node tools/check-images.js [data/today.json]
// TV 브라우저처럼 다른 사이트에서 이미지를 띄워 보고, 실제로 보이는 사진만 OK로 표시한다.
// curl로 200이 나와도 브라우저에서는 막히는 경우가 있어서(교차 출처 차단, 봇 차단) 반드시 이걸로 확인한다.
const { chromium } = require('playwright');
const fs = require('fs');
const file = process.argv[2] || 'data/today.json';
const imgs = JSON.parse(fs.readFileSync(file, 'utf8')).photographer.images || [];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ userAgent: 'Mozilla/5.0 (Linux; Android 12; TV) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' });
  await p.goto('https://example.com/').catch(() => {});
  await p.setContent(imgs.map(i => `<img src="${i.src.replace(/"/g, '&quot;')}">`).join(''));
  await p.waitForTimeout(10000);
  const sizes = await p.$$eval('img', is => is.map(i => [i.naturalWidth, i.naturalHeight]));
  let ok = 0;
  imgs.forEach((im, k) => { const [w, h] = sizes[k]; const good = w > 0; if (good) ok++; console.log(`${good ? 'OK  ' : 'FAIL'} ${w}x${h}  ${im.title}`); });
  console.log(`${ok}/${imgs.length} images visible`);
  await b.close();
  process.exit(ok >= 3 ? 0 : 1);
})();
