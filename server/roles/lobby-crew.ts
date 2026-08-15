import { randomBytes } from 'node:crypto';
import type { Socket } from 'socket.io';
import { io, settings, n } from '../global';
import LobbyBot from './lobby-bot';

export default class LobbyCrew extends LobbyBot {
  private socket: Socket;

  constructor(name: string, socket: Socket, colorName: string = undefined) {
    socket.data.id ??= 'p' + randomBytes(6).toString('base64');
    super(colorName, socket.data.id);
    this.name = name;
    this.socket = socket;
  }

  public override kick(msg: string) {
    this.socket.disconnect();
    super.kick(msg);
  }

  protected override countImps(): void {
    if (n.imps < settings.maxImpostors)
      n.imps = Math.trunc((n.crews - Math.max(n.bots - 3, 0)) / 3 - 0.1);
    io.emit('nImps', n.imps);
    ////else Если предов не увеличилось, то отправляем только текущему, мб отправлять только если поменялся
    //  this.socket.emit('nImps', n.imps);
  }
}

