<template>
  <DraggableWrapper
    class="room"
    v-model:top="item.top"
    v-model:left="item.left"
    @start="$emit('start', ['top', 'left'])"
  >
    <slot />
    <button :class="['room__arrow', { active: showRow }]" @pointerdown.stop="showRow = !showRow" />
    <div v-show="showRow" class="room__row row above" @click.stop="">
      <slot name="row" />
      <input v-if="item.name" type="text" v-model="item.name" @focus="$emit('start', ['name'])">
      <img
        v-if="item.color"
        class="room__brush"
        src="/brush.webp"
        alt="Brush"
        @click="item.color = item.color === '#1a34bd' ? '#7c82a4' : '#1a34bd'"
      >
      <img src="/del.webp" alt="del" @click="del">
    </div>
  </DraggableWrapper>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Room } from '@/../types.js';
import DraggableWrapper from '@/components/DraggableWrapper.vue';

const showRow = ref(false);
const item = defineModel<Partial<Room>>();
const emit = defineEmits(['del', 'start']);

function del() {
  if (window.confirm('Delete?'))
    emit('del');
}

</script>

<style scoped lang="scss">

.room {
  &__arrow {
    position: absolute;
    top: 0;
    left: 0;
    width: calc(15em / 16);
    height: calc(9em / 16);
    background-color: #b0b6c2;
    &::before, &::after {
      content: '';
      position: absolute;
      width: calc(7em / 16);
      height: calc(2em / 16);
      background-color: #fff;
      top: calc(3em / 16);
      left: calc(1em / 16);
      transform: rotate(-45deg);
      transition: transform .1s linear;
    }
    &::after {
      left: calc(6em / 16);
      transform: rotate(45deg);
    }
    &.active::before {
      transform: rotate(45deg);
    }
    &.active::after {
      transform: rotate(-45deg);
    }
  }
  &__row {
    z-index: 3;
  }
  & input {
    color: #000;
  }
  & img {
    cursor: pointer;
  }
}

</style>
