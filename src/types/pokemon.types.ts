/**
 * Pokemon related TypeScript type definitions
 */

/**
 * Basic Pokemon information from list endpoint
 */
export interface Pokemon {
  name: string;
  url: string;
}

/**
 * Response structure from Pokemon list API
 */
export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Pokemon[];
}

/**
 * Pokemon sprite images
 */
export interface PokemonSprites {
  front_default: string;
  front_shiny: string;
  front_female: string | null;
  front_shiny_female: string | null;
  back_default: string;
  back_shiny: string;
  other: {
    dream_world: {
      front_default: string;
    };
    home: {
      front_default: string;
    };
    'official-artwork': {
      front_default: string;
      front_shiny: string;
    };
  };
}

/**
 * Pokemon type information
 */
export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

/**
 * Pokemon stat information
 */
export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

/**
 * Pokemon ability information
 */
export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

/**
 * Complete Pokemon detail information
 */
export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: PokemonSprites;
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  species: {
    name: string;
    url: string;
  };
  order: number;
}

/**
 * Enriched Pokemon for list display (combines list + detail data)
 */
export interface EnrichedPokemon extends Pokemon {
  id: number;
  image: string;
  types?: string[];
}
