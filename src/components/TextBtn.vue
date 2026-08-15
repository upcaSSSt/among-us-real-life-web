<template>
  <button
    class="text-btn"
    :class="{ disabled: !active }"
    v-on="{ click: active ? () => $emit('textBtnClick') : null }"
  >
    <img ref="img" :src="`/${imgName}.webp`" alt="text-btn">
    <p>
      {{ text }}
    </p>
  </button>
</template>

<script setup lang="ts">
import { ref, useTemplateRef, onMounted, onUnmounted } from 'vue';

const fontSize = ref('inherit');
const img = useTemplateRef('img');

const { active = true } = defineProps<{
  imgName: string,
  text: string|number,
  active?: boolean,
}>();

const emit = defineEmits(['textBtnClick']);

onMounted(() => img.value.onload = () => fontSize.value = img.value.offsetWidth / 2.5 + 'px');
onUnmounted(() => console.log('UNMOUNTED'));

</script>

<style scoped lang="scss">

.text-btn {
  position: relative;
  font-size: calc(v-bind(fontSize));
  text-align: center;
  @media (max-width: $tablet) {
    font-size: calc(v-bind(fontSize) - 10px);
    & img {
      width: calc(v-bind(fontSize) + 30px);
    }
  }
  @media (max-width: $mobileSmall) {
    font-size: calc(v-bind(fontSize) / 2.2);
    & img {
      width: calc(v-bind(fontSize) + 10px);
    }
  }
  &.disabled img {
    filter: brightness(50%);
  }
  & p {
    position: relative;
    height: 1.26em;
    font-family: "Amatic SC";
    font-weight: 700;
    text-transform: uppercase;
    margin-top: -1.15em;
  }
}

</style>
