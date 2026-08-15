<template>
  <header class="header">
    <img v-show="map.rooms" src="/map.webp" alt="Map" @click="showMap = !showMap">
    <img src="/settings.webp" alt="Settings" @click="showSettings = !showSettings">
  </header>
  <main class="main">
    <div v-if="joinMsg" class="black-window pop-up">
      <button class="close-btn" @click="joinMsg = ''">X</button>
      {{ joinMsg }}
    </div>
    <MapWindow v-show="showMap" />
    <section v-show="showSettings" class="black-window row pop-up">
      <button class="close-btn" @click="showSettings = false">X</button>
      <button class="btn" @click="showColorsNames = !showColorsNames">
        Colors names {{ showColorsNames ? 'On' : 'Off' }}
      </button>
      <button v-if="$route.name === 'game'" class="btn">Surrender</button>
      <router-link class="btn" to="/" @click="leave">
        Leave
      </router-link>
    </section>
    <div class="main__leave">
      <p v-for="msg in leaveMsgs" :key="msg">
        {{ msg }}
      </p>
    </div>

    <router-view v-slot="{ Component }">
      <transition name="opacity" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </main>
</template>

<script setup lang="ts">
import { ref, provide } from 'vue';
import { joinMsg, map, leaveMsgs, socket } from './global.js';
import MapWindow from '@/components/maps/MapWindow.vue';

const showSettings = ref(false);
const showMap = ref(false);
const showColorsNames = ref(false);
const progress = ref('0');
const mapsNames = ref([]);

function leave() {
  showSettings.value = false;
  socket.disconnect();
}

provide('showColorsNames', showColorsNames);
provide('progress', progress);
provide('mapsNames', mapsNames);
</script>

<style lang="scss">
@font-face {
  font-family: 'Amatic SC';
  src: url('/fonts/AmaticSC-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'Amatic SC';
  src: url('/fonts/AmaticSC-Bold.ttf') format('truetype');
  font-weight: 700;
  font-style: normal;
}

body {
  font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
  font-size: calc(30rem / 16);
  font-weight: 400;
  color: #fefefe;
  background-color: #000;
  @media (max-width: $tablet) {
    font-size: 1.25rem;
  }
  @media (max-width: $mobileSmall) {
    font-size: .75rem;
  }
  &._lock {
    overflow: hidden;
    touch-action: none;
  }
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  overflow: hidden;
  > main {
    flex: 1 1 auto;
  }
  > * {
    min-width: 0;
  }
}

[class *= "__container"] {
  max-width: calc(1500rem / 16);
  box-sizing: content-box;
  margin: 0 auto;
  padding: 0 calc(15rem / 16);
  @media (max-width: $pc) {
    max-width: calc(970rem / 16);
  }
  @media (max-width: $tablet) {
    max-width: calc(750rem / 16);
  }
  @media (max-width: $mobile) {
    max-width: none;
  }
}

@font-face {
  font-family: 'VCR OSD Mono';
  src: url('fonts/vcr-osd-mono.ttf') format('truetype');
}

.opacity-enter-active, .opacity-leave-active {
  transition: opacity 1s;
}
.opacity-enter-from, .opacity-leave-to {
  opacity: 0;
}

._ibg {
  position: absolute;
  z-index: -1;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.btn {
  font-family: 'Amatic SC';
  font-weight: 700;
  border-radius: calc(6em / 30);
  border: calc(2em / 30) solid #fefefe;
  color: #fff;
  background-color: #000;
  padding: calc(3em / 30) calc(5em / 30);
}
button.btn, a.btn {
  text-transform: capitalize;
}

.centered {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: calc(20em / 30);
  min-height: 96vh;
  padding-top: 2vh;
  padding-bottom: 2vh;
}

.above {
  position: absolute;
  z-index: 11;
  top: -10px;
  left: 50%;
  transform: translate(-50%, -100%);
}

.pop-up {
  position: fixed;
  z-index: 10;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  &_resize {
    @media (max-width: 900px) {
      width: 85vw !important;
    }
  }
}

.row {
  display: flex;
  gap: .5em;
}

.black-window {
  z-index: 51;
  flex-direction: column;
  font-family: 'Amatic SC';
  text-align: center;
  border-radius: calc(10em / 30);
  border: 3px double #fefefe;
  background-color: #000;
  padding: calc(20em / 30);
}
.close-btn {
  position: absolute;
  top: 0;
  left: 0;
  transform: translate(-50%, -50%);
  font-family: 'Amatic SC';
  font-weight: 700;
  border-radius: 50%;
  border: 1px solid #fefefe;
  background-color: #000;
  padding: 0 calc(10em / 30);
}

.room {
  position: absolute;
  font-size: calc(16em / 30);
  border: calc(2em / 16) solid #b0b6c2;
}
.task {
  font-size: calc(16em / 30);
  font-weight: 900;
  border-color: #fff;
  color: #fff;
  background-color: #c2bc20;
  padding: calc(3em / 16) calc(8em / 16);
  &.completed {
    background-color: green;
  }
  &.next {
    background-color: cyan;
  }
  &.focus {
    background-color: red;
  }
}
.sab {
  border: none;
  width: calc(30em / 16);
  & img {
    width: 100%;
  }
}

.alert {
  position: fixed;
  z-index: 52;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #c34ddfcc;
  pointer-events: none;
}

.circle {
  border-radius: 50%;
}

.title {
  font-size: calc(120em / 30);
  text-transform: capitalize;
  letter-spacing: calc(4em / 120);
  padding: 1em 0 0;
}

.delable {
  border-color: #d51414 !important;
}

.panel {
  overflow-x: hidden;
  overflow-y: auto;
  max-width: 300px;
  border-radius: calc(10em / 19);
  border: calc(4em / 19) solid #000;
  background-color: #ffffff55;
  padding: calc(10em / 19);
  &__title {
    font-family: 'Amatic SC';
    font-size: calc(20em / 25);
    text-align: left;
  }
}

.hide {
  animation: hide 0s 1 linear 3s forwards;
}
@keyframes hide {
  to {
    opacity: 0;
  }
}
.show {
  opacity: 0;
  animation: show 3s 1 linear 5s forwards; ////
}
@keyframes show {
  to {
    opacity: 1;
  }
}

.header {
  position: fixed;
  z-index: 51;
  top: 1vw;
  right: 1vw;
  display: flex;
  gap: calc(10em / 30);
  & img {
    cursor: pointer;
    @media (max-width: $mobileSmall) {
      width: 40px;
    }
  }
}
.main__leave {
  position: fixed;
  z-index: 51;
  top: 40%;
  right: 1%;
  font-size: .7em;
  color: #d51414;
}

</style>
