<template>
  <section class="create-game">
    <form class="create-game__container centered" @submit.prevent="createGame">
      <fieldset class="create-game__row">
        <label>
          Impostors:
          <input class="create-game__input btn" type="number" required v-model.number="maxImpostors">
        </label>
        <select class="create-game__maps btn" v-model="mapName">
          <option v-for="name in mapsNames" :key="name">{{ name }}</option>
        </select>
      </fieldset>
      <fieldset class="create-game__row">
        <router-link class="btn" to="/">Cancel</router-link>
        <button class="btn" type="submit">Confirm</button>
      </fieldset>
    </form>
  </section>
</template>

<script setup lang="ts">
import { ref, inject, type Ref } from 'vue';
import { useRouter } from 'vue-router';
import { code, profile, socket } from '@/global.js';

const router = useRouter();

const maxImpostors = ref();
const mapName = ref('');
const mapsNames = inject<Ref<string[]>>('mapsNames');

(async () => {
  mapsNames.value = await fetch('http://localhost:3000/maps').then(r => r.json());
  mapName.value = mapsNames.value[0];
})();

function createGame() {
  socket.io.opts.hostname = 'localhost';
  socket.auth = { maxImpostors: maxImpostors.value, mapName: mapName.value, name: profile.me.name };
  socket.once('host', (newCode: string) => {
    code.value = newCode;
    router.push('/lobby');
  });
  socket.connect();
}

</script>

<style scoped lang="scss">

.create-game {
  font-family: 'Amatic SC';
  background-color: #000;
  &__row {
    display: flex;
    justify-content: space-between;
  }
  &__input {
    width: calc(190em / 30);
  }
  &__maps {
    flex: 0 1 20%;
  }
}

</style>
