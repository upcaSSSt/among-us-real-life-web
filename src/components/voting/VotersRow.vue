<template>
  <div class="voters">
    <AmogusBody
      v-for="vc in voterColors"
      :key="vc.color"
      sprite="icon"
      :color="vc.color"
      :style="{ transform: `scale(${vc.scale})` }"
    />
  </div>
</template>

<script setup lang="ts">
import AmogusBody from '@/components/AmogusBody.vue';

defineProps({
  voterColors: Array,
});

</script>

<style lang="scss">

.voters {
  display: flex;
  position: absolute;
  bottom: -20px;
  left: 0;
  width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
  pointer-events: none;
  &.flex-item {
    bottom: 0;
    transform: translateY(40%);
  }
}

</style>