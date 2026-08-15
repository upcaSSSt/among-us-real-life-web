import type { ComputedRef } from 'vue';

export const Status = {
  Alive: 0,
  Dead: 1,
  Dc: 2,
} as const;
export type Status = typeof Status[keyof typeof Status];

export type Entry = { name: string, colorName: string };
export type Amogus = {
  status: Status,
  isImpostor: boolean,
  isVoted: boolean,
  name: string,
  colorName: string,
  color: string,
  id?: string,
  order?: number,
};

export type Color = { color: string, isSelected: boolean };
export type Setting = {
  title: string,
  val: boolean|number|string,
  delta?: number,
  vals?: string[],
  component: string,
  isActive?: boolean,
  gameVal?: number,
  msg?: ComputedRef<boolean|number|string>,
};
export type Role = {
  name: string,
  description: string,
  n?: number,
  chance?: number,
  component?: string,
  imgName?: string,
  deltas?: Record<keyof Role, number>,
  names?: Record<keyof Role, string>,
  [key: string]: any,
};
export type Roles = { imps: Role[], crews: Role[] };

export type Room = {
  type: string,
  name: string,
  color: string,
  top: number,
  left: number,
  width: number,
  height: number,
};
export type MapEl = { name?: string, type?: string, top: number, left: number, timeout?: number };
export type MultiTask = { tasks: MapEl[], nCompleted: number };
export type TasksGroups = { common: MultiTask[], long?: MultiTask[], short?: MultiTask[], visual?: MultiTask[] };
export type GameMap = { rooms: Room[], tasksGroups: TasksGroups, sabs: MapEl[], objects: MapEl[] };

