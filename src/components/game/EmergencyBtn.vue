<template>
  <section class="emergency pop-up pop-up_resize">
    <img class="emergency__table" src="/table.webp" alt="Emergency">
    <button :class="['emergency__btn', { clicked: isClicked }]" @click="startEmergency" />
    <img
      v-if="settings.emergencyCd.isActive && settings.emergencyMeetings.gameVal > 0 && (!curSab || curSab === 'EyeSab')"
      class="emergency__opened"
      src="/opened.webp"
      alt="Opened"
    >
    <img v-else class="emergency__closed" src="/closed.webp" alt="Closed">
    <div class="emergency__msg">
      <p v-if="curSab && curSab !== 'EyeSab'">
        Emergency meetings cannot be called during crises
      </p>
      <template v-else-if="settings.emergencyCd.isActive">
        <p>Crewmember {{ profile.me.name }} has</p>
        <p class="emergency__n">{{ settings.emergencyMeetings.gameVal }}</p>
        <p>emergency meetings left</p>
      </template>
      <template v-else>
        <p>Crewmates must wait</p>
        <p class="emergency__n">{{ settings.emergencyCd.gameVal }}s</p>
        <p>before next emergency</p>
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { profile, curSab, settings, socket } from '@/global.js';

const isClicked = ref(false);

function startEmergency() {
  isClicked.value = true;
  settings.emergencyMeetings.gameVal -= 1;
  socket.emit('report', 'emergency', profile.me.color, 'Emergency meeting');
}

</script>

<style scoped lang="scss">

.emergency {
  width: 30%;
  &__table {
    width: 100%;
  }
  &__btn {
    position: absolute;
    top: 41.5%;
    left: 49%;
    transform: translate(-50%, -50%);
    width: 30%;
    height: 30%;
    border-radius: 50%;
    border: 1px solid #000;
    box-shadow: 5px 10px 1px #8b0000;
    background-color: #f00;
    &.clicked {
      top: calc(41.5% + 10px);
      box-shadow: 5px 2px 1px #8b0000;
    }
  }
  &__opened {
    position: absolute;
    top: 4%;
    right: 6%;
    width: 30%;
  }
  &__closed {
    position: absolute;
    top: 26%;
    right: 28.5%;
    width: 43%;
  }
  &__msg {
    position: absolute;
    bottom: 10%;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.67rem;
    text-align: center;
    text-transform: uppercase;
    border-radius: 15px;
    border: 1px dashed #000;
    color: #000;
    background-color: #fff;
    padding: 10px;
    & > * {
      line-height: 1.6;
    }
  }
  &__n {
    color: #f00;
  }
}

</style>
