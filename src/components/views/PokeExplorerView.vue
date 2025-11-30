<template>
    <div class="viewContainer">
        <div class="pokeAppLogo">
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokeball"/> <span>PokeExplorer</span>
            <ModeToggle />
        </div>
        <Input id="search" placeholder="Search Pokemon..." v-model="pokeStore.searchQuery" />
        <div class="pokemonTypes">
            <Button v-for="type in pokeStore.typesList" :key="type.name" @click="toggleSelectedType(type.name)" :style="{ backgroundColor: `var(--pokemon-${type.name})` }" class="pokeBtn" :class="{ 'selectedType':  selectedTypes && selectedTypes.includes(type.name) }">{{ type.name }}</Button>
        </div>
        <div class="pokemonList">
            <PokeCard v-for="pokemon in pokemonList" :key="pokemon.id" :pokemon="pokemon" />
        </div>

    </div>
</template>

<script setup lang="ts">
import { usePokeStore } from '@/stores/pokeStore';  
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ModeToggle from '../ModeToggle.vue';
import { ref, watch } from 'vue';
import type { Pokemon } from '@/types/Pokemons';
import PokeCard from '../PokeCard.vue';

const pokeStore = usePokeStore();

const selectedTypes = ref<string[] | null>(null);
const pokemonList = ref<Pokemon[]>([]);
let debounceTimeout: ReturnType<typeof setTimeout> | null = null;

function toggleSelectedType(typeName: string) {
    if (!selectedTypes.value) {
        selectedTypes.value = [typeName];
    } else {
        const index = selectedTypes.value.indexOf(typeName);
        if (index > -1) {
            selectedTypes.value.splice(index, 1);
            if (selectedTypes.value.length === 0) {
                selectedTypes.value = null;
            }
        } else {
            selectedTypes.value.push(typeName);
        }
    }
}
watch(selectedTypes, async (newTypes) => {
    pokemonList.value = [];
    pokemonList.value = await pokeStore.getPokemonsByType(newTypes);
}, { immediate: true, deep: true });

watch(() => pokeStore.searchQuery, async (newQuery) => {
    if (debounceTimeout) {
        clearTimeout(debounceTimeout);
    }
    debounceTimeout = setTimeout(async () => {
        if (newQuery.trim() === '') {
            pokemonList.value = await pokeStore.getPokemonsByType(selectedTypes.value);
        } else {
            const searchedPokemon = await pokeStore.getPokemonByName(newQuery);
            pokemonList.value = searchedPokemon ? [searchedPokemon] : [];
        }
    }, 500);
});
</script>

<style scoped lang="scss">
.pokeAppLogo {
    flex: 1;
    font-size: 24px;
    font-weight: bold;
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
}
.pokeAppLogo img {
    width: 40px;
    height: 40px;
}
.viewContainer {
    display: flex;
    flex-direction: column;
    gap: 20px;
    justify-content: center;
    padding: 20px;
}
.pokemonTypes {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}
.pokemonList {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;
}
.pokeBtn {
    color: #fff;
    border: none;
    padding: 10px 15px;
    border-radius: 25px;
    cursor: pointer;
    font-weight: bold;
    text-transform: capitalize;
    &.selectedType {
    border: 3px solid #e4ff6d;
}
}

</style>