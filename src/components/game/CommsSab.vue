<template>
  <section v-show="showFixer" class="comms pop-up">
    <div class="comms__lamps">
      <div class="comms__lamp comms__lamp_green" />
      <div class="comms__lamp" />
    </div>
    <DraggableWrapper
      v-model:top="top"
      v-model:left="left"
      :style="{ width: '30px', height: '30px' }"
      @move="move"
      @drop="drop"
    />
  </section>
  <TextBtn
    v-if="!profile.me.status"
    img-name="comms"
    text="fix"
    @text-btn-click="showFixer = !showFixer"
  />
</template>

<script setup lang="ts">
import { ref, inject, onMounted, type Ref } from 'vue';
import { randInt } from '@/../utils.js';
import { profile, socket } from '@/global.js';
import DraggableWrapper from '@/components/DraggableWrapper.vue';
import TextBtn from '@/components/TextBtn.vue';

const showFixer = ref(false);
const top = ref(50);
const left = ref(50);
const lampColor = ref('gray');
const redLampColor = ref('#f00');
const sabMsg = inject<Ref<string>>('sabMsg');

const fixX = randInt(0, 93);
const fixY = randInt(0, 93);

onMounted(() => {
  sabMsg.value = 'Comms sabotaged';
});

function move(pos: { y: number, x: number }) {
  if ((pos.x > fixX && pos.x < fixX + 7) && (pos.y > fixY && pos.y < fixY + 7))
    if ((pos.x >= fixX + 3 && pos.x <= fixX + 4) && (pos.y >= fixY + 3 && pos.y <= fixY + 4)) {
      console.log('POS', pos.x, fixX + 3, pos.y, fixY + 3);
      lampColor.value = 'green';
      redLampColor.value = 'gray';
    }
    else {
      lampColor.value = '#90ee90';
      redLampColor.value = 'red';
    }
  else
    lampColor.value = 'gray';
}

function drop() {
  console.log('DROP', left.value, fixX + 3, top.value, fixY + 3);
  if ((left.value >= fixX + 3 && left.value <= fixX + 4) && (top.value >= fixY + 3 && top.value <= fixY + 4)) {
    top.value = 50;
    left.value = 50;
    lampColor.value = 'gray';

    socket.emit('fix');
  }
}

</script>

<style scoped lang="scss">

.comms {
  border: 3px solid #fff;
  width: 300px;
  height: 300px;
  &__lamps {
    position: absolute;
    top: -10%;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 20px;
  }
  &__lamp {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: v-bind(redLampColor);
    &_green {
      background-color: v-bind(lampColor);
    }
  }
  & .draggable {
    border-radius: 50%;
    background-color: #f00;
  }
}

</style>
