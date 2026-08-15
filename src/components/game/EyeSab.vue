<template>
  <div class="alert">
    <img src="/eye-disable.webp" alt="eye">
  </div>
</template>

<script setup lang="ts">
import { inject, onMounted, onUnmounted, type Ref } from 'vue';

const sabMsg = inject<Ref<string>>('sabMsg');

onMounted(() => {
  new Audio('/sounds/eyes.mp3').play();
  sabMsg.value = 'Close eyes';
});
onUnmounted(() => new Audio('/sounds/eyes-end.mp3').play());
</script>

<style scoped lang="scss">

img {
  position: fixed;
  top: 3vh;
  left: 2vw;
}

</style>
