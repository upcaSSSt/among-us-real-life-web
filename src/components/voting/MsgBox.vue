<template>
  <div class="msg" :style="{ backgroundColor: msg.bg }">
    <AmogusBody sprite="icon" :color="msg.color" />
    <h4 class="msg__name">
      {{ msg.name }} <span v-if="showColorsNames">({{ msg.colorName }})</span>
    </h4>
    <p class="msg__text">{{ msg.text }}</p>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue';
import AmogusBody from '@/components/AmogusBody.vue';

defineProps({
  msg: Object,
});

const showColorsNames = inject('showColorsNames');
</script>

<style scoped lang="scss">

.msg {
  display: grid;
  grid-template-columns: auto auto;
  grid-template-rows: auto auto;
  justify-content: start;
  align-items: center;
  gap: calc(10em / 18);
  border-radius: calc(10em / 18);
  background-color: #fff;
  padding: calc(10em / 18);
  & > *:first-child {
    grid-row: 1 / -1;
  }
  &__name {
    font-weight: 900;
    -webkit-text-stroke: calc(1em / 18) #000;
    & span {
      font-size: calc(14em / 18);
      font-weight: 100;
      color: #000;
    }
  }
  &__text {
    word-break: break-all;
    color: #000;
  }
}

</style>
