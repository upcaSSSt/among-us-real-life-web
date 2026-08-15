<template>
  <section class="row">
    <button v-if="active" @click="$emit('update:setting', Math.max(0, setting - delta))">−</button>
    <input
      type="text"
      :value="setting"
      :disabled="!active"
      @input="$emit('update:setting', Math.max(0, Math.min(+$event.target.value, max)))"
    >
    <button v-if="active" @click="$emit('update:setting', Math.min(setting + delta, max))">+</button>
  </section>
</template>

<script setup lang="ts">
  const { setting = 0, max = Infinity, active = true } = defineProps<{
  delta: number,
  setting?: number,
  max?: number,
  active?: boolean,
}>();
</script>

<style scoped lang="scss">

input {
  max-width: 2.5em;
  text-align: center;
  border-radius: calc(10em / 30);
  border: 1px solid #fefefe;
  background-color: transparent;
  padding: 0 .15em;
}

</style>
