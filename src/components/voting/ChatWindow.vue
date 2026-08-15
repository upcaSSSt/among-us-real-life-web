<template>
  <section class="chat">
    <div class="chat__msgs">
      <MsgBox v-for="(msg, i) in msgs" :key="i" :msg="msg" />
    </div>
    <form class="chat__bottom" @submit.prevent="send">
      <input v-model="text" type="text" placeholder="Message...">
      <button type="submit">
        <img class="voting__chat-icon" src="/send.webp" alt="Send">
      </button>
    </form>
  </section>
</template>

<script lang="ts">
import { ref, reactive } from 'vue';
import { amoguses, socket } from '@/global.js';

const msgs: { name: string, colorName: string, color: string, text: string, bg: string }[] = reactive([]);
socket.on('msg', (name: string, text: string, senderId = null) =>
  msgs.push({
    name,
    text,
    ...(amoguses[senderId] ? {
      colorName: amoguses[senderId].colorName,
      color: amoguses[senderId].color,
      bg: amoguses[senderId].status ? '#b5b8be' : '#fff' } :
      { colorName: 'observer', color: '#fcad0c', bg: '#b5b8be' }),
  }));
</script>

<script setup lang="ts">
import MsgBox from './MsgBox.vue';

const text = ref('');

function send() {
  socket.emit('msg', text.value);
  text.value = '';
}

</script>

<style scoped lang="scss">

.chat {
  position: absolute;
  z-index: 10;
  top: 2.5%;
  left: 1%;
  width: 90%;
  height: 95%;
  display: flex;
  flex-direction: column;
  gap: calc(10em / 18);
  border-radius: 10px;
  border: 2px solid #252b31;
  background-color: #abb6c5cc;
  padding: calc(10em / 18);
  &__msgs {
    flex: 1 1 auto;
    overflow-y: auto;
    & > *:not(:last-child) {
      margin-bottom: calc(10em / 18);
    }
  }
  &__bottom {
    display: flex;
    gap: calc(10em / 18);
    & input {
      flex: 1 1 auto;
      border-radius: 5px;
      padding: calc(10em / 18);
      color: #000;
    }
  }
}

</style>
