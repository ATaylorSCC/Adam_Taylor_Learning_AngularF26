// API - STEP 1: Define the structure of the API response.
// Inspect the API's JSON response and match its property
// names, types, nested objects and arrays.
// Used in http.get<PokemonApi>() in pokemon-service.ts.

export interface PokemonApi {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: {
    slot: number;
    type: {
      name: string;
    };
  }[];
  sprites: {
    front_default: string | null;
  };
}
