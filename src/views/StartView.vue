<template>
  <section class="start">
    <img class="start__sh hide" src="/sh.gif" alt="Shhhhhhh">
    <AmogusPyramid
      class="start__hide hide"
      :title="title"
      :n="profile.me.isImpostor ? nImpostors : nAmoguses"
      sound="start"
      :filter="profile.me.isImpostor ? (a: Amogus) => a.isImpostor : (_) => true"
    >
      <p v-if="!profile.me.isImpostor" class="start__msg pyramid__opacity show">
        There {{ nImpostors > 1 ? 'are' : 'is' }}
        <span>{{ nImpostors }} Impostor{{ nImpostors > 1 ? 's': '' }}</span> among us
      </p>
    </AmogusPyramid>
    <div class="start__second-role pop-up show">
      <h1 class="start__title title">{{ secondRole.name }}</h1>
      <AmogusBody sprite="body" :color="profile.me.color" />
      <p>{{ secondRole.description }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRouter, onBeforeRouteLeave } from 'vue-router';
import type { Amogus } from '@/../types.js';
import { nAmoguses, profile, secondRole } from '@/global.js';
import AmogusPyramid from '@/components/AmogusPyramid.vue';
import AmogusBody from '@/components/AmogusBody.vue';

const router = useRouter();

defineProps<{
  nImpostors: number,
  title: string,
  color: string,
}>();

const t = window.setTimeout(() => router.push('/game'), 12000);
onBeforeRouteLeave(() => window.clearTimeout(t));

</script>

<style scoped lang="scss">

.start {
  font-family: 'VCR OSD Mono';
  text-align: center;
  &__sh {
    position: fixed;
    top: 50%;
    left: 50%;
    width: 39%;
    transform: translate(-50%, -50%);
  }
  &__hide {
    z-index: -1;
    animation-delay: 9s;
  }
  &__msg {
    animation-delay: 5s;
    & span {
      color: #d51414;
    }
  }
  &__second-role {
    top: 40%;
    z-index: -1;
    animation-duration: 0s;
    animation-delay: 9s;
    & > *:not(:first-child) {
      margin: calc(20em / 30) 0;
    }
  }
  &__title {
    color: v-bind(color);
  }
}

</style>
