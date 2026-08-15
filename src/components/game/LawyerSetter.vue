<template>
  <span />
</template>

<script setup lang="ts">
import { inject } from 'vue';
import { socket } from '@/global.js';

const props = defineProps({
  ultChance: Number,
  nUlts: Number,
  protection: Number,
});

const lawyerAbility = inject('lawyerAbility');
const secondRole = inject('secondRole');

socket.on('report', () => {
  if (props.nUlts > 0 && Math.random() < props.ultChance) {
    lawyerAbility.value = true;
    secondRole.nUlts -= 1;
  }
});

socket.on('proceeding', () => lawyerAbility.value = false);

</script>

<style scoped lang="scss">
  span {
    display: none;
  }
</style>
