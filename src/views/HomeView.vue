<template>
  <SpaceBg>
    <AccountBar />
    <EnterCode v-model="showEnterCode" />

    <div class="home__container centered">
      <MenuItem img-name="host" title="Host">
        <router-link class="btn" to="/create-game">
          Create game
        </router-link>
      </MenuItem>
      <MenuItem img-name="private" title="Private">
        <button class="btn" @click="showEnterCode = true">
          Enter code
        </button>
      </MenuItem>
      <MenuItem img-name="pencil" title="Maps">
        <router-link class="btn" to="/maps">
          Edit maps
        </router-link>
      </MenuItem>
    </div>
  </SpaceBg>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SpaceBg from '@/components/SpaceBg.vue';
import AccountBar from '@/components/AccountBar.vue';
import EnterCode from '@/components/EnterCode.vue';
import MenuItem from '@/components/MenuItem.vue';

const showEnterCode = ref(false);

</script>

<style scoped lang="scss">

.home {
  &__container {
    position: relative;
    z-index: 2;
    font-family: 'Amatic SC';
  }
}

</style>
