<template>
  <div class="settings-bar__section row colors">
    <div class="colors__amogus">
      <form v-if="isHost" class="colors__form row" @submit.prevent="addColor">
        <input placeholder="Name" v-model="name" required>
        <input placeholder="Hex" v-model="color" required>
        <button>+</button>
        <button type="button" @click="isDel = !isDel">
          <img class="colors__del" src="/del.webp" alt="del">
        </button>
      </form>
      <AmogusBody sprite="body" :color="amoguses[profile.me.id]?.color" />
    </div>
    <div class="colors__btns">
      <button
        v-for="[name, c] in profile.colors"
        :key="name"
        class="colors__btn"
        :class="{ selected: c.isSelected, delable: isDel && !c.isSelected }"
        :style="{ backgroundColor: c.color }"
        @click="colorClick(name)"
      />
    </div>
  </div> 
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { isHost, profile, amoguses, socket, save } from '@/global.js';
import AmogusBody from '@/components/AmogusBody.vue';

const name = ref('');
const color = ref('#');
const isDel = ref(false);

async function addColor(e: SubmitEvent) {
  e.preventDefault();
  profile.colors.set(name.value, { color: color.value, isSelected: false });
  e.target.reset();
  await save('profile/edit', { key: 'colors', val: Array.from(profile.colors) });
}
async function colorClick(name: string) {
  if (isDel.value) {
    profile.colors.delete(name);
    await save('profile/edit', { key: 'colors', val: Array.from(profile.colors) });
  }
  else if (!profile.colors.get(name).isSelected)
    socket.emit('colorChange', name);
}

</script>

<style scoped lang="scss">

.colors {
  & >* {
    flex: 1 1 0;
    background-color: #627c6a;
    padding: calc(10em / 30);
  }
  &__amogus {
    display: grid;
    place-items: center;
  }
  &__form {
    place-self: start;
    align-items: center;
    gap: 1.5%;
    font-size: .8em;
    & input {
      width: 30%;
      border-radius: 3px;
      border: 1.5px solid #a5caab;
      background-color: transparent;
      &::placeholder {
        color: #e4f2e6;
      }
    }
    & button {
      padding: 0 .2em;
      &:first-of-type {
        margin-left: auto;
      }
    }
  }
  &__del {
    @media(max-width: $mobile) {
      width: calc(35em / 24);
    }
  }
  &__btns {
    display: flex;
    flex-wrap: wrap;
    gap: 3.5% 8%;
    justify-content: center;
    height: 100%;
    overflow-y: auto;
  }
  &__btn {
    position: relative;
    width: 50px;
    height: 50px;
    border-radius: 10px;
    border: 4px solid #000;
    &.selected {
      filter: brightness(40%);
    }
    @media (max-width: $mobile) {
      width: 40px;
      height: 40px;
    }
    @media (max-width: $mobileSmall) {
      width: 30px;
      height: 30px;
      border-width: 3px;
    }
  }
}

</style>

