// node tools/og.js : renders tools/og.html to og.png (1200 x 630), the share image
import { chromium } from '/home/melvin/remote/github.com/melvincarvalho/mindstr/node_modules/playwright/index.mjs'
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } })
await p.goto(new URL('./og.html', import.meta.url).href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800)
await p.screenshot({ path: new URL('../og.png', import.meta.url).pathname }); await b.close(); console.log('og.png written')
