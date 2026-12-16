// Print the production HTML without starting a server or going out to the network.
// Keeping the public origin gives PDF links their real destinations.
import { chromium } from '@playwright/test'
import { writeFile } from 'node:fs/promises'

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ javaScriptEnabled: false })
  await page.emulateMedia({ media: 'print' })
  await page.route('**/*', async (route) => {
    const { hostname, pathname } = new URL(route.request().url())
    if (hostname !== 'whitehyun.com') return route.abort()
    const file = pathname.endsWith('/') ? pathname + 'index.html' : pathname
    await route.fulfill({ path: 'out' + file })
  })
  await page.goto('https://whitehyun.com/en/cv/')
  await page.evaluate(async () => {
    await document.fonts.ready
    if (!document.querySelector('.english-resume') || document.querySelector('.english-resume nav').offsetHeight) {
      throw new Error('Missing CV or print stylesheet')
    }
  })
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true })
  const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
  if (pages !== 1) throw new Error(`Expected one resume page, got ${pages}. Check the print layout.`)
  await Promise.all(['public', 'out'].map((dir) => writeFile(`${dir}/resume.pdf`, pdf)))
} finally {
  await browser.close()
}
