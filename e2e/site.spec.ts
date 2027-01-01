import { expect, test } from '@playwright/test'

test('홈에 소개, 경력, 프로젝트, 글 섹션이 보인다', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('SeungHyun Hong')
  await expect(page.locator('.profile-impact')).toContainText('three cart entry points')
  await expect(page.getByRole('link', { name: 'Email' })).toHaveAttribute('href', /^mailto:/)
  for (const name of ['Experience', 'Projects', 'Writing']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
})

test('영문 포트폴리오에서 프로젝트의 구현 내용과 배포 링크를 읽을 수 있다', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Lens', exact: true }).click()
  await expect(page).toHaveURL(/\/en\/projects\/#lens$/)
  await expect(page.locator('#lens')).toContainText('SwiftNIO')
  await expect(page.locator('#lens').getByRole('link', { name: /Website/ })).toHaveAttribute('href', 'https://lens.whitehyun.com')
  await expect(page.locator('.project-index section')).toHaveCount(9)
})

test('홈과 영문 CV에서 같은 한 페이지 PDF를 제공한다', async ({ page }) => {
  await page.goto('/')
  const resume = page.getByRole('link', { name: 'Resume', exact: true })
  await expect(resume).toHaveAttribute('href', '/resume.pdf')
  const pdf = await page.request.get('/resume.pdf')
  expect(pdf.headers()['content-type']).toContain('application/pdf')
  expect((await pdf.body()).toString('latin1').match(/\/Type\s*\/Page\b/g)).toHaveLength(1)
  await page.getByRole('link', { name: 'Full CV' }).click()
  await expect(page).toHaveURL(/\/en\/cv\/$/)
  const download = page.getByRole('link', { name: 'Download PDF' })
  await expect(download).toHaveAttribute('href', '/resume.pdf')
  await page.emulateMedia({ media: 'print' })
  await expect(download).toBeHidden()
  await expect(page.locator('.site-header')).toBeHidden()
  await expect(page.locator('.english-resume h1')).toBeVisible()
})

test('한국어 홈으로 전환해 프로젝트 상세 페이지로 이동할 수 있다', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: '한국어' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('홍승현')
  await expect(page.getByRole('link', { name: '이력서' })).toHaveAttribute('href', '/resume/')
  await expect(page.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/')
  await page.getByRole('link', { name: 'WeTri' }).first().click()
  await expect(page).toHaveURL(/\/projects\/wetri\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('WeTri')
})

test('이력서 페이지에 주요 섹션이 있다', async ({ page }) => {
  await page.goto('/resume/')
  for (const name of ['Experience', 'Projects', 'Education', 'Awards', 'Languages']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
})

test('초안 글은 프로덕션 빌드에 노출되지 않는다', async ({ page }) => {
  await page.goto('/blog/')
  await expect(page.getByText('글 작성 예시')).toHaveCount(0)
})

test('모바일 폭에서 가로 스크롤이 생기지 않는다', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  for (const path of ['/', '/ko/', '/en/cv/', '/en/projects/', '/resume/', '/projects/wetri/']) {
    await page.goto(path)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    expect(overflow, path).toBe(false)
  }
})

test('테마 토글로 다크를 고르면 새로고침 후에도 유지된다', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Light' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-seed-color-mode', 'light-only')
  await page.getByRole('button', { name: 'Dark' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-seed-color-mode', 'dark-only')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-seed-color-mode', 'dark-only')
  await expect(page.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'System' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-seed-color-mode', 'system')
})

test('해가 바뀌어도 정적 HTML과 화면의 글자가 어긋나지 않는다', async ({ page }) => {
  const errors: string[] = []
  // React #418 중 텍스트 불일치만 봅니다. 캐시된 스크립트가 일찍 실행될 때 드물게 나는 HTML 불일치는 다음 테스트가 다룹니다.
  page.on('pageerror', (error) => {
    if (error.message.includes('args[]=text')) errors.push(error.message)
  })
  await page.clock.setFixedTime(new Date('2031-01-02'))
  for (const path of ['/', '/ko/', '/resume/', '/projects/', '/experience/passorder/']) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
  }
  expect(errors).toEqual([])
})

test('hydration이 실패해도 고른 테마가 유지된다', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.addInitScript(() => localStorage.setItem('theme', 'light'))
  await page.route('**/resume/', async (route) => {
    const response = await route.fetch()
    await route.fulfill({ response, body: (await response.text()).replace('>Email</a>', '>Mail</a>') })
  })
  await page.goto('/resume/')
  await expect.poll(() => errors.length).toBeGreaterThan(0)
  await expect(page.locator('html')).toHaveAttribute('data-seed-color-mode', 'light-only')
  await expect(page.locator('html')).toHaveAttribute('data-seed', '')
})

test('경력기술서·영문 CV·이력서 버전 페이지가 열린다', async ({ page }) => {
  await page.goto('/career/')
  for (const name of [/TCA 테스트 환경/, /장바구니 할인 규칙/, /인증 세션 Gate/, /배포 파이프라인/, /카드 OCR/]) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
  await page.goto('/en/cv/')
  for (const name of ['Work Experience', 'Education', 'Languages']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
  await page.goto('/resume/platform/')
  await expect(page.locator('.cv-item-title').first()).toHaveText('토큰 갱신')
  await page.goto('/resume/product/')
  await expect(page.locator('.cv-item-title').first()).toContainText('디저트 추천')
})

test('한글 이력서는 군 복무 설명을 포함해 A4 한 장으로 인쇄된다', async ({ page }) => {
  for (const path of ['/resume/', '/resume/platform/', '/resume/product/']) {
    await page.goto(path)
    await expect(page.getByText(/군 복무/)).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    const pdf = await page.pdf({ preferCSSPageSize: true })
    expect(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g), path).toHaveLength(1)
  }
})

