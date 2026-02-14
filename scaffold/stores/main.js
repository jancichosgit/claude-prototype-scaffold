import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    isDarkMode: false
  }),
  actions: {
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode
    }
  }
})
