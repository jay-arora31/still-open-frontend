import type { Prediction, ResolveResponse } from "./types";

const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.detail ?? `Request failed: ${res.status}`);
  }
  return res.json();
}

export async function resolveCandidates(
  name: string,
  city: string,
): Promise<ResolveResponse> {
  const params = new URLSearchParams({ name, city });
  return apiFetch<ResolveResponse>(`/resolve?${params}`);
}

export async function predict(
  name: string,
  city: string,
  placeId?: string,
): Promise<Prediction> {
  const params = new URLSearchParams({ name, city });
  if (placeId) params.set("place_id", placeId);
  return apiFetch<Prediction>(`/predict?${params}`);
}
