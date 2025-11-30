<template>
    <Card v-if="pokemon" class="pokeCard" :style="pokemonBackground" @click="isModalOpen = true">
        <div class="pokeCardHeader" >
            <img :src="pokemon.sprites?.other['official-artwork'].front_default ?? undefined" :alt="pokemon?.name" />
            <h2>{{ capitalizeName(pokemon.name) }}</h2>
        </div>
        <p><strong></strong> #{{ pokemon.id }}</p>
        <div class="pokeTypes">
            <p class="pokeType" v-for="type in pokemon.types" :key="type.type.name" :type="type.type.name">{{ type.type.name }}</p>
        </div>
    </Card>
    <Modal :isOpen="isModalOpen" title="Pokemon Details" @close="isModalOpen = false">
        <PokeDetails :pokemon="pokemon" />
    </Modal>
</template>

<script setup lang="ts">
import type { Pokemon } from '@/types/Pokemons';
import { computed, ref, watch } from 'vue';
import { capitalizeName } from '@/stores/formatHelpers';

const props = defineProps<{ pokemon: Pokemon }>();

import Card from './ui/card/Card.vue';
import Modal from './Modal.vue';
import PokeDetails from './PokeDetails.vue';

const isModalOpen = ref(false);

const pokemonBackground = computed(() => {
  const t1 = props.pokemon?.types?.[0]?.type?.name ?? 'normal'
  const t2 = props.pokemon?.types?.[1]?.type?.name

  const color1 = `var(--pokemon-${t1})`

  if (!t2) {
    return { background: color1 }
  }

  const color2 = `var(--pokemon-${t2})`

  return {
    background: `linear-gradient(90deg, ${color1}, ${color2})`
  }
})

</script>

<style scoped lang="scss">
.pokeCard {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 1px solid #ccc;
    height: auto;
    border-radius: 8px;
    overflow: hidden;
    width: 30%;
    min-width: 200px;
    width: 600px;
    height: auto;
    margin: 10px;
    padding: 10px;
    gap: 5px;;
}
.pokeCardBody{
    text-align: center;
}
.pokeCardHeader{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    img {
        width: 150px;
        height: 150px;
    }
}
.pokeTypes{
    display: flex;
    gap: 5px;
    justify-content: center;
    flex-wrap: wrap;
    .pokeType{
        padding: 5px 10px;
        border-radius: 25px;
        text-transform: capitalize;
        background-color: rgba(189, 189, 189, 0.262);
    }
}

</style>