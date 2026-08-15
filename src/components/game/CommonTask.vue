<template>
  <section class="common-task">
    <button class="common-task__btn" @click="$emit('cancel')">
      X
    </button>
    <button class="common-task__btn" @click="$emit('confirm')">
      ✓
    </button>
  </section>
</template>

<script setup lang="ts">

defineEmits(['cancel', 'confirm']);

</script>

<style scoped lang="scss">

.common-task {
  display: flex;
  gap: calc(50em / 18);
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 10px;
  background-color: #303841;
  padding: calc(20em / 18);
  &__btn {
    border-radius: 50%;
    padding: calc(50em / 18);
  }
}

</style>
