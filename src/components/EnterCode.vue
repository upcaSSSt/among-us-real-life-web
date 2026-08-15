<template>
  <form
    class="enter-code black-window pop-up"
    v-show="show && !joinMsg"
    @submit.prevent="join"
  >
    <button class="close-btn" type="button" @click="show = false">X</button>
    <h2 class="enter-code__title">
      Enter code
    </h2>
    <input
      ref="input"
      class="btn"
      type="text"
      placeholder="Enter Code"
      v-model="code"
    >
    <button class="btn" type="submit" :disabled="isFetch">✓</button>
  </form>
</template>

<script lang="ts">
import { joinMsg, code, nAmoguses, profile, amoguses, socket } from '@/global.js';

socket.on('connect_error', (err: Error) => {
  if (err.data)
    joinMsg.value = 'The room you trying to join is full';
  else
    joinMsg.value = 'Could not find the game you\'re looking for';
});
</script>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue';
import router from '@/router/index.js';
import { Status } from '@/../types.js';

const input = ref(null);
const isFetch = ref(false);
const show = defineModel();

watch(show, () => nextTick().then(() => input.value.focus()));
watch(joinMsg, () => show.value = false);

async function join() {
  isFetch.value = true;
  socket.once('colorsEdit', (_, route: string, rAmoguses: object) => {
    for (const id in rAmoguses) {
      amoguses[id] = {
        status: rAmoguses[id].status ?? Status.Alive,
        isImpostor: rAmoguses[id].isImpostor ?? false,
        isVoted: false,
        name: rAmoguses[id].name,
        color: profile.colors.get(rAmoguses[id].colorName).color,
        colorName: rAmoguses[id].colorName,
      };
      nAmoguses.value += 1;
    }
    router.push(route);
  });
  socket.auth = { name: profile.me.name };
  socket.io.opts.hostname = code.value;
  socket.connect();
  isFetch.value = false;
}
</script>

<style scoped lang="scss">

.enter-code {
  display: grid;
  grid-template: auto auto / auto auto;
  gap: 5px;
  &__title {
    grid-column: 1 / -1;
    font-size: calc(48em / 30);
    font-weight: 700;
    text-transform: uppercase;
  }
  & button[type="submit"]:disabled {
    cursor: not-allowed;
    filter: opacity(.5);
  }
}

</style>
