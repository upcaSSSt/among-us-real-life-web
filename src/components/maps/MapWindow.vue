<template>
  <section class="map pop-up">
    <div
      v-for="(r, i) in map.rooms"
      :key="i"
      :class="['room', r.type]"
      :style="{
        backgroundColor: r.color + '99',
        top: r.top + '%',
        left: r.left + '%',
        width: r.width + '%',
        height: r.height + '%',
      }"
    >
      <h3 class="map__room-name">{{ r.name }}</h3>
    </div>
    <template v-for="(g, name) in map.tasksGroups" :key="name">
      <template v-for="(mt, i) in g" :key="i">
        <span
          v-for="(t, i) in mt.tasks"
          :key="i"
          v-show="curSab !== 'CommsSab'"
          class="task room circle"
          :class="{ 'completed': i < Math.trunc(mt.nCompleted), 'next': i > mt.nCompleted }"
          :title="t.name"
          :style="{ top: t.top + '%', left: t.left + '%' }"
        >
          !
        </span>
      </template>
    </template>
    <img v-for="(s, i) in map.sabs" :key="i" class="room sab" :src="`/${s.type}-sab.webp`" alt="sab"
      :style="{ top: s.top + '%', left: s.left + '%' }">
    <img v-for="(o, i) in map.objects" :key="i" class="room sab" :src="`/${o.type}.webp`" alt="object"
      :style="{ top: o.top + '%', left: o.left + '%' }">
  </section>
</template>

<script setup lang="ts">
import { map, curSab } from '@/global.js';
</script>

<style scoped lang="scss">

.map {
  z-index: 50;
  width: 100%;
  height: 100%;
  border-radius: 5px;
  pointer-events: none;
  &__room-name {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    white-space: nowrap;
  }
  & span {
    pointer-events: auto;
  }
}


</style>
