<template>
  <section class="space">
    <template v-for="(group, type, i) in stars" :key="type">
      <div
        v-for="s in group"
        :key="s.id"
        class="space__star flight"
        :style="{ top: s.top, left: s.left, width: `calc(${s.width} / 30)`, height: `calc(${s.height} / 30)`,
          animationDuration: s.speed }"
        @animationend="restartFlight(s, i)"
      />
    </template>
    <div v-for="(s, i) in fixed" :key="i" class="space__star space__star_fixed" :style="s" />
    <slot />
  </section>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { randInt } from '@/../utils.js';

type Star = { width: string, height: string, top: string, left: string, speed: string, id: number };
const MIN_SIZE = 5;
const MAX_SIZE = 9;

const nSlow = Math.trunc(0.0086 * window.innerWidth + 5.76); // 80 30
const nMiddle = Math.trunc(0.0063 * window.innerWidth + 0.37); // 150 90
const nFast = Math.trunc(0.007 * window.innerWidth + 1.16); // 120 70
const FIXED_STEP = 100 / nMiddle;
console.log(window.innerWidth, nSlow, nMiddle, nFast); // 19 10 12
const stars = reactive({
  slow: Array.from({ length: nSlow }, (_, i: number) => createStar(100 / nSlow, 10, 70, nSlow * 2, i)),
  middle: Array.from({ length: nMiddle }, (_, i: number) => createStar(100 / nMiddle, 70, 100, nSlow / 1.8, i)),
  fast: Array.from({ length: nFast }, (_, i: number) => createStar(100 / nFast, 1, 100, nSlow + 5, i)),
});
const fixed = Array.from({ length: nFast }, (_, i: number) => ({
  top: randInt(1, 96) + '%',
  left: randInt(FIXED_STEP * i + 1, (i + 1) * FIXED_STEP) + '%',
}));

function createStar(step: number, leftBorder: number, rightBorder: number, speed: number, id: number): Star {
  const size = randInt(MIN_SIZE, MAX_SIZE) + 'em';
  return {
    width: size,
    height: size,
    top: randInt(step * id + 1, (id + 1) * step) + '%',
    left: randInt(leftBorder, rightBorder) + '%',
    speed: randInt(speed - 10, speed + 10) + 's',
    id,
  };
}

function restartFlight(star: Star, div: number) {
  const size = randInt(MIN_SIZE, MAX_SIZE) + 'em';
  const speed = 100 / (7.5 - window.innerWidth / 255 + div);
  star.width = size;
  star.height = size;
  star.left = -(MAX_SIZE - 1) + 'px';
  star.speed = randInt(speed - 10, speed + 10) + 's',
  star.id += 1;
}
</script>

<style scoped lang="scss">

.space {
  position: relative;
  background-color: #000;
  &__star {
    position: absolute;
    border-radius: 50%;
    border: calc(2.2em / 30) solid #a19a9a;
    background-color: #fefefe;
    &_fixed {
      width: calc(5em / 30);
      height: calc(5em / 30);
      animation: flicker .5s infinite alternate linear;
    }
    &.flight {
      animation: flight linear forwards;
    }
  }
}

@keyframes flight {
  to {
    left: 100%;
  }
}
@keyframes flicker {
  to {
    transform: scale(1.4);
  }
}

</style>
