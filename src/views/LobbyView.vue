<template>
  <section class="lobby">
    <SettingsBar v-show="settingsBarTab" v-model:settings-bar-tab="settingsBarTab" />
    <div class="lobby__container">
      <div class="lobby__top">
        <div class="lobby__settings">
          <p>Appearance: The Skeld</p>
          <p>Map&colon; {{ mapName }}</p>
          <p v-for="setting in settings" :key="setting.title">
            {{ setting.title }}: {{ setting.msg }}
          </p>
        </div>
        <div class="lobby__players row">
          <button v-for="(amogus, id) in amoguses"
            :key="id"
            :class="['lobby__card', { 'delable shake': isKick && id !== profile.me.id }]"
            @click="isKick && id !== profile.me.id && socket.emit('kick', id, profile.me.name)"
          >
            <AmogusBody sprite="body" :color="amogus.color" />
            <p>{{ amogus.name }}</p>
          </button>
        </div>
      </div>

      <button v-if="isHost" class="lobby__kick" @click="isKick = !isKick">
        <img src="/kick.webp" alt="Kick">
      </button>

      <div class="lobby__bottom">
        <TextBtn v-if="isHost" img-name="customize" text="customize" @text-btn-click="settingsBarTab = 'SettingsTab'" />
        <button v-if="isHost" class="lobby__bot" @click="socket.emit('joinBot')">
          + Bot
        </button>
        <div class="lobby__code">
          Code: {{ code }}
        </div>
        <TextBtn
          v-if="isHost"
          img-name="start"
          text="start"
          @text-btn-click="socket.emit('start')"
        />
        <div :class="['lobby__n', { shake: shakeNAmoguses }]" @animationend="shakeNAmoguses = false">
          {{ nAmoguses }} / {{ profile.colors.size }}
        </div>
        <TextBtn img-name="wardrobe" text="wardrobe" @text-btn-click="settingsBarTab = 'ColorsTab'" />
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { ref, reactive, computed, provide } from 'vue';
import router from '@/router/index.js';
import { Status } from '@/../types.js';
import type { Entry, Amogus, Setting, Role, Roles, MultiTask, TasksGroups, GameMap } from '@/../types.js';
import { mapObj } from '@/../utils.js';
import { code, isHost, nAmoguses, profile, amoguses, settings, map, secondRole, socket } from '@/global.js';
import SettingsBar from '@/components/settings/SettingsBar.vue';
import AmogusBody from '@/components/AmogusBody.vue';
import TextBtn from '@/components/TextBtn.vue';

const shakeNAmoguses = ref(false);
const mapName = ref('11 floor');
const nImpostors = ref(0);
const tasksGroups = {} as TasksGroups;

const roles = reactive<Roles>({
  imps: [{ name: 'shooter', description: 'Kill at any distance' }],
  crews: [
    { name :'scientist', description: 'Access vitals at any time', component: 'VitalsWindow', imgName: 'scientist-',
      names: { dur: 'duration', cd: 'cooldown' }, deltas: { dur: 5, cd: 5 } },
    { name: 'engineer', description: 'Can use vents', n: 0, chance: 0, component: 'DoubleCd', imgName: 'engineer-vent',
      timerEnder: 'onEnd', names: { dur: 'duration', cd: 'cooldown' }, deltas: { dur: 5, cd: 5 } },
    { name: 'sheriff', description: 'Shoot the impostor', component: 'PanelWrapper', imgName: 'sheriff-kill',
      color: '#ffcb00', names: { val: 'cooldown' }, deltas: { val: 5 },
      filterBy: (a: Amogus) => !a.status && a.color !== amoguses[profile.me.id].color },
    { name: 'lawyer', description: 'Protect crews from ejecting', component: 'LawyerSetter', names:
      { ultChance: 'ult chance', nUlts: 'ults amount', protection: 'protection' },
      deltas: { ultChance: 0.1, nUlts: 1, protection: 0.1 } },
  ],
});

socket.on('init', (rSettings: object = {}, rRoles: Partial<Roles> = {}) => {
  for (const mainRole in roles)
    roles[mainRole].forEach((r: Role, i: number) => Object.assign(r, rRoles[mainRole][i]));
  for (const name in rSettings)
    settings[name].val = rSettings[name];
});

