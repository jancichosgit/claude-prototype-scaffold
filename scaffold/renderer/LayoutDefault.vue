<template>
  <div class="layout" :class="{ 'dark-mode': isDarkMode }">
    <header class="layout__header">
      <span class="layout__title">Prototype</span>
      <button class="layout__theme-toggle" @click="toggleDarkMode">
        {{ isDarkMode ? 'Light' : 'Dark' }}
      </button>
    </header>
    <main class="layout__content">
      <slot />
    </main>
  </div>
</template>

<script>
import '/styles/tailwind.css'
import { computed } from 'vue'
import { useMainStore } from '/stores/main.js'

export default {
  name: 'LayoutDefault',
  setup() {
    const store = useMainStore()
    const isDarkMode = computed(() => store.isDarkMode)
    const toggleDarkMode = () => store.toggleDarkMode()
    return { isDarkMode, toggleDarkMode }
  }
}
</script>

<style lang="scss">
@use "/styles/_global.scss";

.layout {
  min-height: 100vh;
  background: var(--bg-primary);
  color: var(--text-primary);

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 24px;
    border-bottom: 1px solid var(--border-color);
  }

  &__title {
    font-weight: 700;
    font-size: 18px;
  }

  &__theme-toggle {
    padding: 6px 12px;
    border: 1px solid var(--border-color);
    border-radius: 6px;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }

  &__content {
    padding: 24px;
  }
}
</style>
