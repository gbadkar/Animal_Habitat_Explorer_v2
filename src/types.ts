/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Animal {
  id: string;
  name: string;
  scientificName: string;
  icon: string;
  funFact: string;
  adaptations: string[];
  diet: "Carnivore" | "Herbivore" | "Omnivore" | "Filter Feeder";
  favoriteFood: string;
  conservationStatus: string;
}

export interface Habitat {
  id: string;
  name: string;
  icon: string;
  bannerColor: string;
  textColor: string;
  accentColor: string;
  continent: string;
  description: string;
  animals: Animal[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  borderColor: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GameState {
  unlockedBadgeIds: string[];
  unlockedAnimalIds: string[];
  quizScores: Record<string, number>; // habitatId -> high score
  completedGames?: string[];          // list of habitatIds where game is completed
  points: number;
  hasVisitedMap: boolean;
}
