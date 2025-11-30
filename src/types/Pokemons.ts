export interface NameUrl {
        name: string;
        url: string;
 
}

interface Ability {
  is_hidden: boolean;
  slot: number;
  ability: NameUrl;
}

interface GameIndex {
  game_index: number;
  version: NameUrl;
}

interface VersionDetail {
  rarity: number;
  version: NameUrl;
}

interface HeldItem {
  item: NameUrl;
  version_details: VersionDetail[];
}

interface VersionGroupDetail {
  level_learned_at: number;
  version_group: NameUrl;
  move_learn_method: NameUrl;
  order: number;
}

interface Move {
  move: NameUrl;
  version_group_details: VersionGroupDetail[];
}

interface SpriteVersions {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}

interface GenerationISprites {
  back_default: string;
  back_gray: string;
  front_default: string;
  front_gray: string;
}

interface GenerationVAnimated {
  back_default: string;
  back_female: string | null;
  back_shiny: string;
  back_shiny_female: string | null;
  front_default: string;
  front_female: string | null;
  front_shiny: string;
  front_shiny_female: string | null;
}

interface Sprites {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
  other: {
    dream_world: {
      front_default: string | null;
      front_female: string | null;
    };
    home: {
      front_default: string | null;
      front_female: string | null;
      front_shiny: string | null;
      front_shiny_female: string | null;
    };
    "official-artwork": {
      front_default: string | null;
      front_shiny: string | null;
    };
    showdown: SpriteVersions;
  };
  versions: {
    "generation-i": {
      "red-blue": GenerationISprites;
      yellow: GenerationISprites;
    };
    "generation-ii": {
      crystal: {
        back_default: string;
        back_shiny: string;
        front_default: string;
        front_shiny: string;
      };
      gold: {
        back_default: string;
        back_shiny: string;
        front_default: string;
        front_shiny: string;
      };
      silver: {
        back_default: string;
        back_shiny: string;
        front_default: string;
        front_shiny: string;
      };
    };
    "generation-iii": {
      emerald: {
        front_default: string;
        front_shiny: string;
      };
      "firered-leafgreen": {
        back_default: string;
        back_shiny: string;
        front_default: string;
        front_shiny: string;
      };
      "ruby-sapphire": {
        back_default: string;
        back_shiny: string;
        front_default: string;
        front_shiny: string;
      };
    };
    "generation-iv": {
      "diamond-pearl": SpriteVersions;
      "heartgold-soulsilver": SpriteVersions;
      platinum: SpriteVersions;
    };
    "generation-v": {
      "black-white": SpriteVersions & {
        animated: GenerationVAnimated;
      };
    };
    "generation-vi": {
      "omegaruby-alphasapphire": {
        front_default: string;
        front_female: string | null;
        front_shiny: string;
        front_shiny_female: string | null;
      };
      "x-y": {
        front_default: string;
        front_female: string | null;
        front_shiny: string;
        front_shiny_female: string | null;
      };
    };
    "generation-vii": {
      icons: {
        front_default: string;
        front_female: string | null;
      };
      "ultra-sun-ultra-moon": {
        front_default: string;
        front_female: string | null;
        front_shiny: string;
        front_shiny_female: string | null;
      };
    };
    "generation-viii": {
      icons: {
        front_default: string;
        front_female: string | null;
      };
    };
  };
}

interface Cries {
  latest: string;
  legacy: string;
}

interface Stat {
  base_stat: number;
  effort: number;
  stat: NameUrl;
}

interface Type {
  slot: number;
  type: NameUrl;
}

interface PastType {
  generation: NameUrl;
  types: Type[];
}

interface PastAbility {
  generation: NameUrl;
  abilities: {
    ability: NameUrl | null;
    is_hidden: boolean;
    slot: number;
  }[];
}

export interface Pokemon {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    is_default: boolean;
    order: number;
    weight: number;
    abilities: Ability[];
    forms: NameUrl[];
    game_indices: GameIndex[];
    held_items: HeldItem[];
    location_area_encounters: string;
    moves: Move[];
    species: NameUrl;
    sprites: Sprites;
    cries: Cries;
    stats: Stat[];
    types: Type[];
    past_types: PastType[];
    past_abilities: PastAbility[];
}