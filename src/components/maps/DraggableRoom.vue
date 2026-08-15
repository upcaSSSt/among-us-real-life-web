<template>
  <MapItem
    ref="room"
    v-model="item"
    :style="{ width: item.width + '%', height: item.height + '%', backgroundColor: item.color }"
    @del="$emit('del')"
    @start="$emit('start', $event)"
  >
    <button
      class="room__btn"
      @pointerdown.stop="start('width')"
      @pointermove.stop="resize($event, 'Width', $event.clientX, 'Left')"
      @pointerup.stop="isDown = false"
    />
    <button
      class="room__btn room__btn_bottom"
      @pointerdown.stop="start('height')"
      @pointermove.stop="resize($event, 'Height', $event.clientY, 'Top')"
      @pointerup.stop="isDown = false"
    />
    <slot />
  </MapItem>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Room } from '@/../types.js';
import { percent } from '@/../utils.js';
import MapItem from '@/components/maps/MapItem.vue';

const room = ref(null);
const isDown = ref(false);
const item = defineModel<Room>();
const emit = defineEmits(['del', 'start']);

function start(prop: string) {
  isDown.value = true;
  emit('start', [prop]);
}

function resize(e: PointerEvent, side: string, axis: number, offset: string) {
  e.target.setPointerCapture(e.pointerId);
  if (isDown.value)
    item.value[side.toLowerCase()] = percent(axis - room.value.$el['offset' + offset] -
      room.value.$el.parentNode['offset' + offset], room.value.$el.parentNode['offset' + side]);
}
</script>

<style scoped lang="scss">

.room {
  &__btn {
    position: absolute;
    top: 0;
    right: 0;
    width: 5px;
    height: 100%;
    cursor: col-resize;
    &_bottom {
      top: unset;
      bottom: 0;
      width: 100%;
      height: 5px;
      cursor: row-resize;
    }
  }
}

</style>
