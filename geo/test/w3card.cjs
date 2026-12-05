// Dec 4: the World 3 card shows the Golden Sanctum capture and its new line. Run after regen.sh:
//   BUNDLE=../escape-site.dec4.js W3=../../media/innerverse/w3_sanctum.jpg node w3card.cjs
const { chromium } = require('playwright'); const fs = require('fs')
const ssr = JSON.parse(fs.readFileSync('ssr_out.json', 'utf8')); const client = fs.readFileSync('client.js', 'utf8'); const bundle = fs.readFileSync(process.env.BUNDLE, 'utf8')
const w3 = fs.readFileSync(process.env.W3)
const html = (key, props) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body><div id="root">${ssr[key] || ''}</div><script>window.__hydrate=true;window.__props=${JSON.stringify(props)}</script><script src="/client.js"></script></body></html>`
;(async () => {
  const b = await chromium.launch()
  for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 }); const page = await ctx.newPage(); const errs = []
    page.on('pageerror', e => errs.push(String(e)))
    await page.route('**/*', async (route) => {
      const u = new URL(route.request().url())
      if (u.hostname === 'test.local') {
        if (u.pathname === '/client.js') return route.fulfill({ contentType: 'application/javascript', body: client })
        return route.fulfill({ contentType: 'text/html', body: html('innerverse', { startPage: 'home', gateFirst: true }) })
      }
      if (u.pathname.endsWith('/escape-site.js')) return route.fulfill({ contentType: 'application/javascript', body: bundle })
      if (u.pathname.endsWith('/innerverse/w3_sanctum.jpg')) return route.fulfill({ contentType: 'image/jpeg', body: w3 })
      if (u.pathname.endsWith('.mp4')) return route.abort()
      return route.continue()
    })
    await page.goto('http://test.local/innerverse', { waitUntil: 'domcontentloaded' }); await page.waitForSelector('.esc-site'); await page.waitForTimeout(1500)
    await page.evaluate(() => { const w = document.querySelector('#worlds'); w && w.scrollIntoView() }); await page.waitForTimeout(2500)
    const info = await page.evaluate(() => {
      const cards = [...document.querySelectorAll('#worlds .iv-world')]
      return cards.map(c => { const img = c.querySelector('img'); return { title: (c.querySelector('h3') || {}).textContent, line: (c.querySelector('.esc-p') || {}).textContent,
        img: img ? img.getAttribute('src').split('/').pop() : null, loaded: img ? img.complete && img.naturalWidth : null } })
    })
    const sw = await page.evaluate(() => document.documentElement.scrollWidth)
    const el = await page.$('#worlds')
    await el.screenshot({ path: `w3card_${vp.width}.png` })
    console.log(JSON.stringify({ viewport: vp.width, scrollWidth: sw, cards: info, errors: errs }))
    await ctx.close()
  }
  await b.close()
})()
