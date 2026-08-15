<template>
  <section class="task-bar">
    <div class="task-bar__body">
      <p>
        total tasks completed
      </p>
      <div v-show="curSab !== 'CommsSab'" class="task-bar__progress" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { inject, type Ref } from 'vue';
import { curSab, socket } from '@/global.js';

const progress = inject<Ref<string>>('progress');
socket.on('taskBarUpdate', (newProgress: number) => progress.value = newProgress + '%');

</script>

<style scoped lang="scss">

.task-bar {
  width: 50vw;
  outline: calc(5em / 18) solid #000;
  border: calc(5em / 18) solid #acbcbc;
  &__body {
    position: relative;
    text-transform: uppercase;
    border: calc(4em / 18) solid #333;
    background-color: #2e402e;
    padding: 0.56em;
  }
  & p {
    position: relative;
    z-index: 2;
  }
  &__progress {
    position: absolute;
    top: 0;
    left: 0;
    width: v-bind(progress);
    height: 100%;
    background-color: #44d844;
    transition: width 1s ease;
  }
}

</style>
