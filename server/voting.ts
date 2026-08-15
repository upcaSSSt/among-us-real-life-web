import { setInterval } from 'node:timers/promises';
import { Socket } from 'socket.io';
import { randInt } from '../utils';
import { io, settings, amoguses, map, voters, impsIds, n } from './global';
import LobbyBot from './roles/lobby-bot';
import LobbyCrew from './roles/lobby-crew';

let killCd = 10;
let nVotedPlayers = 0;
export let proceeding = Promise.withResolvers();
let ac = new AbortController();
const protectedIdxs: number[] = [];

io.on('connection', (socket: Socket) => {
  if (io.sockets.sockets.size < 2)
    socket.on('gameView', () => {
      timer('emergencyCd', settings.emergencyCd);
      timer('killCd', killCd);
    });

  socket.on('start', () => {
    killCd = 10;
    socket.on('gameView', function once() {
      timer('sabCd', 5);
      killCd = settings.killCd;
      socket.off('gameView', once);
    });
  });
  socket.on('sab', () => io.emit('settingsEdit', 'sabCd', 'isActive', false));

  socket.on('report', (sprite: string, color: string, text: string) => {
    io.emit('report', socket.data.id, sprite, color, text);
    nVotedPlayers = 0;
    protectedIdxs.length = 0;
    let botId = 1;
    for (const voter of voters)
      if (voter.constructor.name === 'Bot') {
        for (; voter !== amoguses[botId]; botId++) {}
        nVotedPlayers += 1;
        const index = randInt(0, voters.length);
        voters[index].vote();
        io.emit('vote', botId, index);
        if (botId >= n.bots) break;
      }

    setTimeout(async () => {
      if (!(await timer('discussionTime', settings.discussionTime))) return;
      if (!(await timer('discussionTime', settings.votingTime))) return;
      startProceeding();
    }, 4000);
  });

  socket.on('vote', (idx: number) => {
    nVotedPlayers += 1;
    voters[idx].vote();
    io.emit('vote', socket.data.id, idx);

    if (nVotedPlayers >= n.crews + n.imps) {
      ac.abort('votingEnd');
      ac = new AbortController();
    }
  });

  socket.on('protect', (idx: number) => protectedIdxs.push(idx));
});

async function startProceeding() {
  let maxVotedIdx = 0;
  let secondVoted = voters[1];

  for (const idx of protectedIdxs)
    io.emit('protect', idx, voters[idx].reduceVotes());

  for (let i = 1; i < voters.length; i++) {
    if (voters[i].nVotes >= voters[maxVotedIdx].nVotes) {
      secondVoted = voters[maxVotedIdx];
      maxVotedIdx = i;
    }
  }

  let msg = 'No one was ejected (Tie)';
  console.log('EJECT', n);
  io.emit('proceeding');
  proceeding.resolve(timer('discussionTime', 5));

  (async () => {
    if (!(await proceeding.promise)) return;
    io.emit('eject', maxVotedIdx, msg,
      settings.confirmEjects ? `${n.imps} impostor${n.imps > 1 ? 's remain' : ' remains'}` : null);
  })();

  if (voters[maxVotedIdx].nVotes !== secondVoted.nVotes)
    msg = voters[maxVotedIdx].eject();
  else
    maxVotedIdx = voters.length;

  for (const v of voters)
    v.resetVotes();
  await proceeding.promise; ////
  proceeding = Promise.withResolvers();
}

export async function end(color: string) {
  voters.length = 0;
  ac.abort();
  ac = new AbortController();
  n.crews = 0, n.imps = 0;
  const sockets = io.sockets.sockets.values();
  let socket = sockets.next().value;
  for (const id in amoguses) {
    const { name, colorName } = amoguses[id].toJSON();
    if (+id)
      new LobbyBot(colorName, +id);
    else {
      if (socket?.data.id !== id) { ////
        delete amoguses[id];
        continue;
      }
      socket.removeAllListeners('msg');
      socket.removeAllListeners('taskComplete');
      new LobbyCrew(name, socket, colorName);
      socket.emit('gameEnd', { color, impsIds });
      //socket.emit('mapEdit', map);
      socket = sockets.next().value;
    }
  }

  //socket = sockets.next().value;
  while (socket) {
    socket.removeAllListeners('msg');
    socket.emit('gameEnd', { color, impsIds });
    socket.emit('mapEdit', { tasksGroups: map.tasksGroups });
    socket = sockets.next().value;
  }
  impsIds.length = 0;
}

export async function timer(name: string, secs: number): Promise<boolean> {
  try {
    io.emit('settingsEdit', name, 'gameVal', secs--);

    for await (const _ of setInterval(1000, null, { signal: ac.signal })) {
      io.emit('settingsEdit', name, 'gameVal', secs);

      if (secs <= 0) {
        io.emit('settingsEdit', name, 'isActive', true); //// делает лишние поля или нет
        io.emit('settingsEdit', name, 'gameVal', '');
        return true;
      }
      secs--;
    }
  }
  catch (err: any) {
    if (err.name === 'AbortError') {
      io.emit('settingsEdit', name, 'isActive', true);
      io.emit('settingsEdit', name, 'gameVal', '');
      return err.cause === 'votingEnd';
    }
    throw err;
  }
}

