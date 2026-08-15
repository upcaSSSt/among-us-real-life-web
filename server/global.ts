import { readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import express, { type Request, type Response } from 'express';
import { Server, type Socket } from 'socket.io';
import cors from 'cors';
import type { Color, Roles, GameMap } from '../types';
import Skip from './roles/skip';

type Profile = { name: string, colors: Map<string, Color> };
export interface Kickable { kick: (msg: string) => void; }

export const app = express();
export const server = createServer(app);
export const io = new Server(server, { cors: { origin: '*' } });

const parsed = JSON.parse(readFileSync('profile.json', 'utf8'));
export const profile: Profile = { name: parsed.name, colors: new Map() };
for (const name in parsed.colors)
  profile.colors.set(name, { color: parsed.colors[name], isSelected: false });

export const settings = { maxImpostors: 2, ...JSON.parse(readFileSync('settings.json', 'utf8')) };
export const roles: Roles = JSON.parse(readFileSync('roles.json', 'utf8'));
export const amoguses: Record<string, any> = {};
export const map = {} as GameMap;
export const voters: Skip[] = [];
export const impsIds: string[] = [];
export const n = { bots: 0, crews: 0, imps: 0 };

app.use(cors({ origin: '*' }));
//app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

io.use((socket: Socket, next: (err?: Error) => void) => {
  console.log('USE', io.sockets.sockets.size, socket.handshake.auth);
  if (!io.sockets.sockets.size && !socket.handshake.auth.maxImpostors) //// При смене хоста кикнет подключившихся быстрее хоста
    return next(new Error());
  if (n.crews >= profile.colors.size)
    return next(Object.assign(new Error(), { data: 409 }));
  next();
});

app.get('/', (_: Request, res: Response) => res.send(profile.name));

app.post('/profile/edit', (req: Request, res: Response) => {
  profile[req.body.key as keyof Profile] = req.body.val;
  writeFileSync('profile.json', JSON.stringify(profile, (_: string, v: Color) => v.color ?? v));
  io.emit('colorsEdit', profile.colors);
  res.send(201);
});

io.on('connection', (socket: Socket) => {
  socket.on('colorChange', (newName: string) => {
    profile.colors.get(amoguses[socket.data.id].colorName).isSelected = false;
    amoguses[socket.data.id].colorName = newName;
    profile.colors.get(newName).isSelected = true;
    io.emit('colorChange', socket.data.id, newName);
  });
});

