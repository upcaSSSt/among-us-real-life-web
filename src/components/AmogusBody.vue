<template>
  <figure class="amogus">
    <slot />
    <img class="amogus__border" :src="`/${sprite}-border.webp`" alt="Amogus">
    <div class="amogus__top" />
    <div class="amogus__bottom" />
  </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  sprite: String,
  color: String,
});

const sizes = {
  body: [{ w: '150px' }, { w: '88.667%', h: '68.2291%' }, { w: '88.667%', h: '90.1042%' }],
  icon: [{ w: '55px' }, { w: '96.3636%', h: '86.9565%' }, { w: '96.3636%', h: '58.6957%' }],
  reported: [{ w: '212px' }, { w: '97.1698%', h: '89.6996%' }, { w: '97.6415%', h: '44.6352%' }],
  ejected: [{ w: '154px' }, { w: '90.2597%', h: '61.2565%' }, { w: '94.1558%', h: '85.3403%' }],
  emergency: [{ w: '224px' }, { w: '70.0893%', h: '71.1111%' }, { w: '70.9821%', h: '91.1111%' }],
  ghost: [{ w: '181px' }, { w: '90.6077%', h: '87.5%' }, { w: '90.6077%', h: '90.5%' }],
};

const topUrl = computed(() => `url('${props.sprite}-top.webp')`);
const bottomUrl = computed(() => `url('${props.sprite}-bottom.webp')`);

const tabletWidth = computed(() => `calc(${sizes[props.sprite][0].w} * .75)`);
const mobileWidth = computed(() => `calc(${sizes[props.sprite][0].w} * .4444)`);

</script>

<style scoped lang="scss">

.amogus {
  display: inline-block;
  position: relative;
  transition: transform .5s ease;
  &__top {
    mask: v-bind(topUrl) center/contain;
    position: absolute;
    top: 0;
    left: 0;
    width: v-bind('sizes[props.sprite][1].w');
    height: v-bind('sizes[props.sprite][1].h');
    background-color: v-bind(color);
  }
  &__bottom {
    mask: v-bind(bottomUrl) center/contain;
    position: absolute;
    bottom: 0;
    left: 0;
    width: v-bind('sizes[props.sprite][2].w');
    height: v-bind('sizes[props.sprite][2].h');
    background-color: v-bind(color);
    filter: brightness(65%);
  }
  @media (max-width: $tablet) {
    &__border {
      width: v-bind(tabletWidth);
    }
  }
  @media (max-width: $mobileSmall) {
    &__border {
      width: v-bind(mobileWidth);
    }
  }
}

</style>
