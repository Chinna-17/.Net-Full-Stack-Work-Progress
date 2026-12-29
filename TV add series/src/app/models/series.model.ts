export interface TvShowImage {
  medium: string;
  original: string;
}

export interface TvShowRating {
  average: number | null;
}

export interface TvShowCountry {
  name: string;
  code: string;
  timezone: string;
}

export interface TvShowNetwork {
  id: number;
  name: string;
  country: TvShowCountry | null;
  officialSite: string | null;
}

export interface TvShowSchedule {
  time: string;
  days: string[];
}

export interface TvShow {
  id: number;
  url: string;
  name: string;
  type: string;
  language: string | null;
  genres: string[];
  status: string;
  runtime: number | null;
  averageRuntime: number | null;
  premiered: string | null;
  ended: string | null;
  officialSite: string | null;
  schedule: TvShowSchedule;
  rating: TvShowRating;
  weight: number;
  network: TvShowNetwork | null;
  webChannel: TvShowNetwork | null;
  image: TvShowImage | null;
  summary: string | null;
}

export interface TvSearchResult {
  score: number;
  show: TvShow;
}
