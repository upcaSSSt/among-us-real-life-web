<template>
  <div v-show="show" class="btns">
    <button v-if="lawyerAbility" class="btns__btn btns__btn_cyan" @click.stop="lawyerAbility = false; send('protect')">
      ✟
    </button>
    <button v-if="notVoted" class="btns__btn" @click.stop="notVoted = false; send('vote')">
      ✓
    </button>
    <button v-if="notVoted" class="btns__btn btns__btn_red" @click.stop="show = false">
      X
    </button>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue';

const notVoted = inject('notVoted');
const lawyerAbility = inject('lawyerAbility');
const show = defineModel();

const emit = defineEmits(['confirm']);

function send(event: string) {
  show.value = false;
  emit('confirm', event);
}

</script>

<style scoped lang="scss">

.btns {
  position: absolute;
  transform: translateY(-50%);
  display: inline-flex;
  gap: calc(10em / 25);
  font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
  &__btn {
    font-weight: 900;
    border-radius: calc(10em / 25);
    background-color: #0f0;
    padding: calc(15em / 25);
    &_cyan {
      background-color: #89fafa;
    }
    &_red {
      background-color: #f00;
    }
  }
}

</style>
