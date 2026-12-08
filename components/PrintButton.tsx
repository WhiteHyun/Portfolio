'use client'

import { useEffect } from 'react'

// 인쇄 전용 폰트(globals.css의 'Pretendard Print')를 미리 받아 둡니다.
// 받기 전에 인쇄하면 대체 폰트로 PDF가 만들어지므로, 버튼은 로드를 기다린 뒤 인쇄합니다.
function loadPrintFont() {
  if (typeof document === 'undefined' || !document.fonts) return Promise.resolve()
  return Promise.all([
    document.fonts.load('400 1em "Pretendard Print"', '가A'),
    document.fonts.load('700 1em "Pretendard Print"', '가A'),
  ]).catch(() => undefined)
}

export function PrintButton({ label = 'PDF로 저장' }: { label?: string }) {
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    if (w.requestIdleCallback) w.requestIdleCallback(() => void loadPrintFont())
    else setTimeout(() => void loadPrintFont(), 1500)
  }, [])

  return (
    <button
      type="button"
      className="print-button"
      onClick={async () => {
        await loadPrintFont()
        window.print()
      }}
    >
      {label}
    </button>
  )
}
