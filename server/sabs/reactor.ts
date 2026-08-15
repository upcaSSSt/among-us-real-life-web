import { io, settings, map } from '../global';
import { end } from '../voting';
import Eye from './eye';

export default class Reactor extends Eye {
  #nReactors: number;
  #nFix: number;

  constructor() {
    super();
    for (const sab of map.sabs)
      if (sab.type === 'reactor')
        this.#nReactors += 1;
  }

  start() {
    this.#nFix = 0;
    this._timeout = setTimeout(() => end('#d51414'), settings.reactorTime * 1000);
    Eye.onReport = () => super.fix();
    io.emit('sab', 'Reactor');
  }

  fix() {
    this.#nFix += 1;
    console.log('reactor fix', this.#nFix);
    if (this.#nFix >= this.#nReactors) {
      super.fix();
      this.#nFix = 0;
    }
  }

  unfix() {
    this.#nFix -= 1;
    console.log('reactor unfix', this.#nFix);
  }
}
