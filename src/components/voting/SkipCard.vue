<template>
  <button class="skip" @click="showBtns = !showBtns">
    Skip vote
    <ConfirmBtns
      v-if="amoguses[profile.me.id]?.status === Status.Alive"
      v-model="showBtns"
      :style="{ top: '0', right: '-100%' }"
      @confirm="emit('confirm', $event)"
    />
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Status } from '@/../types.js';
import { profile, amoguses } from '@/global.js';
import ConfirmBtns from './ConfirmBtns.vue';

const showBtns = ref(false);
const emit = defineEmits(['confirm']);

</script>

<style scoped lang="scss">

.skip {
  position: relative;
  font-size: calc(16em / 18);
  text-transform: uppercase;
  letter-spacing: 2px;
}

</style>
