import { useEffect, useReducer } from "react";
import { AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import type { PlaceCandidate, Prediction } from "@/api/types";
import { useCandidates, usePrediction } from "@/hooks/usePrediction";
import { useRecentSearches } from "@/hooks/useRecentSearches";
import { Sidebar } from "@/components/Sidebar";
import { SearchBar } from "@/components/SearchBar";
import { IdlePanel } from "@/components/IdlePanel";
import { CandidatePicker } from "@/components/CandidatePicker";
import { PredictionCard } from "@/components/PredictionCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/states/EmptyState";
import { ErrorCard } from "@/components/states/ErrorCard";

// ---------------------------------------------------------------------------
// State machine
// ---------------------------------------------------------------------------

type AppState =
  | { kind: "idle" }
  | { kind: "resolving"; name: string; city: string }
  | { kind: "picking"; name: string; city: string; candidates: PlaceCandidate[] }
  | { kind: "empty"; name: string; city: string }
  | { kind: "predicting"; name: string; city: string; placeId?: string }
  | { kind: "result"; name: string; city: string; placeId?: string; prediction: Prediction }
  | { kind: "error"; name: string; city: string; message: string };

type Action =
  | { type: "SEARCH"; name: string; city: string }
  | { type: "CANDIDATES_READY"; candidates: PlaceCandidate[] }
  | { type: "NO_CANDIDATES" }
  | { type: "PICK"; candidate: PlaceCandidate }
  | { type: "PREDICT_SINGLE"; placeId: string }
  | { type: "PREDICTION_READY"; prediction: Prediction }
  | { type: "ERROR"; message: string }
  | { type: "RESET" };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SEARCH":
      return { kind: "resolving", name: action.name, city: action.city };
    case "CANDIDATES_READY":
      if (action.candidates.length === 0) {
        return { kind: "empty", name: (state as { name: string }).name, city: (state as { city: string }).city };
      }
      if (action.candidates.length === 1) {
        // Skip picker — auto-forward to prediction
        return {
          kind: "predicting",
          name: (state as { name: string }).name,
          city: (state as { city: string }).city,
          placeId: action.candidates[0].place_id,
        };
      }
      return {
        kind: "picking",
        name: (state as { name: string }).name,
        city: (state as { city: string }).city,
        candidates: action.candidates,
      };
    case "NO_CANDIDATES":
      return { kind: "empty", name: (state as { name: string }).name, city: (state as { city: string }).city };
    case "PICK":
      return {
        kind: "predicting",
        name: (state as { name: string }).name,
        city: (state as { city: string }).city,
        placeId: action.candidate.place_id,
      };
    case "PREDICT_SINGLE":
      return {
        kind: "predicting",
        name: (state as { name: string }).name,
        city: (state as { city: string }).city,
        placeId: action.placeId,
      };
    case "PREDICTION_READY":
      return {
        kind: "result",
        name: (state as { name: string }).name,
        city: (state as { city: string }).city,
        placeId: (state as { placeId?: string }).placeId,
        prediction: action.prediction,
      };
    case "ERROR":
      return {
        kind: "error",
        name: (state as { name: string }).name ?? "",
        city: (state as { city: string }).city ?? "",
        message: action.message,
      };
    case "RESET":
      return { kind: "idle" };
    default:
      return state;
  }
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------

export default function App() {
  const [state, dispatch] = useReducer(reducer, { kind: "idle" });

  const candidatesMutation = useCandidates();
  const predictionMutation = usePrediction();
  const { recents, push: pushRecent, remove: removeRecent, clearAll: clearRecents } = useRecentSearches();

  const name = (state as { name?: string }).name ?? "";
  const city = (state as { city?: string }).city ?? "";

  // When a new search is submitted → call /resolve
  useEffect(() => {
    if (state.kind !== "resolving") return;
    candidatesMutation.mutate(
      { name: state.name, city: state.city },
      {
        onSuccess: (data) => {
          dispatch({ type: "CANDIDATES_READY", candidates: data.candidates });
        },
        onError: (err) => {
          const msg = (err as Error).message;
          if (msg.includes("429") || msg.toLowerCase().includes("rate")) {
            toast.warning("Rate limit hit — try again in a moment.");
          }
          dispatch({ type: "ERROR", message: msg });
        },
      },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.kind]);

  // When predicting → call /predict
  useEffect(() => {
    if (state.kind !== "predicting") return;
    predictionMutation.mutate(
      { name: state.name, city: state.city, placeId: state.placeId },
      {
        onSuccess: (data) => {
          dispatch({ type: "PREDICTION_READY", prediction: data });
        },
        onError: (err) => {
          const msg = (err as Error).message;
          if (msg.includes("429") || msg.toLowerCase().includes("rate")) {
            toast.warning("Rate limit hit — try again in a moment.");
          }
          dispatch({ type: "ERROR", message: msg });
        },
      },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.kind]);

  function handleSearch(newName: string, newCity: string) {
    pushRecent(newName, newCity);
    dispatch({ type: "SEARCH", name: newName, city: newCity });
  }

  function handleReset() {
    candidatesMutation.reset();
    predictionMutation.reset();
    dispatch({ type: "RESET" });
  }

  const isLoading = state.kind === "resolving" || state.kind === "predicting";

  return (
    <div className="flex min-h-screen bg-background">
      {/* Warm radial gradient backdrop */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 50% -10%, oklch(0.85 0.06 50 / 0.35), transparent)",
        }}
      />

      {/* Sidebar */}
      <Sidebar onHome={handleReset} />

      {/* Main content — centered within the remaining space */}
      <main className="relative flex-1 min-w-0 flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-2xl">

        <div className="mb-10">
              <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">
                Is it open?
              </h1>
              <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                Check if any restaurant is currently operating — using live Google Maps
                reviews and AI analysis.
              </p>
            </div>

            <SearchBar
              onSubmit={handleSearch}
              disabled={isLoading}
              defaultName={name}
              defaultCity={city}
            />

            <AnimatePresence mode="wait">
              {state.kind === "idle" && (
                <IdlePanel
                  key="idle"
                  recents={recents}
                  onSelect={handleSearch}
                  onRemove={removeRecent}
                  onClearAll={clearRecents}
                />
              )}

              {isLoading && <LoadingSkeleton key="loading" />}

              {state.kind === "picking" && (
                <CandidatePicker
                  key="picker"
                  candidates={state.candidates}
                  restaurantName={state.name}
                  city={state.city}
                  onSelect={(candidate) => dispatch({ type: "PICK", candidate })}
                  onReset={handleReset}
                />
              )}

              {state.kind === "empty" && (
                <EmptyState
                  key="empty"
                  name={state.name}
                  city={state.city}
                  onReset={handleReset}
                />
              )}

              {state.kind === "result" && (
                <PredictionCard
                  key="result"
                  prediction={state.prediction}
                  placeId={state.placeId}
                  onReset={handleReset}
                />
              )}

              {state.kind === "error" && (
                <ErrorCard
                  key="error"
                  message={state.message}
                  onReset={handleReset}
                />
              )}
            </AnimatePresence>

      </div>
      </main>
    </div>
  );
}
