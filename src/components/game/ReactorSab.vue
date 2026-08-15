<template>
  <div class="alert" />
  <button
    v-show="showFixer"
    class="pop-up"
    @pointerdown="$event.target.setPointerCapture($event.pointerId); socket.emit('fix')"
    @pointerup="socket.emit('unfix')"
  >
    <img src="/reactor-fix.webp" alt="reactor-fix" draggable="false">
  </button>
  <TextBtn
    v-if="!profile.me.status"
    class="fix-btn"
    img-name="reactor-fix"
    text="fix"
    @text-btn-click="showFixer = !showFixer"
  />
</template>

<script setup lang="ts">
import { ref, inject, onMounted, onUnmounted, type Ref } from 'vue';
import { profile, settings, socket, swap } from '@/global.js';
import TextBtn from '@/components/TextBtn.vue';

let interval = 0;
let alertInterval: number;
const showFixer = ref(false);
const alertBg = ref('');
const sabMsg = inject<Ref<string>>('sabMsg');

onMounted(() => {
  let secs = settings.reactorTime.val;
  sabMsg.value = `Reactor meltdown in ${secs}`
  alertBg.value = '#d514147f';
  interval = window.setInterval(() => sabMsg.value = `Reactor meltdown in ${secs -= 1}`, 1000);
  alertInterval = swap(alertBg, 'transparent', 1000);
});
onUnmounted(() => {
  window.clearInterval(interval);
  window.clearInterval(alertInterval);
});
</script>

<style scoped lang="scss">

.alert {
  background-color: v-bind(alertBg);
}
.pop-up img {
  width: 80%;
}
.fix-btn :deep(img) {
  width: calc(110em / 25);
}

</style>
