<template>
  <div v-if="pokemon" class="pokemon-details">
    <div class="pokemon-header">
      <div class="pokemon-image">
        <img 
          :src="pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default || undefined" 
          :alt="pokemon.name"
        />
      </div>
      
      <div class="pokemon-info">
        <h1 class="pokemon-name">{{ formatName(pokemon.name) }}</h1>
        <p class="pokemon-id">#{{ String(pokemon.id).padStart(3, '0') }}</p>
        
        <div class="pokemon-types">
          <span 
            v-for="type in pokemon.types" 
            :key="type.type.name"
            class="type-badge"
            :style="{ backgroundColor: `var(--pokemon-${type.type.name})` }"
          >
            {{ type.type.name }}
          </span>
        </div>
      </div>
    </div>

    <div class="pokemon-measurements">
      <div class="measurement">
        <span class="label">Height</span>
        <span class="value">{{ (pokemon.height / 10).toFixed(1) }} m</span>
      </div>
      <div class="measurement">
        <span class="label">Weight</span>
        <span class="value">{{ (pokemon.weight / 10).toFixed(1) }} kg</span>
      </div>
      <div class="measurement">
        <span class="label">Base XP</span>
        <span class="value">{{ pokemon.base_experience }}</span>
      </div>
    </div>

    <div class="pokemon-stats">
      <h3>Stats</h3>
      <div 
        v-for="stat in pokemon.stats" 
        :key="stat.stat.name"
        class="stat-row"
      >
        <span class="stat-name">{{ formatStatName(stat.stat.name) }}</span>
        <div class="stat-bar-container">
          <div 
            class="stat-bar" 
            :style="{ width: `${(stat.base_stat / 255) * 100}%` }"
          ></div>
        </div>
        <span class="stat-value">{{ stat.base_stat }}</span>
      </div>
    </div>

    <div class="pokemon-abilities">
      <h3>Abilities</h3>
      <div class="abilities-list">
        <span 
          v-for="ability in pokemon.abilities" 
          :key="ability.ability.name"
          class="ability-badge"
          :class="{ 'hidden-ability': ability.is_hidden }"
        >
          {{ formatName(ability.ability.name) }}
          <span v-if="ability.is_hidden" class="hidden-label">(Hidden)</span>
        </span>
      </div>
    </div>

    <div class="pokemon-sprites" v-if="pokemon.sprites">
      <h3>Sprites</h3>
      <div class="sprites-grid">
        <img v-if="pokemon.sprites.front_default" :src="pokemon.sprites.front_default" alt="Front" />
        <img v-if="pokemon.sprites.back_default" :src="pokemon.sprites.back_default" alt="Back" />
        <img v-if="pokemon.sprites.front_shiny" :src="pokemon.sprites.front_shiny" alt="Shiny Front" />
        <img v-if="pokemon.sprites.back_shiny" :src="pokemon.sprites.back_shiny" alt="Shiny Back" />
      </div>
    </div>
  </div>
  
  <div v-else class="loading">
    <p>Loading Pokemon details...</p>
  </div>
</template>

<script setup lang="ts">
import type { Pokemon } from '@/types/Pokemons';

interface Props {
  pokemon: Pokemon | null;
}

defineProps<Props>();

const formatName = (name: string): string => {
  return name.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
};

const formatStatName = (name: string): string => {
  const statNames: Record<string, string> = {
    'hp': 'HP',
    'attack': 'Attack',
    'defense': 'Defense',
    'special-attack': 'Sp. Atk',
    'special-defense': 'Sp. Def',
    'speed': 'Speed'
  };
  return statNames[name] || formatName(name);
};
</script>

<style lang="scss" scoped>
.pokemon-details {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.pokemon-header {
  display: flex;
  gap: 24px;
  align-items: flex-start;
  
  @media (max-width: 640px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

.pokemon-image {
  flex-shrink: 0;
  
  img {
    width: 200px;
    height: 200px;
    object-fit: contain;
  }
}

.pokemon-info {
  flex: 1;
}

.pokemon-name {
  font-size: 2rem;
  font-weight: bold;
  margin: 0 0 8px 0;
  text-transform: capitalize;
}

.pokemon-id {
  color: hsl(var(--muted-foreground));
  font-size: 1.2rem;
  margin: 0 0 16px 0;
}

.pokemon-types {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.type-badge {
  padding: 6px 16px;
  border-radius: 20px;
  color: white;
  font-weight: 600;
  text-transform: capitalize;
  font-size: 0.9rem;
}

.pokemon-measurements {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
}

.measurement {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  background-color: hsl(var(--accent));
  border-radius: 8px;
  
  .label {
    font-size: 0.875rem;
    color: hsl(var(--muted-foreground));
    text-transform: uppercase;
    font-weight: 600;
  }
  
  .value {
    font-size: 1.5rem;
    font-weight: bold;
  }
}

.pokemon-stats {
  h3 {
    margin: 0 0 16px 0;
    font-size: 1.25rem;
  }
}

.stat-row {
  display: grid;
  grid-template-columns: 100px 1fr 50px;
  gap: 12px;
  align-items: center;
  margin-bottom: 12px;
}

.stat-name {
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: capitalize;
}

.stat-bar-container {
  height: 8px;
  background-color: hsl(var(--accent));
  border-radius: 4px;
  overflow: hidden;
}

.stat-bar {
  height: 100%;
  background: linear-gradient(90deg, #4ade80, #22c55e);
  transition: width 0.3s ease;
}

.stat-value {
  text-align: right;
  font-weight: bold;
  font-size: 0.9rem;
}

.pokemon-abilities {
  h3 {
    margin: 0 0 12px 0;
    font-size: 1.25rem;
  }
}

.abilities-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.ability-badge {
  padding: 8px 16px;
  background-color: hsl(var(--accent));
  border-radius: 20px;
  font-weight: 500;
  text-transform: capitalize;
  
  &.hidden-ability {
    background-color: hsl(var(--primary));
    color: hsl(var(--primary-foreground));
  }
  
  .hidden-label {
    font-size: 0.8rem;
    opacity: 0.8;
    margin-left: 4px;
  }
}

.pokemon-sprites {
  h3 {
    margin: 0 0 12px 0;
    font-size: 1.25rem;
  }
}

.sprites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
  gap: 8px;
  
  img {
    width: 100%;
    height: 96px;
    object-fit: contain;
    background-color: hsl(var(--accent));
    border-radius: 8px;
    padding: 8px;
  }
}

.loading {
  text-align: center;
  padding: 40px;
  color: hsl(var(--muted-foreground));
}
</style>