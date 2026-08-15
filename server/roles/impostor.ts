import type { Socket } from 'socket.io';
import type { Entry, Role } from '../../types';
import { filterMap } from '../../utils';
import { io, roles, voters, impsIds, n } from '../global';
import { end } from '../voting';
import Crew from './crew';

io.on('connection', (socket: Socket) => socket.prependListener('start', () =>
  Impostor.rolesIdxs = filterMap(roles.imps, (r: Role) => r.n > 0, (r: Role) => ({ n: r.n, chance: r.chance }))));

export default class Impostor extends Crew {
  static {
    super.ejectMsg = 'was ejected';
  }

  constructor(entry: Entry, socket: Socket) {
    super(entry, socket);
    socket.emit('start', ...this._startProps, impsIds);
  }

  async kill(proceeding: Promise<unknown> = null) {
    voters.splice(voters.indexOf(this), 1);
    n.imps -= 1;
    if (n.imps <= 0) {
      await proceeding;
      end('#89fafa');
      ////this.#status = Status.Dc;
    }
  }

  sheriffKill(sheriffId: string) {
    this.kill();
    //this._socket.emit('death', sheriffId);
    io.emit('kill', this._socket.data.id);
  }
}
