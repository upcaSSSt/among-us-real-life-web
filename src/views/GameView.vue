<template>
  <SpaceBg class="game">
    <div class="game__container">
      <RedNotice />
      <VotingWindow />
      <MapWindow v-show="showSabWindow" class="game__sab-map" />
      <EmergencyBtn v-if="profile.me.id" v-show="showEmergency" />
      <aside class="game__side">
        <TaskBar v-if="settings.taskBarUpdates.val !== 'Never'" />
        <TaskPanel />
        <div><SabPanel v-if="profile.me.isImpostor" /></div>
      </aside>
      <div class="game__btns">
        <component :is="curSab" />
        <component
          v-if="!profile.me.status"
          :is="secondRole.component"
          v-bind="{ ...secondRole }"
          :setting="reactive({ val: secondRole.val, gameVal: '', isActive: true })"
          @ult-start="(t: Timer) => t.start()"
        />
        <VitalsWindow :cd="0" />
        <TextBtn
          v-if="profile.me.status === Status.Alive"
          img-name="emergency"
          text="emergency"
          @text-btn-click="showEmergency = !showEmergency"
        />
        <PanelWrapper
          v-if="profile.me.isImpostor && !profile.me.status"
          color="#d51414"
          :setting="settings.killCd"
          :filter-by="(a: Amogus) => !a.status && !a.isImpostor"
          :on-restart="(deadId: string) => socket.emit('kill', deadId)"
        />
        <TextBtn
          v-if="profile.me.isImpostor"
          img-name="sabotage"
          text="sabotage"
          @text-btn-click="showSabWindow = !showSabWindow"
        />
        <PanelWrapper
          v-if="profile.me.status === Status.Alive"
          color="#3f5749"
          img-name="report"
          :filter-by="(a: Amogus) => a.status === Status.Dead"
          :on-restart="(deadId: string) => socket.emit('report', 'reported', amoguses[deadId].color,
            'Dead body reported')"
        />
      </div>
    </div>
  </SpaceBg>
</template>

<script lang="ts">
import { ref, reactive, provide } from 'vue';
import { Status, type Amogus } from '@/../types.js';
import { profile, amoguses, secondRole, curSab, settings, socket } from '@/global.js';
import type Timer from '@/timer.js';
import SpaceBg from '@/components/SpaceBg.vue';
import RedNotice from '@/components/game/RedNotice.vue';
import VotingWindow from '@/components/voting/VotingWindow.vue';
import MapWindow from '@/components/maps/MapWindow.vue';
import VitalsWindow from '@/components/game/VitalsWindow.vue';
import EmergencyBtn from '@/components/game/EmergencyBtn.vue';
import TaskBar from '@/components/game/TaskBar.vue';
import TaskPanel from '@/components/game/TaskPanel.vue';
import SabPanel from '@/components/game/SabPanel.vue';
import TextBtn from '@/components/TextBtn.vue';

const sabMsg = ref('');

socket.on('kill', (deadId: string, status = Status.Dead) => amoguses[deadId].status = status);
socket.on('report', (senderId: string, sprite: string) => {
  if (senderId === profile.me.id)
    new Audio(`/sounds/${sprite}.mp3`).play();
});
socket.on('sab', (type: string) => curSab.value = type + 'Sab');
socket.on('fix', () => {
  curSab.value = null;
  sabMsg.value = '';
});
</script>

<script setup lang="ts">
const showEmergency = ref(false);
const showSabWindow = ref(false);
const lawyerAbility = ref(false);

provide('sabMsg', sabMsg);
provide('lawyerAbility', lawyerAbility);

socket.emit('gameView');
</script>

<style scoped lang="scss">

.game {
  &__sab-map {
    font-size: calc(16em / 9.6);
    & *:not(.task, .sab) {
      filter: hue-rotate(130deg);
    }
  }
  &__container {
    display: grid;
    place-items: end;
    min-height: 100vh;
    font-size: 1.125rem;
    padding-right: calc(100em / 18);
    @media (max-width: $tablet) {
      font-size: 0.875rem;
    }
    @media (max-width: $mobileSmall) {
      font-size: calc(10rem / 16);
    }
  }
  &__side {
    position: fixed;
    top: 10px;
    left: 10px;
    & > *:not(:first-child) {
      margin: 1.67em 0 0;
    }
  }
  &__btns {
    display: flex;
    align-items: center;
    gap: calc(25em / 18);
  }
}

</style>
