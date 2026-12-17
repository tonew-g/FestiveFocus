import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { DEFAULT_THEME_ID } from '../theme/themes'

let uid = 0
const makeId = () => `t_${Date.now().toString(36)}_${++uid}_${Math.random().toString(36).slice(2, 6)}`

const SAMPLE_TASKS = [
  { text: '整理本周的阅读清单', iconIndex: 0 },
  { text: '给家人写一张节日贺卡', iconIndex: 1 },
  { text: '完成 25 分钟深度专注', iconIndex: 2 }
]

const initialTasks = SAMPLE_TASKS.map((t) => ({
  id: makeId(),
  text: t.text,
  iconIndex: t.iconIndex,
  done: false,
  sample: true,
  createdAt: Date.now(),
  completedAt: null
}))

/**
 * 全部需要持久化的数据都在这里。
 * partialize 明确排除运行时状态（倒计时等），刷新后只恢复任务、番茄钟与主题。
 */
export const useAppStore = create(
  persist(
    (set, get) => ({
      themeId: DEFAULT_THEME_ID,
      tasks: initialTasks,
      iconSeq: SAMPLE_TASKS.length,
      completedPomodoros: 0,
      coins: 0,

      setTheme: (themeId) => set({ themeId }),

      addTask: (rawText) => {
        const text = String(rawText || '').trim()
        if (!text) return
        const seq = get().iconSeq
        set((s) => ({
          iconSeq: seq + 1,
          tasks: [
            ...s.tasks,
            {
              id: makeId(),
              text,
              iconIndex: seq % 5,
              done: false,
              sample: false,
              createdAt: Date.now(),
              completedAt: null
            }
          ]
        }))
      },

      updateTask: (id, rawText) => {
        const text = String(rawText || '').trim()
        if (!text) return
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id ? { ...t, text, sample: false } : t
          )
        }))
      },

      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id
              ? {
                  ...t,
                  done: !t.done,
                  sample: false,
                  completedAt: !t.done ? Date.now() : null
                }
              : t
          )
        })),

      removeTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

      clearCompleted: () =>
        set((s) => ({ tasks: s.tasks.filter((t) => !t.done) })),

      /** 一个番茄钟完成：装饰球 / 烟花 +1，盲盒币 +1 */
      completePomodoro: () =>
        set((s) => ({
          completedPomodoros: s.completedPomodoros + 1,
          coins: s.coins + 1
        })),

      resetAll: () =>
        set({
          tasks: [],
          iconSeq: 0,
          completedPomodoros: 0,
          coins: 0
        })
    }),
    {
      name: 'festive-focus-store-v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (s) => ({
        themeId: s.themeId,
        tasks: s.tasks,
        iconSeq: s.iconSeq,
        completedPomodoros: s.completedPomodoros,
        coins: s.coins
      })
    }
  )
)
