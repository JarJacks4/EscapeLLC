// Nov 28: the trailer's addresses carry ?v=2 (the bucket caches media for a year), 1080p on wide screens, 720p on phones.
// Run after regen.sh (it needs ssr_out.json and client.js from the tests): BUNDLE=../../media/site/escape-site.js node ivtrailer.cjs
const { chromium } = require('playwright'); const fs = require('fs')
const ssr = JSON.parse(fs.readFileSync('ssr_out.json', 'utf8')); const client = fs.readFileSync('client.js', 'utf8'); const bundle = fs.readFileSync(process.env.BUNDLE, 'utf8')
const html = (key, props) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body><div id="root">${ssr[key] || ''}</div><script>window.__hydrate=true;window.__props=${JSON.stringify(props)}</script><script src="/client.js"></script></body></html>`
;(async () => {
  const b = await chromium.launch()
  for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    const ctx = await b.newContext({ viewport: vp }); const page = await ctx.newPage(); const errs = []; const media = []
    page.on('pageerror', e => errs.push(String(e)))
    await page.route('**/*', async (route) => {
      const u = new URL(route.request().url())
      if (u.hostname === 'test.local') {
        if (u.pathname === '/client.js') return route.fulfill({ contentType: 'application/javascript', body: client })
        return route.fulfill({ contentType: 'text/html', body: html('innerverse', { startPage: 'home', gateFirst: true }) })
      }
      if (u.pathname.endsWith('/escape-site.js')) return route.fulfill({ contentType: 'application/javascript', body: bundle })
      if (u.pathname.endsWith('.mp4')) media.push(u.pathname.split('/').pop() + u.search)
      return route.abort()
    })
    await page.goto('http://test.local/innerverse', { waitUntil: 'domcontentloaded' }); await page.waitForSelector('.esc-site'); await page.waitForTimeout(800)
    const src = await page.evaluate(() => { const s = document.querySelector('#trailer source'); return s && s.getAttribute('src') })
    const before = media.length
    await page.evaluate(() => { const v = document.querySelector('#trailer video'); v && v.play().catch(() => {}) }); await page.waitForTimeout(1200)
    console.log(JSON.stringify({ viewport: vp.width, source: src && src.split('/').slice(-2).join('/'), requestsBeforePlay: before, requestedOnPlay: [...new Set(media)], errors: errs }))
    await ctx.close()
  }
  await b.close()
})()
