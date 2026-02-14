<template>
  <div class="page-about">
    <h1 class="page-about__heading">About</h1>
    <p class="page-about__description">
      This page is pre-rendered at build time (SSG).
      Use this pattern for static content pages.
    </p>
  </div>
</template>

<script>
export default {
  name: 'PageAbout'
}
</script>

<style lang="scss" scoped>
.page-about {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;

  &__heading {
    font-size: 32px;
    font-weight: 700;
    margin-bottom: 12px;
  }

  &__description {
    font-size: 16px;
    opacity: 0.7;
    max-width: 480px;
    text-align: center;
  }
}
</style>