socket.on('host', (newCode: string) => {
  code.value = newCode;
  socket.auth = {
    settings: mapObj(settings, (s: Setting) => s.val),
    roles: { imps: roles.imps.map((r: Role) => mapObj(r.deltas, (_: number, k: string) => ({ [k]: r[k] }))),
      crews: roles.imps.map((r: Role) => mapObj(r.deltas, (_: number, k: string) => ({ [k]: r[k] }))) },
    colors: Array.from(profile.colors),
    colorsNames: mapObj(amoguses, (a: Amogus, k: string) => +k ? a.colorName : null),
    map,
    id: profile.me.id,
  };
  socket.disconnect();
  socket.io.opts.hostname = 'localhost';
  socket.connect();
  console.log('HERE');
  socket.on('fullRoom', () => shakeNAmoguses.value = true);
});
socket.on('newHost', (newCode: string) => code.value = newCode);

socket.on('nImps', (n: number) => {
  nImpostors.value = n;
  if (nImpostors.value === settings.maxImpostors.val)
    settings.maxImpostors.msg = computed(() => nImpostors.value);
  else
    settings.maxImpostors.msg = computed(() => `${settings.maxImpostors.val} (Limit: ${nImpostors.value})`);
});
socket.on('join', (id: string, newAmogus: Entry) => {
  nAmoguses.value += 1;
  new Audio('/sounds/join.mp3').play();

  profile.colors.get(newAmogus.colorName).isSelected = true;
  amoguses[id] = {
    status: Status.Alive,
    isImpostor: false,
    isVoted: false,
    color: profile.colors.get(newAmogus.colorName).color,
    ...newAmogus,
  };
});

socket.on('mapEdit', (_: GameMap, name = '') => mapName.value = name);
socket.on('rolesEdit', (mainRole: string, i: number, name: string, newVal: number) =>
  roles[mainRole][i][name] = newVal);

socket.on('colorChange', (id: string, newName: string) => {
  profile.colors.get(newName).isSelected = true;
  profile.colors.get(amoguses[id].colorName).isSelected = false;
  amoguses[id].colorName = newName;
  amoguses[id].color = profile.colors.get(newName).color;
});

socket.on('kick', (id: string) => {
  nAmoguses.value -= 1;
  profile.colors.get(amoguses[id].colorName).isSelected = false;
  new Audio('/sounds/leave.mp3').play();
  delete amoguses[id];
});

socket.on('start', (tasks: MultiTask[], roleI: number, impsIds: string[] = null) => {
  if (nAmoguses.value < 4) {
    shakeNAmoguses.value = true;
    return;
  }

  let mainRole = 'Crewmate';
  let color = '#89fafa';
  //rolesProps.sheriff.setting.val = roles.crews[2].cooldown;
  settings.emergencyMeetings.gameVal = settings.emergencyMeetings.val;

  Object.assign(tasksGroups, map.tasksGroups);
  map.tasksGroups = { common: tasks };

  if (impsIds) {
    secondRole.name = 'impostor', secondRole.description = 'Kill and sabotage';
    for (const id of impsIds)
      amoguses[id].isImpostor = true;
    mainRole = 'Impostor';
    color = '#d51414';
    Object.assign(secondRole, roles.imps[roleI]);
  }
  else
    Object.assign(secondRole, roles.crews[roleI]);
  router.push({ name: 'start', params: { nImpostors: nImpostors.value, title: mainRole, color } });
});
socket.on('gameEnd', () => {
  settings.sabCd.isActive = false;
  map.tasksGroups = tasksGroups;
});
</script>

<script setup lang="ts">
const isKick = ref(false);
const settingsBarTab = ref(null);
provide('mapName', mapName);
provide('roles', roles);

if (isHost.value)
  socket.on('fullRoom', () => shakeNAmoguses.value = true);

if (!profile.me.colorName) {
  socket.once('join', (id: string) => {
    profile.me = amoguses[id];
    profile.me.id = id;
  });
  socket.emit('join');
}
</script>

<style scoped lang="scss">

.lobby {
  background-color: #000;
  &__container {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1em;
    min-height: 100vh;
    max-width: none;
    padding: 0 .5em;
    margin: 0;
  }
  &__top {
    display: flex;
    gap: 10%;
    margin: 1.2vw 0 0;
  }
  &__settings {
    font-size: calc(16em / 30);
    white-space: nowrap;
    & p {
      margin: 0 0 calc(5em / 16);
    }
  }
  &__players {
    flex-wrap: wrap;
    align-items: start;
    max-height: 50vh;
    overflow-y: auto;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  &__card {
    border-radius: calc(15em / 30);
    border: calc(3em / 30) solid #fefefe;
    padding: .5em;
  }
  &__kick {
    max-width: calc(100em / 30);
    & img {
      width: 100%;
    }
  }
  &__bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 0 .5vw;
  }
}

.shake {
  animation: shake .1s 5 linear;
}
@keyframes shake {
  50% {
    transform: translateX(5px);
  }
  to {
    transform: translateX(-5px);
  }
}

</style>
