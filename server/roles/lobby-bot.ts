import { type Kickable, io, profile, amoguses, n } from '../global';

function selectColorName(): string {
  for (const [key, val] of profile.colors)
    if (!val.isSelected) {
      val.isSelected = true;
      return key;
    }
  return 'red';
}

export default class LobbyBot implements Kickable {
  protected name: string;
  private colorName: string;
  private id: number | string;

  constructor(colorName = selectColorName(), id = ++n.bots) {
    n.crews += 1;
    this.name = 'bot ' + id;
    this.colorName = colorName;
    this.id = id;
    amoguses[id] = this;
    this.countImps();
  }

  public kick(msg: string) {
    io.emit('leave', this.name + msg);
    n.crews -= 1;
    profile.colors.get(this.colorName).isSelected = false;
    io.emit('kick', this.id);
    delete amoguses[this.id];
    this.countImps();
  }

  protected countImps() {
    if (n.crews < 5) {
      n.imps = Math.trunc(n.crews / 3 - 0.1);
      io.emit('nImps', n.imps);
    }
  }

  public toJSON() {
    return { name: this.name, colorName: this.colorName };
  }
}

