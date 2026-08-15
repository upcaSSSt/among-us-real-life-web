<template>
  <section class="menu-item">
    <figure class="menu-item__img">
      <img :src="`/${imgName}.webp`" alt="MenuItem">
    </figure>
    <div class="menu-item__text">
      <h2 class="menu-item__title">
        {{ title }}
      </h2>
      <hr>
      <slot class="menu-item__slot"></slot>
    </div>
  </section>
</template>

<script setup lang="ts">

defineProps({
  imgName: String,
  title: String,
});

</script>

<style scoped lang="scss">

hr {
  height: calc(3em / 30);
  border-radius: calc(5em / 30);
  background-color: #fefefe;
  margin: calc(5em / 30) 0;
}

:slotted(a) {
  display: inline-block;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: calc(10em / 30);
  &__text {
    flex: 0 1 35%;
  }
  &__title {
    font-size: calc(64em / 30);
    font-weight: 700;
  }
  @media (max-width: $tablet) {
    &__img img {
      width: calc(100em / 20);
    }
  }
}

</style>
