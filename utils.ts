export function mapObj<T>(obj: Record<string, T>, mapper: (el: T, k: string) => any): Record<string, any> {
  const res: Record<string, any> = {};
  for (const key in obj) {
    const val = mapper(obj[key], key);
    if (!val)
      break;
    res[key] = val;
  }
  return res;
}
export function filterMap<T>(arr: T[], predicate: (el: T) => boolean, mapper: (el: T) => object): any[] {
  const res = [];
  for (let i = 0; i < arr.length; i++)
    if (predicate(arr[i]))
      res.push({ i, ...mapper(arr[i]) });
  return res;
}

export function randInt(min: number, max: number): number {
  return Math.trunc(Math.random() * (max - min) + min);
}

export function randSwap<T>(arr: T[], i: number): T {
  const rnd = randInt(i, arr.length);
  [arr[rnd], arr[i]] = [arr[i], arr[rnd]];
  return arr[i];
}

export function percent(n: number, total: number): number {
  return n * 100 / total;
}

