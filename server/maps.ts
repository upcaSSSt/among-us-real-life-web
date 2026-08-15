import { readFileSync, readdirSync, writeFileSync, unlinkSync } from 'node:fs';
import { join, parse } from 'node:path';
import express, { type Request, type Response } from 'express';

const mapsRouter = express.Router();

mapsRouter.get('/', (_: Request, res: Response) => {
  res.json(readdirSync('maps').map((fn: string) => parse(fn).name));
});

mapsRouter.get('/:name', (req: Request, res: Response) => {
  res.json(JSON.parse(readFileSync(join('maps', req.params.name + '.json'), 'utf8')));
});

mapsRouter.post('/:name/save', (req: Request, res: Response) => {
  writeFileSync(join('maps', req.params.name + '.json'), JSON.stringify(req.body));
  res.send(201);
});

mapsRouter.post('/:name/del', (req: Request, res: Response) => {
  unlinkSync(join('maps', req.params.name + '.json'));
  res.send(204);
});

export default mapsRouter;
