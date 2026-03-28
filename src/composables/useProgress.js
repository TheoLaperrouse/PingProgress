import { ref, watch } from 'vue'

const STORAGE_KEY = 'pingprogress_done'

const done = ref(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'))

watch(done, (val) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
}, { deep: true })

export function useProgress() {
  const isDone = (id) => done.value.includes(id)

  const markDone = (id) => {
    if (!done.value.includes(id)) {
      done.value = [...done.value, id]
    }
  }

  const unmarkDone = (id) => {
    done.value = done.value.filter(d => d !== id)
  }

  const toggleDone = (id) => {
    isDone(id) ? unmarkDone(id) : markDone(id)
  }

  const totalDone = () => done.value.length

  return { isDone, markDone, unmarkDone, toggleDone, totalDone, done }
}
