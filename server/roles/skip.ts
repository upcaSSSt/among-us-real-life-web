import { roles } from '../global';

export default class Skip {
  #nVotes: number;

  constructor() {
    this.#nVotes = 0;
  }

  get nVotes() {
    return this.#nVotes;
  }

  vote() {
    this.#nVotes += 1;
  }

  reduceVotes() {
    this.#nVotes = Math.trunc(this.#nVotes * roles.crews[3].protection);
    return this.#nVotes;
  }

  resetVotes() {
    this.#nVotes = 0;
  }

  eject(): string {
    return 'No one was ejected (Skipped)';
  }
}
