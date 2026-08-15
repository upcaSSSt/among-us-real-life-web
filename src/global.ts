import { ref, reactive, computed, type Ref, type ComputedRef } from 'vue';
import { io, type Socket } from 'socket.io-client';
import router from './router/index.js';
import type { Entry, Amogus, Color, Setting, Role, GameMap } from '../types';

interface AmogusSocket extends Socket {
  auth: {
    amoguses?: Record<string, Entry>;
    [key: string]: any;
  };
}

export const joinMsg = ref('');
export const code = ref('192.168.');
export const isHost = ref(false);
export const nAmoguses = ref(0);
export const postEjectRoute = { name: 'game', params: {} };
export const profile = reactive({
  me: { name: await fetch('http://localhost:3000').then(r => r.text()) } as Amogus,
  colors: new Map([['red', { color: '#d71e22', isSelected: true }]]),
});
export const amoguses: Record<string, Amogus> = reactive({});
export const map = reactive({} as GameMap);
export const leaveMsgs = reactive<string[]>([]);
export const secondRole = reactive<Role>({ name: 'crewmate', description: 'Do your tasks' });
export const curSab = ref(null);

export const settings = reactive<Record<string, Setting>>({
  maxImpostors: { title: '# Impostors', val: 2, delta: 1, component: 'SettingsInput' },
  confirmEjects: { title: 'Confirm Ejects', val: false, component: 'SettingsCheck' },
  emergencyMeetings: { title: '# Emergency Meetings', val: 1, delta: 1, component: 'SettingsInput', gameVal: 1 },
  anonymousVotes: { title: 'Anonymous Votes', val: false, component: 'SettingsCheck' },
  emergencyCd: { title: 'Emergency Cooldown', val: 5, delta: 5, isActive: false, component: 'SettingsInput',
    gameVal: 5 },
  discussionTime: { title: 'Discussion Time', val: 5, delta: 15, isActive: false, component: 'SettingsInput',
    gameVal: 5 },
  votingTime: { title: 'Voting Time', val: 10, delta: 15, component: 'SettingsInput' },
  killCd: { title: 'Kill Cooldown', val: 10, delta: 5, isActive: false, component: 'SettingsInput', gameVal: 10 },
  sabCd: { title: 'Sabotage Cooldown', val: 30, delta: 5, isActive: false, component: 'SettingsInput', gameVal: 30 },
  taskBarUpdates: { title: 'Task Bar Updates', val: 'Always', vals: ['Always', 'Meetings', 'Never'],
    component: 'SettingsSwitch' },
  visualTasks: { title: 'Visual Tasks', val: false, component: 'SettingsCheck' },
  eyesTime: { title: 'Eyes Time', val: 30, delta: 5, component: 'SettingsInput' },
  reactorTime: { title: 'Reactor Time', val: 40, delta: 5, component: 'SettingsInput' },
  commonTasks: { title: '# Common Tasks', val: 2, delta: 1, component: 'SettingsInput' },
  longTasks: { title: '# Long Tasks', val: 1, delta: 1, component: 'SettingsInput' },
  shortTasks: { title: '# Short Tasks', val: 2, delta: 1, component: 'SettingsInput' },
});
settings.confirmEjects.msg = boolComputed(settings.confirmEjects);
settings.emergencyMeetings.msg = computed(() => settings.emergencyMeetings.val);
settings.anonymousVotes.msg = boolComputed(settings.anonymousVotes);
settings.emergencyCd.msg = computed(() => settings.emergencyCd.val + 's');
settings.discussionTime.msg = computed(() => settings.discussionTime.val + 's');
settings.votingTime.msg = computed(() => settings.votingTime.val + 's');
settings.killCd.msg = computed(() => settings.killCd.val + 's');
settings.sabCd.msg = computed(() => settings.sabCd.val + 's');
settings.taskBarUpdates.msg = computed(() => settings.taskBarUpdates.val);
settings.visualTasks.msg = boolComputed(settings.visualTasks);
settings.eyesTime.msg = computed(() => settings.eyesTime.val + 's');
settings.reactorTime.msg = computed(() => settings.reactorTime.val + 's');
settings.commonTasks.msg = computed(() => settings.commonTasks.val);
settings.longTasks.msg = computed(() => settings.longTasks.val);
settings.shortTasks.msg = computed(() => settings.shortTasks.val);

export const socket = io('http://localhost:3000', { autoConnect: false, reconnectionAttempts: 5,
  reconnectionDelay: 2000, reconnectionDelayMax: 10000 }) as AmogusSocket;
socket.on('disconnect', (reason: string) => {
  if (reason === 'io server disconnect')
    joinMsg.value = 'You were kicked';
  else if (reason !== 'io client disconnect')
    joinMsg.value = 'You were disconnected';
  else if (socket.auth.amoguses) return;

  for (const id in amoguses)
    delete amoguses[id];
  router.push('/');
  profile.me = { name: profile.me.name } as Amogus;
});
socket.on('host', () => isHost.value = true);
socket.on('newHost', (code: string) => {
  socket.disconnect();
  socket.auth = { id: profile.me.id, name: profile.me.name, colorName: profile.me.colorName };
  socket.io.opts.hostname = code;
  socket.connect();
});
socket.on('colorsEdit', (colors: [string, Color][]) => profile.colors = new Map(colors));
socket.on('settingsEdit', (name: string, key: 'val'|'isActive', newVal: boolean|number|string) =>
  settings[name][key] = newVal);
socket.on('mapEdit', (m: GameMap) => Object.assign(map, m));
socket.on('leave', (msg: string) => {
  leaveMsgs.push(msg);
  window.setTimeout(() => leaveMsgs.shift(), 4000);
});

function boolComputed(setting: Setting): ComputedRef<string> {
  return computed(() => setting.val ? 'On' : 'Off');
}

export function swap(colorRef: Ref<string>, temp: string, delay: number): number {
  return window.setInterval(() => [colorRef.value, temp] = [temp, colorRef.value], delay);
}

export async function save(url: string, data: object) {
  await fetch('http://localhost:3000/' + url, {
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}
