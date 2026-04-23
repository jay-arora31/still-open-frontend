import { useState, type FormEvent, type ChangeEvent } from "react";
import { Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  onSubmit: (name: string, city: string) => void;
  disabled?: boolean;
  defaultName?: string;
  defaultCity?: string;
}

export function SearchBar({
  onSubmit,
  disabled,
  defaultName = "",
  defaultCity = "",
}: Props) {
  const [name, setName] = useState(defaultName);
  const [city, setCity] = useState(defaultCity);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (name.trim() && city.trim()) {
      onSubmit(name.trim(), city.trim());
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
      <Input
        type="text"
        placeholder="Restaurant name"
        value={name}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
        disabled={disabled}
        autoComplete="off"
        className="flex-1 h-11 bg-card border-border/70 placeholder:text-muted-foreground/60 focus-visible:ring-primary/40"
      />
      <Input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setCity(e.target.value)}
        disabled={disabled}
        autoComplete="off"
        className="sm:w-40 h-11 bg-card border-border/70 placeholder:text-muted-foreground/60 focus-visible:ring-primary/40"
      />
      <Button
        type="submit"
        disabled={disabled || !name.trim() || !city.trim()}
        className="h-11 gap-2 px-6 font-semibold"
      >
        {disabled ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Search className="h-4 w-4" />
        )}
        {disabled ? "Checking…" : "Check"}
      </Button>
    </form>
  );
}
