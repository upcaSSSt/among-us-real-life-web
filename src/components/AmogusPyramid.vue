<template>
  <section class="pyramid pop-up">
    <h1
      class="pyramid__title title show"
      :style="{ color: $route.params.color }"
      @animationstart.once="startAudio.play()"
    >
      {{ title }}
    </h1>
    <slot />
    <div
      class="pyramid__amoguses show"
      :style="{ backgroundImage: `radial-gradient(closest-side, ${route.params.color}, transparent)` }"
    >
      <template v-for="(a, id) in rawAmoguses" :key="id">
        <figure v-if="inc(id)" :style="{ order: a.order }">
          <AmogusBody
            :sprite="a.status ? 'ghost' : 'body'"
            :color="a.color"
            :style="{ transform: `scale(${calcScale(a.order)})` }"
          />
          <p v-if="$route.params.color === '#d51414'">
            {{ a.name }}
          </p>
        </figure>
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
import { toRaw } from 'vue';
import { useRoute } from 'vue-router';
import { profile, amoguses } from '../global.js';
import AmogusBody from '@/components/AmogusBody.vue';

const route = useRoute();

const props = defineProps({
  title: String,
  n: Number,
  sound: String,
  filter: Function,
  delay: {
    type: String,
    default: '4s',
  }
});

let count = -1;
const CENTER = Math.trunc(props.n / 2);
const STEP = 0.7 / CENTER;
const startAudio = new Audio(`/sounds/${props.sound}.mp3`);
const rawAmoguses = toRaw(amoguses);

function inc(id: string): boolean {
  if (props.filter(amoguses[id])) {
    count++;
    if (count === CENTER && props.filter(profile.me)) {
      profile.me.order = CENTER;
      count++;
    }
    if (id !== profile.me.id)
      amoguses[id].order = count;
    return true;
  }
  return false;
}

function calcScale(order: number): number {
  return (CENTER - Math.abs(order - CENTER)) * STEP + 0.3;
}

</script>

<style scoped lang="scss">

.pyramid {
  top: 40%;
  font-family: 'VCR OSD Mono';
  text-align: center;
  background-color: #000;
  & > *:not(:last-child) {
    margin-bottom: 5.5vh;
  }
  &__title {
    position: relative;
    top: 0;
    animation: move 2.5s 1 linear calc(v-bind('delay') + 1s) forwards, show 1s 1 linear v-bind('delay') forwards;
  }
  &__amoguses {
    display: inline-flex;
    gap: calc(10em / 30);
    overflow-x: auto;
    padding: calc(20em / 30) calc(150em / 30);
    animation-delay: calc(v-bind('delay') + 1s);
    & > * {
      margin: 0 calc(-15em / 30);
    }
    & p {
      font-size: calc(18em / 30);
    }
  }
}

@keyframes move {
  to {
    top: 25px;
  }
}

</style>
