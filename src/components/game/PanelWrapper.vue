<template>
  <section class="panel-wrapper">
    <section v-show="show" class="panel-wrapper__panel panel above">
      <template v-for="(a, id) in rawAmoguses" :key="id">
        <button v-if="filterBy(a)" @click="iconClick(id)">
          <AmogusBody sprite="icon" :color="a.color" />
          <p>
            {{ a.name }}
          </p>
        </button>
      </template>
    </section>
    <TextBtn
      :img-name="imgName"
      :text="setting.gameVal"
      :active="setting.isActive"
      @text-btn-click="open"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, toRef, toRaw, onBeforeUnmount } from 'vue';
import type { Amogus } from '@/../types.js';
import { amoguses, socket } from '@/global.js';
import AmogusBody from '@/components/AmogusBody.vue';
import TextBtn from '@/components/TextBtn.vue';
import Timer from '@/timer.js';

const props = defineProps({
  color: String,
  filterBy: Function,
  imgName: {
    type: String,
    default: 'kill',
  },
  setting: {
    type: Object,
    default: reactive({ val: 0, gameVal: '', isActive: true }),
  },
  onRestart: {
    type: Function,
    default: (deadId: string) => socket.emit('sheriffKill', deadId),
  },
});

const show = ref(false);
let rawAmoguses: Record<string, Amogus> = {};
const timer = new Timer(toRef(props.setting, 'gameVal'));
timer.onEnd = () => {
  props.setting.gameVal = '';
  props.setting.isActive = true;
};

function iconClick(id: string) {
  show.value = false;
  props.setting.isActive = false;
  timer.restart(props.setting.val);
  props.onRestart(id);
}

function open() {
  if (show.value) {
    props.setting.isActive = false;
    timer.restart(100);
  }
  else
    rawAmoguses = toRaw(amoguses);
  show.value = !show.value;
}

onBeforeUnmount(() => timer.stop());

</script>

<style scoped lang="scss">

.panel-wrapper {
  position: relative;
  &__panel {
    display: inline-grid;
    width: fit-content;
    grid-template-columns: repeat(3, fit-content(100%));
    gap: calc(20em / 18) calc(40em / 18);
    max-height: 300px;
    border-color: v-bind(color);
  }
}

</style>
