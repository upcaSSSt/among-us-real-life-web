<template>
  <div class="settings-bar__settings settings-bar__section">
    <template v-for="(secondRoles, mainRole) in roles" :key="mainRole">
      <div class="settings-bar__roles-row row">
        <img :src="`/${mainRole}.webp`" alt="Role">
        <h3>{{ mainRole }}</h3>
      </div>
      <div v-for="(role, i) in secondRoles" :key="role.name" class="settings-bar__second-role">
        <div class="settings-bar__field row">
          <h3>{{ role.name }}</h3>
          <SettingsInput :setting="role.n" :delta="1" :active="isHost"
            @update:setting="socket.emit('rolesEdit', mainRole, i, 'n', $event)" />
          <SettingsInput :setting="role.chance" :delta="0.1" :max="1" :active="isHost"
            @update:setting="socket.emit('rolesEdit', mainRole, i, 'chance', $event)" />
        </div>
        <div v-if="role.deltas" class="settings-bar__field row">
          <template v-for="(d, key) in role.deltas" :key="key">
            <div class="settings-bar__roles-row row">
              <h4>{{ role.names[key] }}:</h4>
              <SettingsInput
                :setting="role[key]"
                :delta="d"
                :max="Number.isInteger(d) ? Infinity : 1"
                :active="isHost"
                @update:setting="socket.emit('rolesEdit', mainRole, i, key, $event)"
              />
            </div>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue';
import type { Roles } from '@/../types.js';
import { isHost, socket } from '@/global.js';

const roles = inject<Roles>('roles');
</script>

<style scoped lang="scss">

.settings-bar {
  &__second-role:not(:last-of-type) {
    margin-bottom: .5em;
  }
  &__field:last-of-type {
    margin-bottom: 0;
  }
  &__roles-row {
    gap: .2em;
    align-items: center;
    font-size: calc(22em / 30);
  }
}

</style>
