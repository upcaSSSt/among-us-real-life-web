<template>
  <section class="voting" :class="{ active: show }">
    <div class="voting__panel">
      <div class="voting__body">
        <ChatWindow v-show="showChat" />
        <div v-show="!settings.discussionTime.isActive" class="voting__discussion">
          <div class="voting__dead" :class="{ animated: show }">
            <h2 class="voting__text">
              dead:
            </h2>
            <div class="voting__dead-cards voting__row">
              <template v-for="(a, id) in amoguses" :key="id">
                <VotingCard v-if="a.status === Status.Dead" :amogus="amoguses[id]" />
              </template>
            </div>
          </div>
        </div>
        <div class="voting__top">
          <h1 class="voting__who voting__text">
            Who is the impostor?
          </h1>
          <button @click="showChat = !showChat"><img class="voting__chat-icon" src="/chat.webp" alt="Chat"></button>
        </div>
        <div class="voting__cards voting__row">
          <VotingCard
            v-for="(v, i) in voters.slice(0, -1)"
            :key="v.amogus.color"
            :amogus="v.amogus"
            @confirm="socket.emit($event, i)"
          >
            <VotersRow class="flex-item" :voter-colors="v.votes" />
          </VotingCard>
          <template v-for="(a, id) in amoguses" :key="id">
            <VotingCard v-if="a.status" :amogus="amoguses[id]" />
          </template>
        </div>
        <div class="voting__bottom">
          <SkipCard @confirm="socket.emit($event, voters.length - 1)" />
          <div v-if="voters.length" class="voting__skip-voters">
            <VotersRow :voter-colors="voters.at(-1).votes" />
          </div>
          <div class="voting__timer">
            {{ settings.discussionTime.gameVal }}s
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { ref, reactive, provide, onUnmounted } from 'vue';
import type { NavigationFailure } from 'vue-router';
import router from '@/router/index.js';
import { Status, type Amogus } from '@/../types.js';
import { postEjectRoute, amoguses, settings, socket } from '@/global.js';

//const aliveIds = reactive([]); //// Лучше отдельное событие для голоса в скип, чем это. Для отправки скипа .at(-1)
let ejectRedir: Promise<void | NavigationFailure>;
const voters = reactive<Partial<{ amogus?: Amogus, votes: { scale: number, color: string }[] }>[]>([]);

socket.on('vote', (voterId: string) => amoguses[voterId].isVoted = true);
socket.on('start', () => socket.off('vote', socket.listeners('vote').at(-1)));
socket.on('start', (function atOnce() {
  postEjectRoute.name = 'game', postEjectRoute.params = {};
  //for (const _ in amoguses)
    //voters.push({});

  if (settings.anonymousVotes.val)
    socket.on('vote', (_: string, i: number) => voters[i].votes.push({ scale: 0, color: '#626569' }));
  else
    socket.on('vote', (voterId: string, i: number) =>
      voters[i].votes.push({ scale: 0, color: amoguses[voterId].color }));

  return atOnce;
})());

socket.on('gameEnd', async (params: { title: string, color: string, impsIds: string[] }) => {
  await ejectRedir;
  if (router.currentRoute.value.name === 'eject')
    postEjectRoute.name = 'end', postEjectRoute.params = params;
  else
    router.push({ name: 'end', params });
});

socket.on('report', () => {
  for (const id in amoguses) {
    if (!amoguses[id].status)
      voters.push({ amogus: amoguses[id], votes: [] });
  }
  voters.push({ votes: [] });
});
socket.on('protect', (index: number, nVotes: number) => {
  for (let i = nVotes; i < voters[index].votes.length; i++)
    voters[index].votes[i].color += '99';
});
socket.on('eject', async (maxVotedIdx: number, msg: string, msgRemain: string) => {
  let color = '';
  if (maxVotedIdx < voters.length - 1) {
    voters[maxVotedIdx].amogus.status = Status.Dc;
    color = voters[maxVotedIdx].amogus.color;
  }
  ejectRedir = router.push({ name: 'eject', params: { color, msg, msgRemain } });
});
</script>

<script setup lang="ts">
import ChatWindow from './ChatWindow.vue';
import SkipCard from './SkipCard.vue';
import VotingCard from './VotingCard.vue';
import VotersRow from './VotersRow.vue';

const show = ref(false);
const showChat = ref(false);
const notVoted = ref(true);
provide('notVoted', notVoted);

socket.on('report', () => show.value = true);
socket.on('proceeding', () => {
  notVoted.value = false;
  for (const voter of voters)
    for (const v of voter.votes)
      v.scale = 0.5;
});

onUnmounted(() => {
  voters.length = 0;
  for (const id in amoguses) {
    amoguses[id].isVoted = false;
    if (amoguses[id].status === Status.Dead)
      amoguses[id].status = Status.Dc;
  }

  settings.emergencyCd.isActive = false;
  settings.discussionTime.isActive = false;
  settings.killCd.isActive = false;
});
</script>

<style lang="scss">

.voting {
  position: fixed;
  z-index: 50;
  bottom: -100%;
  left: 0;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background-color: #000000cc;
  transition: bottom 1s ease 2s;
  &.active {
    bottom: 0;
  }
  &__top {
    display: flex;
    align-items: center;
    padding-right: calc(20em / 18);
  }
  &__who {
    margin: 0 auto;
  }
  &__text {
    font-size: calc(60em / 18);
    font-weight: 600;
    text-align: center;
    text-transform: capitalize;
    -webkit-text-stroke: calc(1em / 60) #000;
    @media (max-width: $tablet) {
      font-size: 2.2rem;
    }
    @media (max-width: $mobileSmall) {
      font-size: 1.3rem;
    }
  }
  &__chat-icon {
    position: relative;
    z-index: 10;
    @media(max-width: $mobile) {
      width: calc(40em / 14);
    }
  }
  &__panel {
    width: 97%;
    border-radius: 30px;
    border: 2vw solid #8f97a3;
    border-right-width: 5vw;
    box-shadow: inset 0 0 0 7px #8f97a3;
  }
  &__body {
    position: relative;
    overflow: hidden;
    border-radius: 25px;
    border: .5vw solid #565d6a;
    background-color: #bdd3ec;
    padding: calc(10em / 18) 0;
  }
  &__discussion {
    position: absolute;
    z-index: 5;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #0000007f;
    & h2 {
      text-transform: uppercase;
      margin: 0 0 calc(20em / 60);
    }
  }
  &__dead {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    &.animated {
      animation: toLeft 2s 1 ease 5s forwards;
    }
  }
  &__row {
    display: flex;
    flex-wrap: wrap;
    gap: calc(20em / 18);
  }
  &__dead-cards {
    justify-content: center;
    width: 100%;
  }
  &__cards {
    align-content: start;
    height: 70vh;
    overflow-y: auto;
    padding: calc(25em / 18) calc(20em / 18);
  }
  &__bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 calc(20em / 18);
  }
  &__skip-voters {
    position: relative;
    flex: 1 1 auto;
  }
}

@keyframes toLeft {
  to {
    left: -75%;
  }
}

</style>
