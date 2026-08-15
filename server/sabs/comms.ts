import { io, settings } from '../global';
import { timer } from '../voting';

export default class Comms {
  static curSab: Comms;

  start() {
    io.emit('sab', 'Comms');
  }

  fix() {
    io.emit('fix');
    timer('sabCd', settings.sabCd);
    setTimeout(() => Comms.curSab = null, settings.sabCd * 1000);
  }
}
