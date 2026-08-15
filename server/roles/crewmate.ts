import type { Socket } from 'socket.io';
import type { Entry, Role, MultiTask } from '../../types';
import { filterMap, percent } from '../../utils';
import { io, settings, roles } from '../global';
import { end } from '../voting';
import Crew from './crew';

const taskBar = { n: 0, nCompleted: 0 };
let taskUpdater = () => io.emit('taskBarUpdate', percent(taskBar.nCompleted, taskBar.n));
let onReport = () => ({});

io.on('connection', (socket: Socket) => {
  socket.on('report', () => onReport());
  socket.prependListener('start', () => {
    if (settings.taskBarUpdates === 'Meetings')
      [taskUpdater, onReport] = [onReport, taskUpdater];
    Crewmate.rolesIdxs = filterMap(roles.crews, (r: Role) => r.n > 0, (r: Role) => ({ n: r.n, chance: r.chance }));
  });
});

export default class Crewmate extends Crew {
  #nTasks: number;

  constructor(entry: Entry, socket: Socket, tasks: MultiTask[] = []) {
    super(entry, socket, tasks);
    this.#nTasks = settings.commonTasks + settings.longTasks + settings.shortTasks;
    taskBar.n += this.#nTasks;

    socket.on('disconnect', () => {
      taskBar.n -= this.#nTasks;
      if (taskBar.nCompleted >= taskBar.n)
        end('#89fafa');
    });
    socket.on('taskComplete', () => {
      this.#nTasks -= 1;
      taskBar.nCompleted += 1;

      if (taskBar.nCompleted >= taskBar.n)
        end('#89fafa');
      else
        taskUpdater();
    });
    socket.emit('start', ...this._startProps);
  }
}
