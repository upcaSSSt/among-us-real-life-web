<template>
  <button
    ref="draggable"
    :class="['draggable', { active: isDown }]"
    :style="{ top: top + '%', left: left + '%' }"
    @pointerdown.stop="saveStartValues"
    @pointermove.stop="move"
    @pointerup.stop="drop"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { percent } from '@/../utils.js';

const draggable = ref(null);
const isDown = ref(false);
let offsetTopStart: number;
let offsetLeftStart: number;

const top = defineModel('top');
const left = defineModel('left');

const emit = defineEmits(['start', 'move', 'drop']);

function saveStartValues(e: PointerEvent) {
  e.target.setPointerCapture(e.pointerId);
  isDown.value = true;
  offsetTopStart = draggable.value.offsetTop - e.clientY;
  offsetLeftStart = draggable.value.offsetLeft - e.clientX;
  emit('start');
}

function move(e: PointerEvent) {
  if (isDown.value) {
    top.value = percent(offsetTopStart + e.clientY, draggable.value.parentNode.offsetHeight);
    left.value = percent(offsetLeftStart + e.clientX, draggable.value.parentNode.offsetWidth);
    emit('move', { y: top.value, x: left.value });
  }
}

function drop() {
  isDown.value = false;
  emit('drop');
}

</script>

<style scoped lang="scss">

.draggable {
  position: absolute;
  &.active {
    cursor: move;
  }
}

</style>
