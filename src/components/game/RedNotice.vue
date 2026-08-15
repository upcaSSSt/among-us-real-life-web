<template>
  <section v-show="color" class="notice">
    <img src="/red-notice.webp" alt="red-notice" :style="imgStyle">
    <div v-show="text !== null" class="notice__text">
      <AmogusBody :sprite="sprite" :color="color" />
      <p>{{ text }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { profile, amoguses, socket } from '@/global.js';
import AmogusBody from '@/components/AmogusBody.vue';

defineProps({
  sprite: String,
  color: String,
  text: {
    type: String,
    default: '',
  },
});

const sprite = ref('reported');
const color = ref('');
const text = ref(null);
const imgStyle = reactive({ transform: '', transition: '' });

socket.on('kill', (deadId: string) => {
  if (deadId === profile.me.id) {
    sprite.value = 'body';
    color.value = '#d71e22';
    //amoguses[killerId].color;
    show('');
  }
});
socket.on('report', (_: string, s: string, c: string, t: string) => {
  sprite.value = s;
  color.value = c;
  show(t);
});

function show(t: string) {
  setTimeout(() => imgStyle.transform = 'scale(115%, 50%) rotate(20deg)', 300); //// не получается через css
  setTimeout(() => {
    imgStyle.transform = 'scale(100%, 100%) rotate(0)';
    text.value = t;
  }, 600);
  setTimeout(() => {
    text.value = null;
    imgStyle.transition = 'transform .5s linear';
    imgStyle.transform = 'scale(100%, 0)';
  }, 2000);
  setTimeout(() => {
    color.value = '';
    imgStyle.transition = '';
    imgStyle.transform = '';
  }, 2500);
}
</script>

<style scoped lang="scss">

.notice {
  position: fixed;
  z-index: 30;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  width: 100%;
  & img {
    width: 100%;
    transform: scale(190%, 30%) rotate(-55deg);
  }
  &__text {
    position: absolute;
    top: 40%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: 'Amatic SC';
    font-size: calc(120em / 18);
    font-weight: 700;
    text-align: center;
    text-transform: uppercase;
    -webkit-text-stroke: calc(3em / 120) #ffebe8;
    color: #e00008;
  }
}

@keyframes appearance {
  50% {
    transform: scale(190%, 30%) rotate(-55deg);
  }
  100% {
    transform: scale(115%, 50%) rotate(20deg);
  }
}

</style>
