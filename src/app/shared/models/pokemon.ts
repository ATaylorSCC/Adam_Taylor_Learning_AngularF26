// API - STEP 1: Define the model used within the application.
// Only include properties needed by the application.
// Use mapPokemon() in pokemon-service.ts to convert API data
// into this model if the structures differ.

export interface Pokemon {
  id: number;
  name: string | number;
  type: string;
  generation: string;
  gender?: string;
}
