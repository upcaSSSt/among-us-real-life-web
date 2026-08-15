<template>
  <div class="settings-bar__settings settings-bar__section">
    <div class="settings-bar__field row">
      <h4>Map:</h4>
      <SettingsSwitch
        :setting="mapName"
        :vals="mapsNames"
        @update:setting="(newVal: string) => socket.emit('mapEdit', newVal)"
      />
    </div>
    <div v-for="(s, name) in settings" :key="s.title" class="settings-bar__field row">
      <h4>{{ s.title }}:</h4>
      <component
        :is="s.component"
        v-bind="{ setting: s.val, delta: s.delta, vals: s.vals }"
        @update:setting="(newVal: boolean|number|string) => socket.emit('settingsEdit', name, newVal)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, type Ref } from 'vue';
import { settings, socket } from '@/global.js';
import SettingsSwitch from './SettingsSwitch.vue';

const mapName = inject<Ref<string>>('mapName');
const mapsNames = inject<Ref<string[]>>('mapsNames');
</script>

<style scoped lang="scss">
</style>

