<template>
  <button
    :class="['voting-card', 'row', { 'voting-card_blue': lawyerAbility }, { dead: amogus.status }]"
    @click="showBtns = true"
  >
    <img v-show="amogus.isVoted" class="voting-card__status" src="/voted.webp" alt="Voted">
    <img
      v-if="amogus === amoguses[reporterId]"
      class="voting-card__status voting-card__status_right"
      src="/megaphone.webp"
      alt="Reported"
    >
    <AmogusBody class="voting-card__amogus" sprite="icon" :color="amogus.color">
      <img v-if="amogus.status" class="voting-card__x" src="/x.webp" alt="X">
    </AmogusBody>
    <div class="voting-card__body" :style="{ color: amogus.isImpostor ? '#d51414' : '#e4eef7' }">
      <h4 class="voting-card__name">{{ amogus.name }}</h4>
      <p v-if="showColorsNames" class="voting-card__color-name">{{ amogus.colorName }}</p>
      <slot />
    </div>
    <ConfirmBtns
      v-if="amoguses[profile.me.id]?.status === Status.Alive && !amogus.status"
      v-model="showBtns"
      :style="{ top: '50%', right: '5px' }"
      @confirm="emit('confirm', $event)"
    />
  </button>
</template>

<script lang="ts">
import { profile, socket } from '@/global.js';

let reporterId: string;
socket.on('report', (senderId: string) => reporterId = senderId);
</script>

<script setup lang="ts">
import { ref, inject } from 'vue';
import { Status } from '@/../types.js';
import { amoguses } from '@/global.js';
import AmogusBody from '@/components/AmogusBody.vue';
import ConfirmBtns from './ConfirmBtns.vue';

defineProps({
  amogus: Object,
});

const showBtns = ref(false);
const showColorsNames = inject('showColorsNames');
const lawyerAbility = inject('lawyerAbility');

const emit = defineEmits(['confirm']);

</script>

<style scoped lang="scss">

.voting-card {
  position: relative;
  flex: 0 1 23%;
  border-radius: 5px;
  box-shadow: 3px 3px 3px #758598;
  background-color: #eaf1f8;
  padding: calc(10em / 18);
  @media (max-width: $tablet) {
    flex-basis: 47%;
  }
  &_blue {
    box-shadow: 3px 3px 3px #89fafa;
  }
  &.dead {
    cursor: default;
    background-color: #959ca3;
  }
  &__amogus {
    align-self: center;
  }
  &__status {
    position: absolute;
    top: 0;
    left: 0;
    transform: translate(-50%, -50%);
    @media(max-width: $tablet) {
      width: calc(27em / 14);
    }
    &_right {
      right: 0;
      left: unset;
      transform: translate(50%, -50%);
    }
  }
  &__x {
    position: absolute;
    z-index: 2;
    top: 0;
    left: 0;
    width: 100%;
  }
  &__body {
    flex: 1 1 auto;
    position: relative;
    font-size: calc(25em / 18);
    -webkit-text-stroke: calc(.8em / 25) #000;
  }
  &__name {
    font-weight: 700;
    margin-bottom: 5px;
  }
  &__color-name {
    font-size: .7rem;
    -webkit-text-stroke-width: .5px;
  }
}

</style>
