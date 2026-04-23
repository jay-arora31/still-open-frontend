export type StatusLabel =
  | "OPEN"
  | "LIKELY_OPEN"
  | "UNCERTAIN"
  | "LIKELY_CLOSED"
  | "CLOSED";

export interface PlaceCandidate {
  place_id: string;
  name: string;
  address: string;
  business_status: string;
  rating?: number | null;
  user_ratings_total?: number | null;
}

export interface ResolveResponse {
  query: string;
  count: number;
  candidates: PlaceCandidate[];
}

export interface EvidenceItem {
  source: string;
  url?: string | null;
  date?: string | null;
  snippet: string;
  signal: "positive" | "negative" | "neutral" | "closure_hint";
}

export interface Prediction {
  restaurant: string;
  city: string;
  status: StatusLabel;
  confidence: number;
  reasoning: string;
  evidence: EvidenceItem[];
  last_review_date?: string | null;
  review_volume_last_90d: number;
  generated_at: string;
  low_evidence: boolean;
  error?: string | null;
}
