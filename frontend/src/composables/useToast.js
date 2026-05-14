import { reactive } from 'vue'

// Singleton state - shared across all components
const toasts = reactive([])
let nextId = 1

export function useToast() {
  function add(message, type = 'info', title = null, duration = 4000) {
    const id = nextId++
    toasts.push({ id, message, type, title: title ?? defaultTitle(type) })

    if (duration > 0) {
      setTimeout(() => remove(id), duration)
    }
    return id
  }

  function remove(id) {
    const idx = toasts.findIndex((t) => t.id === id)
    if (idx !== -1) toasts.splice(idx, 1)
  }

  function defaultTitle(type) {
    const map = { success: 'Sucesso', error: 'Erro', warning: 'Atenção', info: 'Informação' }
    return map[type] ?? ''
  }

  return {
    toasts,
    success: (msg, title) => add(msg, 'success', title),
    error: (msg, title) => add(msg, 'error', title),
    warning: (msg, title) => add(msg, 'warning', title),
    info: (msg, title) => add(msg, 'info', title),
    remove,
  }
}
