<template>
  <SpaceBg class="eject">
    <AmogusBody
      v-if="color"
      class="eject__ejected"
      sprite="ejected"
      :color="color"
    />
    <div class="eject__msg">
      <p>{{ curMsg }}</p>
      <p class="eject__remain">{{ msgRemain }}</p>
    </div>
  </SpaceBg>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import router from '@/router/index.js';
import { postEjectRoute } from '@/global.js';
import SpaceBg from '@/components/SpaceBg.vue';
import AmogusBody from '@/components/AmogusBody.vue';

const props = defineProps({
  color: String,
  msg: String,
  msgRemain: String,
});

const ejectDur = window.innerWidth / 348 + 's';
const curMsg = ref('');
const scaleRemain = ref(0);

console.log('EJECT VIEW', postEjectRoute);

window.setTimeout(() => {
  let i = 0;
  new Audio('/sounds/text.mp3').play();
  const interval = window.setInterval(() => {
    curMsg.value += props.msg[i];
    i += 1;
    if (i >= props.msg.length) {
      scaleRemain.value = 1;
      window.setTimeout(() => router.push(postEjectRoute), 2000);
      clearInterval(interval);
    }
  }, 2000 / props.msg.length);
}, 2000);

</script>

<style scoped lang="scss">

.eject {
  text-align: center;
  min-height: 100vh;
  &__ejected {
    position: fixed;
    top: calc(50% - 95.5px);
    left: -18%;
    animation: toRight v-bind(ejectDur) 1 cubic-bezier(.1, .3, .6, .8), rotation 5s 1 linear;
  }
  &__msg {
    position: fixed;
    z-index: 2;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  &__remain {
    transform: scale(v-bind(scaleRemain));
    transition: transform .5s ease;
  }
}

@keyframes toRight {
  to {
    left: calc(100% + 154px);
  }
}

@keyframes rotation {
  to {
    transform: rotate(-1080deg);
  }
}

</style>
