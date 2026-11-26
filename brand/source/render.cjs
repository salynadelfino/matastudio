const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + __dirname + '/deck.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  const loaded = await p.evaluate(() => Array.from(document.fonts).filter((f) => f.status === 'loaded').length);
  console.log('fonts loaded:', loaded);
  await p.pdf({ path: process.argv[2], width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
  const slides = await p.$$('.slide');
  for (let i = 0; i < slides.length; i++) {
    await slides[i].screenshot({ path: __dirname + '/s' + String(i + 1).padStart(2, '0') + '.png' });
  }
  console.log('slides:', slides.length);
  await b.close();
})();
