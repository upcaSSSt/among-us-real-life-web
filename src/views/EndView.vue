<template>
  <section class="end">
    <AmogusPyramid
      :title="impsWin === profile.me.isImpostor ? 'Victory' : 'Defeat'"
      :n="impsWin ? impsIds.length : nAmoguses - impsIds.length"
      :sound="impsWin ? 'imp-win' : 'crew-win'"
      :filter="(a: Amogus) => a.isImpostor === impsWin"
      delay="1s"
    />
    <TextBtn class="end__btn" img-name="quit" text="quit" @text-btn-click="socket.disconnect()" />
    <TextBtn
      class="end__btn end__btn_right"
      img-name="again"
      text="play again"
      @text-btn-click="$router.push('/lobby')"
    />
  </section>
</template>

<script setup lang="ts">
import { onBeforeRouteLeave } from 'vue-router';
import { Status, type Amogus } from '@/../types.js';
import { nAmoguses, profile, amoguses, socket } from '../global.js';
import AmogusPyramid from '@/components/AmogusPyramid.vue';
import TextBtn from '@/components/TextBtn.vue';

const props = defineProps<{
  color: string,
  impsIds: string[],
}>();

const impsWin = props.color === '#d51414';
console.log('END', impsWin, profile.me.isImpostor);
for (const id of props.impsIds)
  amoguses[id].isImpostor = true;

onBeforeRouteLeave(() => {
  for (const id in amoguses) {
    amoguses[id].status = Status.Alive;
    amoguses[id].isImpostor = false;
  }
});
</script>

<style scoped lang="scss">

.end {
  min-height: 100vh;
  background-color: #000;
  &__btn {
    position: fixed;
    bottom: 2vh;
    left: 2vw;
    &_right {
      left: unset;
      right: 2vw;
    }
  }
}
p {
  color: v-bind(color);
}

</style>
