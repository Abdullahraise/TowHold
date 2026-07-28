export interface ServiceOption {
  id: string;
  label: string;
  emoji: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export type LocationStatus = "idle" | "loading" | "success" | "error";
