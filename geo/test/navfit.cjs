// Menu test: "For employers" is in the site's menu at every width, the menu still fits, and the
// link leaves the site for the real /benefits page instead of being routed inside it.
//
//   LIVE_BUNDLE=../escape-site.js node navfit.cjs        (run in geo/test, after build_test.mjs)
const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')

function readOrStop(file) {
  try {
    return fs.readFileSync(file, 'utf8')
  } catch (problem) {
    console.error(`could not read ${file}: ${problem.message}`)
    process.exit(2)
  }
}

const ssr = JSON.parse(readOrStop('ssr_out.json'))
const client = readOrStop('client.js')
const bundle = readOrStop(process.env.LIVE_BUNDLE || '../extract_bundle.js')
const SHOTS = process.env.SHOTS || '.'
const pageHtml = (key, props) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Framer title</title><style>html body{background:rgb(255,253,242);margin:0}</style></head><body><div id="root">${(ssr[key] || {}).html || ''}</div><script>window.__props=${JSON.stringify(props)};window.__hydrate=${ssr[key] ? 'true' : 'false'}</script><script src="/client.js"></script></body></html>`

let failures = 0
function check(name, ok, extra) {
  console.log((ok ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : ''))
  if (!ok) failures += 1
}

async function openSite(browser, url, viewport) {
  const context = await browser.newContext({ viewport })
  const page = await context.newPage()
  await page.route('**/*', async (route) => {
    const address = new URL(route.request().url())
    if (address.hostname === 'test.local') {
      if (address.pathname === '/client.js') return route.fulfill({ contentType: 'application/javascript', body: client })
      if (address.pathname === '/benefits') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>For employers</title><h1 id="native">The Framer page</h1>' })
      return route.fulfill({ contentType: 'text/html', body: pageHtml('pricing', { startPage: 'pricing', gateFirst: true, pageTitles: true }) })
    }
    if (address.hostname === 'framerusercontent.com' && address.pathname.endsWith('.js')) return route.fulfill({ contentType: 'application/javascript', body: bundle })
    return route.abort()
  })
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.esc-site .nav', { timeout: 10000 })
  await page.waitForTimeout(500)
  return { context, page }
}

const measureMenu = (page) => page.evaluate(() => {
  const box = (element) => { const r = element.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, height: r.height, width: r.width } }
  const shown = (element) => !!element && getComputedStyle(element).display !== 'none' && element.getBoundingClientRect().height > 0
  const nav = document.querySelector('.esc-site .nav')
  const list = nav.querySelector('.nav-links')
  const textLines = (a) => { const range = document.createRange(); range.selectNodeContents(a); return new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size }
  const links = [...list.querySelectorAll('a')].map((a) => ({ text: a.textContent.trim(), href: a.getAttribute('href'), lines: textLines(a), ...box(a) }))
  return {
    navBox: box(nav), navScroll: nav.scrollWidth, navClient: nav.clientWidth,
    listShown: shown(list), burgerShown: shown(nav.querySelector('.nav-burger')), links,
    mark: box(nav.querySelector('.nav-mark')), right: box(nav.querySelector('.nav-right')),
    pageScroll: document.documentElement.scrollWidth, pageClient: document.documentElement.clientWidth,
  }
})

;(async () => {
  let browser
  try {
    browser = await chromium.launch()
  } catch (problem) {
    console.error(`the browser could not start: ${problem.message}`)
    process.exit(2)
  }
  // 1. Wide windows: seven links in one row that fits between the name and the buttons.
  for (const width of [1920, 1440, 1280, 1240, 1201, 1200, 1181, 1180, 1140, 1101, 1100, 1081, 1080, 1061, 1060, 1040, 1020, 960, 901]) {
    const { context, page } = await openSite(browser, 'http://test.local/pricing', { width, height: 800 })
    const m = await measureMenu(page)
    if (!m.listShown) {
      check(`${width}px: the menu has folded into the button, with no sideways scroll`, m.burgerShown && m.pageScroll <= m.pageClient + 1, JSON.stringify({ burger: m.burgerShown }))
    } else {
      const employers = m.links.find((l) => l.text === 'For employers')
      const oneLine = m.links.every((l) => l.height <= 46 && l.lines === 1)
      const first = m.links[0], last = m.links[m.links.length - 1]
      const fits = first.left >= m.mark.right + 4 && last.right <= m.right.left - 4 && m.navScroll <= m.navClient + 1 && m.pageScroll <= m.pageClient + 1
      check(`${width}px: 7 links in one row, "For employers" last, nothing overlapping`,
        m.links.length === 7 && !!employers && employers.href === '/benefits' && last.text === 'For employers' && oneLine && fits,
        JSON.stringify({ links: m.links.length, oneLine, gapLeft: Math.round(first.left - m.mark.right), gapRight: Math.round(m.right.left - last.right), navScroll: m.navScroll, navClient: m.navClient }))
    }
    if ([1440, 1201, 1101, 1020].includes(width)) await page.screenshot({ path: path.join(SHOTS, `nav_${width}.png`), clip: { x: 0, y: 0, width, height: 110 } })
    await context.close()
  }
  // 2. Narrow windows: the menu button, and "For employers" inside the sheet.
  for (const width of [1000, 900, 820, 390]) {
    const { context, page } = await openSite(browser, 'http://test.local/pricing', { width, height: 844 })
    const m = await measureMenu(page)
    if (!m.burgerShown) {
      check(`${width}px: the menu button opens a sheet that lists "For employers"`, false, 'the menu button is not shown at this width')
      await context.close()
      continue
    }
    await page.click('.nav-burger')
    await page.waitForSelector('#esc-menu', { timeout: 4000 })
    await page.waitForTimeout(450)
    const sheet = await page.evaluate(() => [...document.querySelectorAll('#esc-menu li a')].map((a) => ({ text: a.textContent.trim(), href: a.getAttribute('href'), height: a.getBoundingClientRect().height })))
    const employers = sheet.find((l) => l.text === 'For employers')
    check(`${width}px: the menu button opens a sheet that lists "For employers"`,
      m.burgerShown && !m.listShown && sheet.length === 7 && !!employers && employers.href === '/benefits' && employers.height >= 44 && m.pageScroll <= m.pageClient + 1,
      JSON.stringify({ burger: m.burgerShown, rows: sheet.length }))
    if (width === 390) await page.screenshot({ path: path.join(SHOTS, 'nav_sheet_390.png') })
    await context.close()
  }
  // 3. The footer lists it too.
  {
    const { context, page } = await openSite(browser, 'http://test.local/pricing', { width: 1280, height: 800 })
    const foot = await page.evaluate(() => [...document.querySelectorAll('.esc-site footer a')].filter((a) => a.textContent.trim() === 'For employers').map((a) => a.getAttribute('href')))
    check('the footer has a "For employers" link to /benefits', foot.length === 1 && foot[0] === '/benefits', JSON.stringify(foot))
    // 4. The link is a real page load: the site's own router leaves it alone.
    let leftSite = false
    try {
      await Promise.all([page.waitForURL('http://test.local/benefits', { timeout: 6000 }), page.click('.nav-links a[href="/benefits"]')])
      leftSite = (await page.locator('#native').count()) === 1
    } catch (problem) {
      leftSite = false
    }
    check('clicking "For employers" loads the real /benefits page (not routed inside the site)', leftSite, page.url())
    await context.close()
  }
  // 5. Other links still route inside the site.
  {
    const { context, page } = await openSite(browser, 'http://test.local/pricing', { width: 1280, height: 800 })
    await page.click('.nav-links a[href="/lucille-ai"]')
    await page.waitForTimeout(1200)
    const state = await page.evaluate(() => ({ hash: location.hash, path: location.pathname, h1: (document.querySelector('.esc-site h1') || {}).textContent || '' }))
    check('other menu links still open inside the site', state.hash === '#/lucille-ai' && state.path === '/pricing', JSON.stringify(state).slice(0, 160))
    await context.close()
  }
  await browser.close()
  console.log(failures ? `${failures} FAILED` : 'all menu checks passed')
  process.exit(failures ? 1 : 0)
})().catch((problem) => { console.error(problem); process.exit(2) })
