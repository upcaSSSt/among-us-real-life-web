<template>
  <DoubleCd
    :img-name="imgName + 'vitals'"
    :cd="cd"
    timer-ender="stop"
    :dur="dur"
    @ult-start="(t: Timer) => $emit('ultStart', t)"
    @text-btn-click="show = !show"
    @update:sec="(val) => sec = val"
  />
  <section v-show="show" class="vitals pop-up pop-up_resize">
    <img class="vitals__panel" src="/vitals-panel.jpg" alt="Vitals">
    <h2 v-show="curSab === 'CommsSab'" class="vitals__disabled">
      [comms disabled]
    </h2>
    <div v-show="curSab !== 'CommsSab'" class="vitals__body">
      <p v-if="sec" class="vitals__sec">
        {{ sec }} s
      </p>
      <div class="vitals__amoguses">
        <template v-for="amogus in amoguses" :key="amogus.colorName">
          <VitalsCard v-if="amogus.status === Status.Dead"
            color="#c23849" :icon-color="amogus.color" status="ded" />
        </template>
        <template v-for="amogus in amoguses" :key="amogus.colorName">
          <VitalsCard v-if="!amogus.status"
            color="#1fdc80" :icon-color="amogus.color" status="ok" />
        </template>
        <template v-for="amogus in amoguses" :key="amogus.colorName">
          <VitalsCard v-if="amogus.status === Status.Dc"
            color="#787f87" :icon-color="amogus.color" status="d\c" />
        </template>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Status } from '@/../types.js';
import { amoguses, curSab } from '@/global.js';
import type Timer from '@/timer.js';
import DoubleCd from './DoubleCd.vue';
import VitalsCard from './VitalsCard.vue';

const props = defineProps({
  cd: Number,
  imgName: {
    type: String,
    default: '',
  },
  dur: {
    type: [Number, String],
    default: '',
  },
});

const show = ref(false);
const sec = ref(props.dur);
defineEmits(['ultStart']);

</script>

<style scoped lang="scss">

.vitals {
  &__panel {
    max-width: 100%;
    object-fit: contain;
  }
  &__disabled {
    position: absolute;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
    width: 100%;
    font-size: 3rem;
    font-weight: 900;
    text-align: center;
    text-transform: uppercase;
    letter-spacing: 10px;
    color: #d51414;
  }
  &__body {
    position: absolute;
    top: 0;
    left: 0;
    width: calc(100% - 5em);
    height: calc(100% - 7em);
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 2.2em 2.5em;
  }
  &__sec {
    text-align: right;
  }
  &__amoguses {
    flex: 1 1 auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-content: start;
    gap: 1.67em;
    overflow-y: auto;
  }
}

</style>
