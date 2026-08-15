<template>
  <section class="row">
    <button @click="if (i < 1) i = vals.length; changeValue(-1)">
      &lt;
    </button>
    <div>
      {{ setting }}
    </div>
    <button @click="changeValue(1)">
      &gt;
    </button>
  </section>
</template>

<script setup lang="ts">

const props = defineProps({
  setting: String,
  vals: Array,
});

let i = 0;
const emit = defineEmits(['update:setting']);

function changeValue(delta: number) {
  i += delta;
  emit('update:setting', props.vals[i % props.vals.length]);
}

</script>

<style scoped lang="scss">
</style>
