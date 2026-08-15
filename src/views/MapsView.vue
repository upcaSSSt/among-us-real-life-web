<template>
  <section class="maps">
    <div class="maps__container centered">
      <router-view />
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">

.maps {
  &__container {
    justify-content: start;
  }
}

</style>
