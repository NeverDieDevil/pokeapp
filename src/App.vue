<script setup lang="ts">
import { onMounted } from 'vue';
import { usePokeStore } from './stores/pokeStore'
import PokeExplorerView from './components/views/PokeExplorerView.vue';

const pokeStore = usePokeStore();
onMounted(async () => {
  await pokeStore.init();
});
</script>

<template>
  <div>
   <PokeExplorerView />
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
