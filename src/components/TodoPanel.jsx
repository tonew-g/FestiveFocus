import { useMemo, useRef, useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import { UiIcon, TaskIcon } from './Icons'
import BlindBoxCoin from './BlindBoxCoin'

const CONFETTI_COLORS = ['var(--ornament-1)', 'var(--ornament-2)', 'var(--ornament-3)', 'var(--ornament-4)']

/** 勾选完成时播放的「拆礼物」粒子层 */
function UnwrapBurst() {
  const bits = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const angle = (i / 14) * Math.PI * 2
        const dist = 36 + (i % 4) * 14
        return {
          id: i,
          cx: `${Math.cos(angle) * dist}px`,
          cy: `${Math.sin(angle) * dist * 0.65}px`,
          cr: `${(i % 2 ? 1 : -1) * (180 + i * 17)}deg`,
          color: CONFETTI_COLORS[i % 4],
          delay: `${(i % 3) * 40}ms`
        }
      }),
    []
  )

  return (
    <div className="unwrap-layer" aria-hidden="true">
      <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] opacity-20 blur-md" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="unwrap-box text-[24px] leading-none">🎁</div>
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="unwrap-lid text-[16px] leading-none">🎀</div>
      </div>
      {bits.map((b) => (
        <span
          key={b.id}
          className="confetti-bit"
          style={{
            '--cx': b.cx,
            '--cy': b.cy,
            '--cr': b.cr,
            background: b.color,
            animationDelay: b.delay
          }}
        />
      ))}
    </div>
  )
}

function TodoItem({ task }) {
  const toggleTask = useAppStore((s) => s.toggleTask)
  const removeTask = useAppStore((s) => s.removeTask)
  const updateTask = useAppStore((s) => s.updateTask)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)
  const [unwrapping, setUnwrapping] = useState(false)
  const timerRef = useRef(null)

  const save = () => {
    if (draft.trim() && draft.trim() !== task.text) updateTask(task.id, draft)
    else setDraft(task.text)
    setEditing(false)
  }

  const handleToggle = () => {
    if (!task.done && !unwrapping) {
      setUnwrapping(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setUnwrapping(false), 950)
    }
    toggleTask(task.id)
  }

  return (
    <li
      className={`task-in relative flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-all duration-200 ${
        task.done
          ? 'border-transparent bg-[rgba(0,0,0,0.14)] opacity-60'
          : 'border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
      }`}
    >
      {/* 完成勾选 */}
      <button
        type="button"
        onClick={handleToggle}
        className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[7px] border transition-all ${
          task.done
            ? 'border-transparent text-[var(--accent-contrast)]'
            : 'border-[var(--border-strong)] text-transparent hover:bg-[var(--accent-soft)]'
        }`}
        style={task.done ? { background: 'var(--accent)' } : undefined}
        aria-label={task.done ? '标记为未完成' : '标记为完成'}
      >
        <UiIcon name="check" size={14} />
      </button>

      {/* 节日图标 */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
        <TaskIcon index={task.iconIndex} size={21} />
      </div>

      {/* 文本 / 编辑态 */}
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === 'Enter') save()
              if (e.key === 'Escape') {
                setDraft(task.text)
                setEditing(false)
              }
            }}
            className="w-full rounded-md border border-[var(--border-strong)] bg-[rgba(0,0,0,0.28)] px-2 py-1 text-sm text-[var(--text-primary)] outline-none"
          />
        ) : (
          <>
            <p
              onDoubleClick={() => setEditing(true)}
              title="双击编辑"
              className={`truncate text-sm font-medium leading-snug ${
                task.done ? 'text-[var(--text-muted)] line-through decoration-[var(--accent)]' : 'text-[var(--text-primary)]'
              }`}
            >
              {task.text}
            </p>
            {task.sample && (
              <span className="shrink-0 rounded-md border border-[var(--border)] px-1.5 py-0.5 text-[9px] text-[var(--text-muted)]">
                示例
              </span>
            )}
          </>
        )}
      </div>

      {/* 操作 */}
      <div className="flex shrink-0 items-center gap-0.5">
        <button type="button" className="icon-btn" title="编辑" aria-label="编辑任务" onClick={() => { setDraft(task.text); setEditing(true) }}>
          <UiIcon name="edit" size={15} />
        </button>
        <button type="button" className="icon-btn danger" title="删除" aria-label="删除任务" onClick={() => removeTask(task.id)}>
          <UiIcon name="trash" size={16} />
        </button>
      </div>

      {unwrapping && <UnwrapBurst />}
    </li>
  )
}

export default function TodoPanel({ coins }) {
  const tasks = useAppStore((s) => s.tasks)
  const addTask = useAppStore((s) => s.addTask)
  const clearCompleted = useAppStore((s) => s.clearCompleted)
  const [draft, setDraft] = useState('')
  const doneCount = tasks.filter((t) => t.done).length

  return (
    <section className="glass-panel flex min-h-[540px] flex-col rounded-3xl p-5 lg:min-h-0 xl:p-6" aria-label="待办清单区">
      <div className="flex shrink-0 items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold tracking-wide text-[var(--text-primary)]">待办清单</h2>
          <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">写下想做的事，完成一件就拆一份礼物</p>
        </div>
        <span className="chip">
          完成 <b className="text-[var(--accent)]">{doneCount}</b> / {tasks.length}
        </span>
      </div>

      {/* 新增 */}
      <form
        className="mt-4 flex shrink-0 gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          addTask(draft)
          setDraft('')
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="添加一件待办，回车确认…"
          maxLength={120}
          className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[rgba(0,0,0,0.2)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
        />
        <button type="submit" className="primary-btn !px-4 !py-2.5" disabled={!draft.trim()}>
          <UiIcon name="plus" size={17} />
          添加
        </button>
      </form>

      {/* 任务列表 */}
      <div className="mt-4 min-h-0 flex-1 space-y-2 overflow-x-hidden overflow-y-auto pr-1">
        {tasks.length === 0 ? (
          <div className="flex h-full min-h-[180px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border)] text-center">
            <span className="text-3xl">🎁</span>
            <p className="text-sm text-[var(--text-secondary)]">还没有待办</p>
            <p className="text-[11px] text-[var(--text-muted)]">写下第一件想完成的小事吧</p>
          </div>
        ) : (
          tasks.map((task) => <TodoItem key={task.id} task={task} />)
        )}
      </div>

      {/* 底部：清除 + 右下角盲盒币 */}
      <div className="mt-3 flex shrink-0 items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
        <button
          type="button"
          className="text-[11px] text-[var(--text-muted)] underline-offset-4 transition-colors hover:text-[var(--text-primary)] hover:underline disabled:opacity-40"
          onClick={clearCompleted}
          disabled={!tasks.some((t) => t.done)}
        >
          清除已完成
        </button>
        <BlindBoxCoin coins={useAppStore((s) => s.coins)} />
      </div>
    </section>
  )
}
