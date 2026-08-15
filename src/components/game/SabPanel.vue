<template>
  <section class="sab-panel">
    <div class="row">
      <input v-model.number="delay" type="number" @focus="$event.target.select()">
    </div>
    <div class="row">
      <button class="sab-panel__sign" @click="delay = Math.max(0, delay - 5)">-</button>
      <TextBtn
        v-for="type in sabsTypes"
        :key="type"
        :img-name="type + '-sab'"
        :text="settings.sabCd.gameVal"
        :active="settings.sabCd.isActive"
        @text-btn-click="startSab(type)"
      />
      <button class="sab-panel__sign" @click="delay += 10">+</button>
    </div>
  </section>
</template>

<script lang="ts">
import { ref } from 'vue';
import type { MapEl } from '@/../types.js';
import { settings, map, socket } from '@/global.js';
import Timer from '@/timer.js';
import TextBtn from '@/components/TextBtn.vue';

let sabType: string;
const sabsTypes = new Set<string>();
socket.on('start', (function atOnce() {
  sabsTypes.clear();
  map.sabs.forEach((s: MapEl) => sabsTypes.add(s.type));
  return atOnce;
})());
</script>

<script setup lang="ts">
const delay = ref(0);

const delayTimer = new Timer(delay);
delayTimer.onEnd = () => {
  delay.value = 0;
  socket.emit('sab', sabType);
};

function startSab(type: string) {
  sabType = type;
  delay.value -= 1;
  delayTimer.start();
}
</script>

<style scoped lang="scss">

.sab-panel {
  display: inline-block;
  & > * {
    justify-content: center;
    align-items: center;
  }
  &__sign {
    min-width: calc(40em / 18);
    min-height: calc(40em / 18);
    border-radius: 7px;
    border: 2px solid #fefefe;
  }
  & input {
    width: calc(40em / 18);
    height: calc(40em / 18);
    text-align: center;
    border-radius: 7px;
    color: #000;
    margin-bottom: .5em;
  }
}

</style>
