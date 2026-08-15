import { Status, type Entry } from '../../types';
import { io, profile, amoguses, voters, n } from '../global';
import { proceeding, end } from '../voting';
import Skip from './skip';

export default class Bot extends Skip {
  static ejectMsg: string;

  _name: string;
  #colorName: string;
  #status: Status;

  static {
    this.ejectMsg = 'was ejected';
  }

  constructor(entry: Entry) {
    super();
    this._name = entry.name;
    this.#colorName = entry.colorName;
    this.#status = Status.Alive;
  }

  sheriffKill(sheriffId: string) {
    amoguses[sheriffId].kill();
    //io.to(sheriffId).emit('death', sheriffId);
    io.emit('kill', sheriffId);
  }

  toJSON() {
    return {
      status: this.#status,
      isImpostor: false,
      isVoted: false,
      color: profile.colors.get(this.#colorName).color,
      name: this._name,
      colorName: this.#colorName,
    };
  }

  kick(msg: string) {
    this.kill();
    io.emit('kill', this._name.substring(4), Status.Dc);
    io.emit('leave', this._name + msg);
  }

  async kill(proceeding: Promise<unknown> = null) {
    this.#status = Status.Dead;

    voters.splice(voters.indexOf(this), 1);
    n.crews -= 1;
    if (n.crews <= n.imps) {
      await proceeding;
      end('#d51414');
      this.#status = Status.Dc;
    }
  }

  eject(): string {
    this.kill(proceeding.promise);
    return `${this._name} ${this.constructor.ejectMsg}`;
  }
}
