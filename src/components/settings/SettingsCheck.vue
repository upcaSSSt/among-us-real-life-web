<template>
  <input
    type="checkbox"
    :checked="setting"
    @change="$emit('update:setting', !setting)"
  >
</template>

<script setup lang="ts">

defineProps({
  setting: Boolean,
});

</script>

<style scoped lang="scss">

</style>
