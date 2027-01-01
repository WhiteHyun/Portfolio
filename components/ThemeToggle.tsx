'use client'

import { useEffect, useLayoutEffect, useState } from 'react'

// 시스템 / 라이트 / 다크 전환. SEED 토큰은 <html data-seed-color-mode>로 모드를 고릅니다
// (system | light-only | dark-only). 선택은 localStorage('theme')에 저장하고,
// 첫 페인트 전 적용은 layout.tsx의 인라인 스크립트(themeInitScript)가 맡습니다.
export type ThemeChoice = 'system' | 'light' | 'dark'

export const THEME_STORAGE_KEY = 'theme'

export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='light'||t==='dark'||t==='system'){document.documentElement.dataset.seedColorMode=t==='system'?t:t+'-only'}}catch(e){}})()`

const options: { value: ThemeChoice; label: string; icon: React.ReactNode }[] = [
  {
    value: 'system',
    label: '시스템 설정',
    icon: (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="1.75" y="2.75" width="12.5" height="8.5" rx="1.5" />
        <path d="M5.5 13.75h5M8 11.25v2.5" />
      </svg>
    ),
  },
  {
    value: 'light',
    label: '라이트',
    icon: (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="3" />
        <path d="M8 1.25v1.5M8 13.25v1.5M1.25 8h1.5M13.25 8h1.5M3.2 3.2l1.06 1.06M11.74 11.74l1.06 1.06M3.2 12.8l1.06-1.06M11.74 4.26l1.06-1.06" />
      </svg>
    ),
  },
  {
    value: 'dark',
    label: '다크',
    icon: (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1Z" />
      </svg>
    ),
  },
]

function apply(choice: ThemeChoice) {
  const root = document.documentElement
  root.dataset.seedColorMode = choice === 'system' ? 'system' : `${choice}-only`
  try {
    localStorage.setItem(THEME_STORAGE_KEY, choice)
  } catch {
    // 저장소를 못 쓰는 환경(사생활 보호 모드 등)에서는 이번 방문에만 적용합니다.
  }
}

// hydration이 실패하면 React가 <html>을 다시 그리면서 인라인 스크립트가 단 속성을 지웁니다.
// 그때만 화면에 그려지기 전에 같은 값을 되돌려 놓습니다.
function restoreTheme() {
  const { dataset } = document.documentElement
  if (dataset.seedColorMode) return
  let saved: string | null = null
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY)
  } catch {}
  dataset.seed = ''
  dataset.seedColorMode = saved === 'system' ? 'system' : saved === 'light' ? 'light-only' : 'dark-only'
  dataset.seedUserColorScheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  dataset.seedPlatform = 'ios'
}

const english = { system: 'System', light: 'Light', dark: 'Dark' }

export function ThemeToggle({ locale = 'ko' }: { locale?: 'en' | 'ko' }) {
  const [choice, setChoice] = useState<ThemeChoice>('dark')

  useLayoutEffect(restoreTheme, [])

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === 'system' || saved === 'light' || saved === 'dark') setChoice(saved)
    } catch {}
  }, [])

  return (
    <div className="theme-toggle" role="group" aria-label={locale === 'en' ? 'Theme' : '화면 테마'}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className="theme-toggle-button"
          aria-pressed={choice === o.value}
          aria-label={locale === 'en' ? english[o.value] : o.label}
          title={locale === 'en' ? english[o.value] : o.label}
          onClick={() => {
            setChoice(o.value)
            apply(o.value)
          }}
        >
          {o.icon}
        </button>
      ))}
    </div>
  )
}
