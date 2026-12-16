'use client'

import { useEffect, useState } from 'react'

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Seoul',
  hour: '2-digit',
  minute: '2-digit',
})

export function SeoulTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    function tick() {
      setTime(clock.format(Date.now()))
      timer = setTimeout(tick, 60000 - (Date.now() % 60000))
    }
    tick()
    return () => clearTimeout(timer)
  }, [])
  return time && <time dateTime={time}>{time} KST</time>
}
