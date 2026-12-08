import { expect, test } from '@playwright/test'

test('홈에 소개, 경력, 프로젝트, 글 섹션이 보인다', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('홍승현')
  for (const name of ['Experience', 'Projects', 'Writing']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
})

test('프로젝트 상세 페이지로 이동할 수 있다', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'WeTri' }).first().click()
  await expect(page).toHaveURL(/\/projects\/wetri\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('WeTri')
})

test('이력서 페이지에 주요 섹션이 있다', async ({ page }) => {
  await page.goto('/resume/')
  for (const name of ['Experience', 'Projects', 'Education', 'Awards', 'Certificates']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
})

test('초안 글은 프로덕션 빌드에 노출되지 않는다', async ({ page }) => {
  await page.goto('/blog/')
  await expect(page.getByText('글 작성 예시')).toHaveCount(0)
})

test('모바일 폭에서 가로 스크롤이 생기지 않는다', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  for (const path of ['/', '/resume/', '/projects/wetri/']) {
    await page.goto(path)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    expect(overflow, path).toBe(false)
  }
})

test('테마 토글로 다크를 고르면 새로고침 후에도 유지된다', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '다크' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-seed-color-mode', 'dark-only')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-seed-color-mode', 'dark-only')
  await expect(page.getByRole('button', { name: '다크' })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: '시스템 설정' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-seed-color-mode', 'system')
})

test('경력기술서·영문 CV·이력서 버전 페이지가 열린다', async ({ page }) => {
  await page.goto('/career/')
  for (const name of [/인증 세션 Gate/, /배포 파이프라인/, /카드 OCR/]) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
  await page.goto('/en/cv/')
  for (const name of ['Work Experience', 'Education', 'Languages']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }
  await page.goto('/resume/platform/')
  await expect(page.locator('.cv-item-title').first()).toContainText('인증 세션 Gate')
  await page.goto('/resume/product/')
  await expect(page.locator('.cv-item-title').first()).toContainText('탈퇴 방어')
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