test('본문 이미지는 원본을 새 탭으로 여는 링크로 감싸진다', async ({ page }) => {
  await page.goto('/experience/passorder/release-pipeline/')
  const link = page.locator('figure.zoomable a').first()
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('href', /\/images\/experience\/passorder\/release-pipeline\/.+\.jpg$/)
  await expect(link.locator('.zoom-hint')).toHaveText('원본 보기 ↗')
})

test('회사 경험 상세 페이지에서 성과별 상세로 이동할 수 있다', async ({ page }) => {
  await page.goto('/resume/')
  await page.getByRole('link', { name: '페이타랩' }).click()
  await expect(page).toHaveURL(/\/experience\/passorder\/$/)
  for (const name of ['대표 성과', '그 외', 'AI 활용']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
  await page.getByRole('heading', { level: 3, name: /인증 세션 Gate/ }).getByRole('link').click()
  await expect(page).toHaveURL(/\/experience\/passorder\/auth-session\/$/)
  for (const name of ['배경', '원인', '배포 후 revert', '결과']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
})

for (const [path, title, first, cart] of [
  ['/', 'How I Engineer', 'deliberately broken test', 'two at full price'],
  ['/ko/', '제가 개발하는 방식', '일부러 틀린 테스트', '정상가 두 잔'],
]) {
  test(`${path}에서 개발 사례를 키보드로 펼쳐 읽을 수 있다`, async ({ page }) => {
    await page.goto(path)
    const stories = page.getByRole('region', { name: title })
    await expect(stories.locator('summary').first()).toContainText(first)
    await expect(stories.locator('details').first().locator('p')).toBeVisible()
    const answer = stories.getByText(cart)
    await expect(answer).toBeHidden()
    await stories.locator('summary').nth(1).press('Enter')
    await expect(answer).toBeVisible()
    await stories.locator('summary').nth(1).press('Space')
    await expect(answer).toBeHidden()
  })
}

const topics = ['auth-session', 'card-ocr', 'cart-rules', 'test-reliability', 'release-pipeline']

test('한영 이력서에 대표 성과와 프로젝트 세 개가 보인다', async ({ page }) => {
  for (const path of ['/resume/', '/resume/platform/', '/resume/product/', '/en/cv/']) {
    await page.goto(path)
    const en = path === '/en/cv/'
    const achievements = page.locator(en ? '.english-resume .resume-line + ul li' : '.cv-item')
    const projects = page.getByRole('heading', { name: /Projects/, level: 2 }).locator('..').locator('li')
    // 영문은 사례 다섯 개에 AI 코드 리뷰 한 줄이 더 있습니다.
    await expect(achievements).toHaveCount(en ? 6 : 5)
    await expect(projects).toHaveCount(3)
    await expect(projects).toContainText(['Lens', 'JLPT+', 'Flip Clock'])
    await expect(page.getByRole('article')).not.toContainText('Case study')
  }
})

test('영문 홈, CV와 PDF가 동일한 영문 사례 다섯 편으로 연결된다', async ({ page }) => {
  const pdf = (await (await page.request.get('/resume.pdf')).body()).toString('latin1')
  const urls = topics.map((topic) => `/en/experience/passorder/${topic}/`)
  await page.goto('/')
  for (const path of urls) {
    await expect(page.locator(`.profile-writing a[href="${path}"]`)).toHaveAttribute('hreflang', 'en')
    expect(pdf).toContain(`/URI (https://whitehyun.com${path})`)
  }
  await page.goto('/en/cv/')
  const cases = page.locator('.english-resume a[href^="/en/experience/"]')
  await expect(cases).toHaveCount(urls.length)
  for (const [index, path] of urls.entries()) {
    await expect(cases.nth(index)).toHaveAttribute('href', path)
    await cases.nth(index).click()
    await expect(page.locator('article[lang="en"] .prose')).not.toContainText(/[가-힣]/)
    await expect(page.locator('.prose h2').first()).toBeVisible()
    await page.getByRole('link', { name: 'Back to resume' }).click()
    await expect(page).toHaveURL(/\/en\/cv\/$/)
  }
})

test('모바일에서 국문 사례와 영문판을 같은 주제로 오갈 수 있다', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  for (const topic of topics) {
    const path = `/experience/passorder/${topic}/`
    await page.goto('/resume/')
    await page.locator(`.cv-item-title a[href="${path}"]`).click()
    await expect(page.locator('.prose')).toContainText(/[가-힣]/)
    await page.getByRole('link', { name: 'Read in English' }).click()
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://whitehyun.com/en${path}`)
    await expect(page.locator('article')).toHaveAttribute('lang', 'en')
    expect(await page.evaluate(() => document.documentElement.scrollWidth), topic).toBeLessThanOrEqual(360)
    await page.getByRole('link', { name: '한국어로 읽기' }).click()
    await expect(page.locator('article')).toHaveAttribute('lang', 'ko')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://whitehyun.com${path}`)
  }
})

test('한영 홈과 이력서, 경력기술서 및 영문 PDF가 같은 LinkedIn 프로필을 가리킨다', async ({ page }) => {
  const profile = 'https://www.linkedin.com/in/seunghyun-hong-a09068204/'
  await page.setViewportSize({ width: 320, height: 800 })
  for (const path of ['/', '/ko/', '/en/cv/', '/resume/', '/resume/platform/', '/resume/product/', '/career/']) {
    await page.goto(path)
    const link = page.getByRole('main').getByRole('link', { name: 'LinkedIn', exact: true })
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('href', profile)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320)
  }
  const pdf = await page.request.get('/resume.pdf')
  expect((await pdf.body()).toString('latin1')).toContain(`/URI (${profile})`)
})
