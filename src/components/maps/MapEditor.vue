<template>
  <div class="row">
    <input class="map__name btn" type="text" v-model="$route.params.name">
    <p v-show="isUpdated">*</p>
  </div>
  <div ref="editor" class="map__editor">
    <DraggableRoom
      v-for="(r, i) in map.rooms"
      :key="i"
      :class="r.type"
      v-model="map.rooms[i]"
      @del="map.rooms.splice(i, 1)"
      @start="saveHistory(r, $event)"
    >
      <h3 class="map__room-name">{{ r.name }}</h3>
    </DraggableRoom>
    <template v-for="(g, type) in map.tasksGroups" :key="type">
      <template v-for="(mt, i) in g" :key="mt[0][ID]">
        <MapItem
          v-for="(t, j) in mt"
          :key="t[ID]"
          class="task circle"
          :class="{ 'next': j > 0, 'focus': mt === curMt }"
          v-model="map.tasksGroups[type][i][j]"
          @pointerdown.stop="curMt = mt"
          @pointerup.stop="curMt = null"
          @del="delTask(type, i, j)"
          @start="saveHistory(t, $event)"
        >
          !
          <template #row>
            <h5 class="map__task-info">#{{ j + 1 }} {{ type }}</h5>
            <button class="map__add-task btn" @click="add(mt)">+</button>
            <SettingsInput :setting="t.timeout" :delta="5" @update:setting="editTaskTimeout(t, $event)" />
          </template>
        </MapItem>
      </template>
    </template>
    <MapItem
      v-for="(s, i) in map.sabs"
      :key="i"
      class="sab"
      v-model="map.sabs[i]"
      @del="map.sabs.splice(i, 1)"
      @start="saveHistory(s, $event)"
    >
      <img :src="`/${s.type}-sab.webp`" alt="sab" draggable="false">
    </MapItem>
    <MapItem
      v-for="(o, i) in map.objects"
      :key="i"
      class="sab"
      v-model="map.objects[i]"
      @del="map.objects.splice(i, 1)"
      @start="saveHistory(o, $event)"
    >
      <img :src="`/${o.type}.webp`" alt="object" draggable="false">
    </MapItem>
  </div>
  <div class="map__btns row">
    <button class="map__tasks task circle" @click="showPanel = !showPanel">
      !
      <div v-show="showPanel" class="map__panel panel above">
        <h2 class="panel__title">Common</h2>
        <div class="row">
          <button
            class="task circle"
            @click="map.tasksGroups.common.push([]); add(map.tasksGroups.common.at(-1))"
          >
            !
          </button>
        </div>
        <h2 class="panel__title">Long</h2>
        <div class="row">
          <button
            class="task circle"
            @click="map.tasksGroups.long.push([]); add(map.tasksGroups.long.at(-1))"
          >
            !
          </button>
        </div>
        <h2 class="panel__title">Short</h2>
        <div class="row">
          <button
            class="task circle"
            @click="map.tasksGroups.short.push([]); add(map.tasksGroups.short.at(-1))"
          >
            !
          </button>
        </div>
        <h2 class="panel__title">Visual</h2>
        <div class="row">
          <button
            class="task circle"
            @click="map.tasksGroups.visual.push([]); add(map.tasksGroups.visual.at(-1))"
          >
            !
          </button>
        </div>
        <h2 class="panel__title">Sabotage</h2>
        <div class="row">
          <button @click="map.sabs.push({ type: 'eye', top: 1, left: 1 })">
            <img src="/eye-sab.webp" alt="Eye">
          </button>
          <button @click="map.sabs.push({ type: 'reactor', top: 1, left: 1 })">
            <img src="/reactor-sab.webp" alt="Reactor">
          </button>
          <button @click="map.sabs.push({ type: 'comms', top: 1, left: 1 })">
            <img src="/comms-sab.webp" alt="Comms">
          </button>
        </div>
        <h2 class="panel__title">Objects</h2>
        <div class="row">
          <button @click="map.objects.push({ type: 'emergency', top: 1, left: 1 })">
            <img src="/emergency.webp" alt="emergency">
          </button>
          <button @click="map.objects.push({ type: 'vent', top: 1, left: 1 })">
            <img src="/vent.webp" alt="vent">
          </button>
          <button @click="map.objects.push({ type: 'vitals', top: 1, left: 1 })">
            <img src="/vitals.webp" alt="vitals">
          </button>
        </div>
      </div>
    </button>
    <button class="map__add" @click="add(map.rooms, { color: '#1a34bd', width: 10, height: 10 })" />
    <button class="map__add circle"
      @click="add(map.rooms, { type: 'circle', color: '#1a34bd', width: 10, height: 10 })" />
    <button @click="undo">↺</button>
    <button @click="isUpdated = false; save(`maps/${$route.params.name}/save`, map)">
      <img src="/save.png" alt="Save">
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue';
import { useRoute } from 'vue-router';
import type { Room, MapEl, GameMap } from '@/../types.js';
import { save } from '@/global.js';
import DraggableRoom from '@/components/maps/DraggableRoom.vue';
import MapItem from '@/components/maps/MapItem.vue';
import SettingsInput from '@/components/settings/SettingsInput.vue';

