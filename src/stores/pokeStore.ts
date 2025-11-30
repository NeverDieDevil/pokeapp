import { defineStore } from 'pinia'
import { ref, } from 'vue'
import { fetchPokemonDetails, fetchPokemonsByType, fetchTypesList } from './apiHelper'
import type { NameUrl, Pokemon } from '@/types/Pokemons'

export const usePokeStore = defineStore('pokeStore', () => {
    const typesList = ref<Array<NameUrl>>([])
    const searchQuery = ref('');
    const cachePokemonByName = ref<Record<string, Pokemon>>({});

    const init = async () => {
      typesList.value = await fetchTypesList();
    }

    const getPokemonsByType = async (types: string[] | null) : Promise<Pokemon[]> => {
      if (!types || types.length === 0) return [];
      
      const pokemonLists = await Promise.all(
        types.map(type => fetchPokemonsByType(type))
      );
      
      const allPokemonNames = pokemonLists.flat().map(p => p.pokemon.name);
      const uniquePokemonNames = [...new Set(allPokemonNames)];
      
      const pokemonDetailsPromises = uniquePokemonNames.map(name => getPokemonByName(name));
      const allPokemonDetails = await Promise.all(pokemonDetailsPromises);
      
      const filteredPokemons = allPokemonDetails.filter((pokemon) => {
        if (!pokemon) return false;
        const thisPokemonsTypes = pokemon.types.map(t => t.type.name);
        const hasAllSelectedTypes = types.every(selectedType => 
          thisPokemonsTypes.includes(selectedType)
        );
        return hasAllSelectedTypes;
      });
      return filteredPokemons as Pokemon[];
    }

    const getPokemonByName = async (name: string) : Promise<Pokemon | null> => {
        if (!name) return null;
        if (cachePokemonByName.value[name]) {
            return cachePokemonByName.value[name];
        }       
        const pokemon = await fetchPokemonDetails(name);
        cachePokemonByName.value[name] = pokemon;
        return pokemon;
    }
  return { init, getPokemonsByType, getPokemonByName, typesList, searchQuery }
}, {
    persist: true,
})