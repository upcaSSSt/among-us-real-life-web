import type { Socket } from 'socket.io';
import { Status, type Entry, type MultiTask } from '../../types';
import { randInt, randSwap } from '../../utils';
import { io, settings, map } from '../global';
import Bot from './bot';

export default abstract class Crew extends Bot {
  static rolesIdxs: { i: number, n: number, chance: number }[];

  _socket: Socket;
  _startProps: [MultiTask[], number];

  constructor(entry: Entry, socket: Socket, tasks: MultiTask[] = []) { //// nn tasks
    super(entry);
    const ctor = this.constructor as typeof Crew;
    this._socket = socket;
    this._startProps = [tasks, -1];

    for (const type of ['common', 'long', 'short'] as const)
      for (let i = 0; i < settings[type + 'Tasks']; i++)
        this._startProps[0].push(randSwap(map.tasksGroups[type], i % map.tasksGroups[type].length));

    if (ctor.rolesIdxs.length > 0) {
      const index = randInt(0, ctor.rolesIdxs.length);
      if (Math.random() < ctor.rolesIdxs[index].chance) {
        this._startProps[1] = ctor.rolesIdxs[index].i;
        ctor.rolesIdxs[index].n -= 1;
        if (ctor.rolesIdxs[index].n < 1)
          ctor.rolesIdxs.splice(index, 1);
      }
    }

    socket.on('msg', (text: string) => io.emit('msg', this._name, text, socket.data.id));
  }

  kick(msg: string) {
    this._socket.disconnect();
    this.kill();
    io.emit('kill', this._socket.data.id, Status.Dc);
    this._socket.broadcast.emit('leave', this._name + msg);
  }

  async kill(proceeding: Promise<unknown> = null) {
    super.kill(proceeding);
    this._joinDead();
  }

  _joinDead() {
    this._socket.join('dead');
    this._socket.removeAllListeners('msg');
    this._socket.on('msg', (text: string) => io.to('dead').emit('msg', this._name, text, this._socket.data.id));
  }
}
