<template>
  <section class="settings-bar pop-up pop-up_resize">
    <button class="close-btn" @click="tab = null">X</button>
    <div class="settings-bar__tabs row">
      <button :class="['settings-bar__tab', { active: tab === 'ColorsTab' }]" @click="tab = 'ColorsTab'">
        Colors
      </button>
      <button v-if="isHost" :class="['settings-bar__tab', { active: tab === 'SettingsTab' }]"
        @click="tab = 'SettingsTab'">
        Game
      </button>
      <button :class="['settings-bar__tab', { active: tab === 'RolesTab' }]" @click="tab = 'RolesTab'">
        Roles
      </button>
    </div>

    <component :is="tab" />
  </section>
</template>

<script setup lang="ts">
import { isHost } from '@/global.js';

const tab = defineModel<string>('settingsBarTab');
document.addEventListener('keyup', e => {if (e.key === 'Escape') tab.value = null});
</script>

<style lang="scss">

.settings-bar {
  width: 800px;
  text-transform: capitalize;
  border-radius: 5px;
  border: 4px solid #3f5749;
  background-color: #a5caab;
  padding: calc(16em / 30);
  &__tabs {
    margin: 0 0 calc(10em / 30);
  }
  &__tab {
    flex: 1 1 0;
    border-radius: 5px;
    background-color: #83a28a;
    padding: calc(5em / 30);
    &.active {
      background-color: #506852;
    }
  }
  &__settings {
    overflow-y: auto;
  }
  &__section {
    height: 55vh;
    border-radius: 5px;
    background-color: #76907a;
    padding: calc(10em / 30);
    @media (max-width: $mobileSmall) {
      height: 28vh;
    }
  }
  &__field {
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    border-radius: 10px;
    background-color: #627c6a;
    padding: calc(5em / 30);
    margin: calc(5em / 30) 0;
  }
}

</style>

