import type { Socket } from 'socket.io';
import { app, server, io, amoguses } from './server/global';
import mapsRouter from './server/maps';
import './server/lobby';
import './server/voting';
import Comms from './server/sabs/comms';
import Reactor from './server/sabs/reactor';
import Eye from './server/sabs/eye';

const sabs: Record<string, Comms> = {
  eye: new Eye(),
  reactor: null,
  comms: new Comms(),
};

app.use('/maps', mapsRouter);
server.listen(3000, '0.0.0.0', () => console.log('Server running at 3000'));

io.on('connection', (socket: Socket) => {
  console.log('connect', socket.id, io.sockets.sockets.size);
  if (io.sockets.sockets.size < 2)
    sabs.reactor = new Reactor();

  socket.on('kill', (deadId: string) => {
    amoguses[deadId].kill();
    //io.to(deadId).emit('death', socket.data.id);
    io.emit('kill', deadId);
  });
  socket.on('sheriffKill', (deadId: string) => amoguses[deadId].sheriffKill(socket.data.id));

  socket.on('sab', (name: string) => {
    if (!Comms.curSab) {
      Comms.curSab = sabs[name];
      Comms.curSab.start();
    }
  });
  socket.on('fix', () => Comms.curSab.fix());
  socket.on('unfix', () => (sabs.reactor as Reactor).unfix());
});
