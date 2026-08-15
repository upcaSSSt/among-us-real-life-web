import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { networkInterfaces } from 'node:os';
import type { Socket } from 'socket.io';
import type { MapEl } from '../types';
import { randSwap } from '../utils';
import { io, profile, settings, roles, amoguses, map, voters, impsIds, n } from './global';
import LobbyBot from './roles/lobby-bot';
import LobbyCrew from './roles/lobby-crew';
import Skip from './roles/skip';
import Bot from './roles/bot';
import Crewmate from './roles/crewmate';
import Impostor from './roles/impostor';

let code = '127.0.0.1';
let mapName: string;

io.on('connection', (socket: Socket) => {
  if (impsIds.length) {
    socket.join('dead');
    socket.on('msg', (text: string) => io.to('dead').emit('msg', socket.handshake.auth.name, text));
    socket.emit('colorsEdit', Array.from(profile.colors), '/game', amoguses);
    socket.emit('mapEdit', { rooms: map.rooms, sabs: map.sabs, objects: map.objects });
  }
  else {
    socket.on('disconnect', (reason: string) => {
      console.log('DISCONNECT', socket.data.id, amoguses);
      if (reason === 'ping timeout')
        amoguses[socket.data.id].kick(' was disconnected');
      else if (reason !== 'server namespace disconnect')
        amoguses[socket.data.id].kick(' left the game');
    });

    if (io.sockets.sockets.size < 2) {
      const interfaces = networkInterfaces();
      for (const ni in interfaces)
        for (const k2 in interfaces[ni])
          if (interfaces[ni][k2].family === 'IPv4' && !interfaces[ni][k2].internal) {
            code = interfaces[ni][k2].address;
            break;
          }

      if (socket.handshake.auth.maxImpostors) {
        settings.maxImpostors = socket.handshake.auth.maxImpostors;
        parseMap(socket.handshake.auth.mapName);
        socket.emit('host', code);
      }
      else {
        for (const id in socket.handshake.auth.colorsNames)
          if (+id)
            new LobbyBot(socket.handshake.auth.colorsNames[id]);
          else
            amoguses[id] = null;

        Object.assign(settings, socket.handshake.auth.settings);
        Object.assign(roles, socket.handshake.auth.roles);
        profile.colors = new Map(socket.handshake.auth.colors);
        Object.assign(map, socket.handshake.auth.map);
      }

      socket.on('disconnect', () => {
        if (io.sockets.sockets.size > 0) {
          const [[, host]] = io.sockets.sockets;
          host.emit('host', host.handshake.address); //// надо code отправлять
          host.broadcast.emit('newHost', host.handshake.address);
        }
      });
    }

    if (socket.handshake.auth.id) {
      socket.data.id = socket.handshake.auth.id;
      amoguses[socket.data.id] = new LobbyCrew(socket.handshake.auth.name, socket, socket.handshake.auth.colorName);
    }
    else
      socket.emit('colorsEdit', Array.from(profile.colors), '/lobby', amoguses);
  }

  socket.on('join', () => {
    socket.emit('init', settings, roles);
    socket.emit('mapEdit', map, mapName);
    new LobbyCrew(socket.handshake.auth.name, socket);
    io.emit('join', socket.data.id, amoguses[socket.data.id].toJSON());
  });

  socket.on('joinBot', () => {
    if (n.crews < profile.colors.size) {
      new LobbyBot();
      io.emit('join', n.bots, amoguses[n.bots]);
    }
    else
      socket.emit('fullRoom');
  });

  socket.on('mapEdit', (name: string) => {
    parseMap(name);
    io.emit('mapEdit', map, name);
  });
  socket.on('settingsEdit', (name: string, newVal: boolean|number|string) => {
    if (settings[name] === newVal) return;
    settings[name] = newVal;
    writeFileSync('settings.json', JSON.stringify(settings, [
      'confirmEjects',
      'emergencyMeetings',
      'anonymousVotes',
      'emergencyCd',
      'discussionTime',
      'votingTime',
      'killCd',
      'sabCd',
      'taskBarUpdates',
      'visualTasks',
      'eyesTime',
      'reactorTime',
      'commonTasks',
      'longTasks',
      'shortTasks',
    ]));
    io.emit('settingsEdit', name, 'val', newVal);
  });
  socket.on('rolesEdit', (mainRole: 'imps'|'crews', i: number, name: string, newVal: number) => {
    roles[mainRole][i][name] = newVal;
    writeFileSync('roles.json', JSON.stringify(roles));
    io.emit('rolesEdit', mainRole, i, name, newVal);
  });

  socket.on('kick', (id: string, kickerName: string) =>
    amoguses[id].kick(' was kicked by ' + kickerName));

  socket.on('start', () => {
    if (settings.confirmEjects) {
      const article = n.imps > 1 ? 'An' : 'The';
      Bot.ejectMsg = `was not ${article} Impostor`;
      Impostor.ejectMsg = `was ${article} Impostor`;
    }

    let i = 0;
    const sIds = Array.from(io.sockets.sockets.keys());
    n.crews -= n.imps;

    for (; i < n.imps; i++) {
      const randId = randSwap(sIds, i);
      impsIds.push(io.sockets.sockets.get(randId).data.id);
    }
    for (let j = 0; j < i; j++) {
      const s = io.sockets.sockets.get(sIds[j]);
      amoguses[s.data.id] = new Impostor(amoguses[s.data.id].toJSON(), s);
    }
    if (settings.visualTasks)
      for (; i < Math.trunc(n.crews / 3); i++) {
        const randId = randSwap(sIds, i);
        const s = io.sockets.sockets.get(randId);
        amoguses[s.data.id] = new Crewmate(amoguses[s.data.id].toJSON(), s,
          [map.tasksGroups.visual[i % map.tasksGroups.visual.length]]); //// Лучше назначать первыми
      }

    for (let botId = 1; botId <= n.bots; botId++)
      if (amoguses[botId]) {
        amoguses[botId] = new Bot(amoguses[botId].toJSON());
        voters.push(amoguses[botId]);
      }
    for (const id of sIds) {
      const s = io.sockets.sockets.get(id);
      if (amoguses[s.data.id].constructor !== Impostor)
        amoguses[s.data.id] = new Crewmate(amoguses[s.data.id].toJSON(), s);
      voters.push(amoguses[s.data.id]);
    }
    voters.push(new Skip());
  });
});

function parseMap(name: string) {
  Object.assign(map, JSON.parse(readFileSync(join('maps', name + '.json'), 'utf8')));
  for (const group in map.tasksGroups) ////
    map.tasksGroups[group] = map.tasksGroups[group].map((tasks: MapEl[]) => ({
      tasks: tasks.map(addRoomName),
      nCompleted: 0,
    }));
  mapName = name;
}

function addRoomName(task: MapEl): MapEl {
  for (const room of map.rooms)
    if ((room.top < task.top && task.top < room.top + room.height) &&
        (room.left < task.left && task.left < room.left + room.width))
      return { ...task, name: `${room.name}: ${task.name}` };
  return task;
}

