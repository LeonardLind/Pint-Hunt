export type ActivePanel = "filters" | "help" | null;

export interface Features {
  karaoke: boolean;
  bingo: boolean;
  danceFloor: boolean;
  rooftop: boolean;
  trivia: boolean;
  petFriendly: boolean;
  largeGroups: boolean;
}

export interface Bar {
  name: string;
  lat: number;
  lng: number;
  beerPrice: number;
  features: Features;
}
