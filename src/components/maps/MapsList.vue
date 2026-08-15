<template>
  <form class="maps__first row" @submit.prevent="add">
    <input class="btn" v-model="newMap">
    <button class="btn">Add</button>
  </form>
  <div class="row" v-for="(name, i) in mapsNames" :key="name">
    <router-link :to="{ name: 'map', params: { name } }">
      {{ name }}
    </router-link>
    <button><img src="/del.webp" alt="del" @click="del(i)"></button>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';

const newMap = ref('');
const mapsNames = reactive([]);

(async () => {
  const res = await fetch('http://localhost:3000/maps');
  mapsNames.push(...await res.json());
})();

async function add() {
  if (!newMap.value) return;
  await fetch(`http://localhost:3000/maps/${newMap.value}/save`, {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      rooms: [],
      tasksGroups: { common: [], long: [], short: [], visual: [] },
      sabs: [],
      objects: [],
    }),
  });
  mapsNames.push(newMap.value);
  newMap.value = '';
}

async function del(i: number) {
  if (window.confirm('Delete?')) {
    await fetch(`http://localhost:3000/maps/${mapsNames[i]}/del`, {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    mapsNames.splice(i, 1);
  }
}

</script>

<style scoped lang="scss">

.maps__first {
  margin-bottom: calc(10em / 30);
}

</style>
