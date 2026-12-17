import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * 基于时间戳差值的倒计时（比单纯递减计数器更抗 Electron 后台节流）。
 * 计时状态不持久化：刷新后回到 initialSeconds，符合"只持久化任务与番茄钟总数"的约定。
 */
export function useCountdown(initialSeconds, onComplete) {
  const [remaining, setRemaining] = useState(initialSeconds)
  const [running, setRunning] = useState(false)
  const deadlineRef = useRef(0)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    setRemaining(initialSeconds)
    setRunning(false)
    deadlineRef.current = 0
  }, [initialSeconds])

  useEffect(() => {
    if (!running) return undefined
    deadlineRef.current = Date.now() + remaining * 1000

    const tick = () => {
      const left = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000))
      setRemaining(left)
      if (left === 0) {
        setRunning(false)
        onCompleteRef.current?.()
      }
    }

    const id = setInterval(tick, 250)
    return () => clearInterval(id)
    // remaining 只在启动时读取一次，后续由 deadlineRef 驱动
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  const start = useCallback(() => setRunning(true), [])
  const pause = useCallback(() => setRunning(false), [])
  const reset = useCallback(() => {
    setRunning(false)
    setRemaining(initialSeconds)
    deadlineRef.current = 0
  }, [initialSeconds])
  const toggle = useCallback(() => (running ? pause() : start()), [running, pause, start])

  return {
    remaining,
    running,
    start,
    pause,
    reset,
    toggle,
    progress: initialSeconds > 0 ? 1 - remaining / initialSeconds : 0
  }
}

export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