const route = useRoute();

const ID = Symbol('id');
let historyI = 0;
const editor = ref(null);
const isUpdated = ref(false);
const showPanel = ref(false);
const curMt = ref(null);

const map = reactive({} as Omit<GameMap, 'tasksGroups'> &
  { tasksGroups: { common: MapEl[][], long: MapEl[][], short: MapEl[][], visual: MapEl[][] } });
const history = reactive([]);

(async () => {
  const res = await fetch('http://localhost:3000/maps/' + route.params.name).then(r => r.json());
  res.rooms.forEach((r: Room) => r[ID] = window.crypto.getRandomValues(new Uint32Array(1))[0]);
  for (const group in res.tasksGroups)
    for (const mt of res.tasksGroups[group])
      mt.forEach((t: MapEl) => t[ID] = window.crypto.getRandomValues(new Uint32Array(1))[0]);
  res.sabs.forEach((s: MapEl) => s[ID] = window.crypto.getRandomValues(new Uint32Array(1))[0]);
  res.objects.forEach((o: MapEl) => o[ID] = window.crypto.getRandomValues(new Uint32Array(1))[0]);
  Object.assign(map, res);

  watch(map, () => isUpdated.value = true);
})();

function add(arr: any[], data: object = {}) {
  arr.push({ ...data, name: 'noname', top: 1, left: 1, [ID]: window.crypto.getRandomValues(new Uint32Array(1))[0] });
}

function saveHistory(item: object, editedProps: string[]) {
  history.splice(historyI, history.length - historyI);
  history.push({ item, props: Object.fromEntries(editedProps.map(p => [p, item[p]])) });
  historyI = history.length;
}

function delTask(group: string, multiTaskIdx: number, taskIdx: number) {
  if (map.tasksGroups[group][multiTaskIdx].length > 1)
    map.tasksGroups[group][multiTaskIdx].splice(taskIdx, 1);
  else
    map.tasksGroups[group].splice(multiTaskIdx, 1);
}

function editTaskTimeout(curTask: MapEl, newVal: number) {
  if (newVal < 1)
    delete curTask.timeout;
  else
    curTask.timeout = newVal;
}

function undo() {
  if (historyI > 0) {
    historyI -= 1;
    for (const prop in history[historyI].props)
      history[historyI].item[prop] = history[historyI].props[prop];
    if (historyI < 1)
      isUpdated.value = false;
  }
}

</script>

<style scoped lang="scss">

.map {
  &__name {
    flex: 0 1 90%;
  }
  &__editor {
    flex: 1 1 auto;
    position: relative;
    border: 2px solid #98fb98;
  }
  &__room-name {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    white-space: nowrap;
  }
  &__task-info {
    text-transform: capitalize;
  }
  &__add-task {
    font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
    font-size: calc(20em / 16);
  }
  &__btns {
    justify-content: center;
    align-items: center;
    font-size: calc(48em / 30);
    & img {
      display: block;
      max-width: calc(30em / 25);
    }
  }
  &__tasks {
    position: relative;
    font-weight: 900;
  }
  &__panel {
    & > *:not(:last-child) {
      margin-bottom: calc(10em / 20);
    }
  }
  &__add {
    border: 2px solid #fff;
    padding: calc(15em / 48);
  }
}

</style>
