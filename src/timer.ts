import type { Ref } from 'vue';

export default class Timer {
  #secRef: Ref<number>;
  #interval: number;
  #timeout: number;

  onEnd: () => void;

  constructor(ref: Ref<number>) {
    this.#secRef = ref;
    this.onEnd = () => this.#secRef.value = 0;
  }

  start() {
    this.#timeout = window.setTimeout(() => {
      clearInterval(this.#interval);
      this.onEnd();
    }, this.#secRef.value * 1000);
    this.#interval = window.setInterval(() => this.#secRef.value -= 1, 1000);
  }

  restart(startVal: number) {
    this.#secRef.value = startVal;
    this.start();
  }

  stop() {
    clearTimeout(this.#timeout);
    clearInterval(this.#interval);
  }
}
