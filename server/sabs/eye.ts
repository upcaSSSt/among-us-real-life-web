import type { Socket } from 'socket.io';
import { io, settings } from '../global';
import Comms from './comms';

io.on('connection', (socket: Socket) => socket.on('report', () => Eye.onReport()));

export default class Eye extends Comms {
  static onReport: () => void;
  _timeout: NodeJS.Timeout;

  static {
    this.onReport = () => ({});
  }

  start() {
    this._timeout = setTimeout(this.fix, settings.eyesTime * 1000);
    Eye.onReport = () => this.fix();
    io.emit('sab', 'Eye');
  }

  fix() {
    super.fix();
    clearTimeout(this._timeout);
    Eye.onReport = () => ({});
  }
}
