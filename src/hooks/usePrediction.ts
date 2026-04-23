import { useMutation } from "@tanstack/react-query";
import { predict, resolveCandidates } from "@/api/client";

export function useCandidates() {
  return useMutation({
    mutationFn: ({ name, city }: { name: string; city: string }) =>
      resolveCandidates(name, city),
  });
}

export function usePrediction() {
  return useMutation({
    mutationFn: ({
      name,
      city,
      placeId,
    }: {
      name: string;
      city: string;
      placeId?: string;
    }) => predict(name, city, placeId),
  });
}
