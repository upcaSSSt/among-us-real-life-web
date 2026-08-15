<template>
  <CommonTask
    v-show="curMultiTask?.nCompleted < curMultiTask?.tasks.length"
    @cancel="curMultiTask = null"
    @confirm="complete"
  />
  <section class="task-panel" :class="{ active: show }">
    <button class="task-panel__open" @click="show = !show">
      Tasks
    </button>
    <div class="task-panel__tasks">
      <template v-for="(g, name) in map.tasksGroups" :key="name">
        <button
          v-for="(mt, i) in g"
          :key="i"
          v-show="curSab !== 'CommsSab'"
          class="task-panel__task"
          :class="{ 'task-panel__task_process': mt.nCompleted > 0,
            'task-panel__task_completed': mt.nCompleted >= mt.tasks.length }"
          @click="curMultiTask = mt"
        >
          {{ curTask(mt).name }}
          <span v-if="curTask(mt).timeout">
            ({{ curTask(mt).timeout }}s)
          </span>
          <span v-if="mt.tasks.length > 1">({{ mt.nCompleted }}/{{ mt.tasks.length }})</span>
        </button>
      </template>
    </div>
    <p class="task-panel__msg">
      {{ sabMsg }}
    </p>
  </section>
</template>

<script setup lang="ts">
import { ref, inject, toRef } from 'vue';
import type { MapEl, MultiTask } from '@/../types.js';
import { profile, map, curSab, socket, swap } from '@/global.js';
import Timer from '@/timer.js';
import CommonTask from './CommonTask.vue';

const curMultiTask = ref<MultiTask>(null);
const colorMsg = ref('#d51414');
const show = ref(false);
const sabMsg = inject('sabMsg');

swap(colorMsg, '#ecd51d', 500);

function complete() {
  if (curTask(curMultiTask.value).timeout > 0 && Number.isInteger(curMultiTask.value.nCompleted)) {
    new Timer(toRef(curTask(curMultiTask.value), 'timeout')).start();
    curMultiTask.value.nCompleted += 0.5;
  }
  else if (!curTask(curMultiTask.value).timeout) {
    curMultiTask.value.nCompleted += 1;
    if (curMultiTask.value.nCompleted >= curMultiTask.value.tasks.length && !profile.me.isImpostor)
      socket.emit('taskComplete');
  }
  curMultiTask.value = null;
}

function curTask(mt: MultiTask): MapEl {
  return mt.tasks[Math.trunc(mt.nCompleted % mt.tasks.length)];
}

</script>

<style scoped lang="scss">

.task-panel {
  display: inline-block;
  background-color: #5d5d5d;
  padding: 1.1em;
  transform: translateX(calc(-100% - 10px));
  transition: transform .5s ease;
  &.active {
    transform: translateX(0);
  }
  &__open {
    position: absolute;
    top: 0;
    right: 0;
    background-color: #5d5d5d;
    padding: calc(10em / 18);
    transform: translateX(100%) rotate(90deg);
  }
  &__tasks {
    max-height: 30vh;
    overflow-y: auto;
  }
  &__task {
    display: block;
    margin: 0 0 0.56em;
    &_process {
      color: #ecd51d;
    }
    &_completed {
      color: #449e48;
    }
  }
  &__msg {
    text-transform: capitalize;
    color: v-bind(colorMsg);
  }
}

</style>
