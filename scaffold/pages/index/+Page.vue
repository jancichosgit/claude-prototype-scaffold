<template>
  <div class="page-index">
    <h1 class="page-index__heading">Prototype Ready</h1>
    <p class="page-index__description">Scaffold is running. Start building.</p>
  </div>
</template>

<script>
export default {
  name: 'PageIndex'
}
</script>

<style lang="scss" scoped>
.page-index {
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
  }
}
</style>
