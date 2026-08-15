<template>
  <section class="vitals-card">
    <figure class="vitals-card__icon">
      <AmogusBody sprite="icon" :color="iconColor" />
    </figure>
    <div class="vitals-card__status">
      {{ status }}
    </div>
    <div class="vitals-card__pulse" />
  </section>
</template>

<script setup lang="ts">
import AmogusBody from '@/components/AmogusBody.vue';

defineProps({
  color: String,
  iconColor: String,
  status: String,
});

</script>

<style scoped lang="scss">

.vitals-card {
  flex: 0 1 30%;
  display: flex;
  border-radius: 5px;
  border: 3px solid v-bind(color);
  @media (max-width: 1379px) {
    flex: 0 1 46%;
  }
  &__icon {
    background-color: #acc1b3;
    padding: calc(7em / 18);
  }
  &__status {
    font-family: 'VCR OSD Mono';
    text-transform: uppercase;
    writing-mode: vertical-lr;
    text-orientation: upright;
    border: 3px solid v-bind(color);
    border-top: none;
    border-bottom: none;
  }
  &__pulse {
    flex: 1 1 auto;
    background-color: v-bind(color);
  }
}

</style>
