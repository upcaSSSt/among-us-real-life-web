<template>
  <section :class="['account', { active: isActive }]">
    <img class="_ibg" src="/account.webp" alt="Account">
    <button class="account__open" @click="isActive = !isActive">
      Account
    </button>
    <div class="account__amogus">
      <AmogusBody sprite="body" color="#d71e22" />
    </div>
    <div class="account__text">
      <form class="account__item" ref="name"
          @submit.prevent="save('profile/edit', { key: 'name', val: profile.me.name })">
        <h4 class="account__title account__title_uppercase">Username</h4>
        <input
          class="account__name"
          required
          v-model.lazy="profile.me.name"
          @change="name.submit()"
        >
      </form>
      <div class="account__row row">
        <div class="account__item">
          <h4 class="account__title">Height</h4>
          <p>3'6</p>
        </div>
        <div class="account__item">
          <h4 class="account__title">Weight</h4>
          <p>92lbs</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import { profile, save } from '../global.js';
import AmogusBody from './AmogusBody.vue';

const isActive = ref(false);
const name = useTemplateRef('name');

</script>

<style lang="scss">

.account {
  position: fixed;
  z-index: 30;
  top: 30%;
  right: 0;
  display: flex;
  gap: calc(15em / 30);
  align-items: center;
  /*width: 36.3282%;*/
  border-radius: calc(20em / 30);
  border: calc(5em / 30) solid #fefefe;
  padding: 1em;
  padding-right: 3em;
  transform: translateX(100%);
  transition: transform .7s ease;
  &.active {
    transform: translateX(0);
  }
  & ._ibg {
    border-radius: 20px;
  }
  &__open {
    position: absolute;
    top: 0;
    left: 0;
    transform: translateX(-100%) rotate(90deg);
  }
  &__amogus {
    border-radius: calc(10em / 30);
    background-color: #cbcbcb;
    padding: calc(16em / 30);
  }
  &__text > *:not(:last-child) {
    margin-bottom: calc(10em / 30);
  }
  &__title {
    color: #dedede;
    &_uppercase {
      text-transform: uppercase;
    }
  }
  &__name {
    width: 6em;
    background-color: transparent;
  }
}

</style>
