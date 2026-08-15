<template>
  <TextBtn
    :img-name="imgName"
    :text="sec"
    :active="active"
    @text-btn-click="handler"
  />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import Timer from '@/timer.js';
import TextBtn from '@/components/TextBtn.vue';

const props = defineProps({
  imgName: String,
  cd: Number,
  timerEnder: String,
  dur: {
    type: [Number, String],
    default: '',
  },
});
console.log('DOUBLE', props);
const active = ref(false);
const handler = ref(ult);
const emit = defineEmits(['update:sec', 'textBtnClick', 'ultStart']);

const sec = ref(props.cd);
const timer = new Timer(sec);
timer.onEnd = wait;
timer.start();

watch(sec, () => emit('update:sec', sec.value));
watch(() => props.timerEnder, () => timer[props.timerEnder]());

function ult() {
  if (!sec.value)
    sec.value = props.dur;

  handler.value = () => {
    emit('textBtnClick');
    timer[props.timerEnder]();
    handler.value = ult;
  };
  emit('textBtnClick');
  emit('ultStart', timer);
}

function wait() {
  sec.value = '';
  active.value = true;
  handler.value = ult;

  timer.onEnd = () => {
    emit('textBtnClick');
    timer.stop();
    active.value = false;
    timer.onEnd = wait;
    timer.restart(props.cd);
  };
}

</script>

<style scoped lang="scss">

</style>
