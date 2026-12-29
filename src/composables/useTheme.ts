import { computed, ref } from 'vue'

export type Theme = 'light' | 'dark'

// index.html sets the class before first paint, from the saved choice or the system setting
const theme = ref<Theme>(document.documentElement.classList.contains('dark') ? 'dark' : 'light')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.classList.toggle('dark', theme.value === 'dark')
  localStorage.setItem('theme', theme.value)
}

export function useTheme() {
  return { theme, isDark: computed(() => theme.value === 'dark'), toggleTheme }
}
