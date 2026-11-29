import { useEffect, useId, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { CountryCode, Place } from '@peng/shared';
import { api } from '@/api/client.ts';
import { Input } from '@/components/ui/input.tsx';
import { Label } from '@/components/ui/label.tsx';
import { en } from '@/copy/en.ts';
import { cn } from '@/lib/utils.ts';

const MIN_CHARS = 2;
const DEBOUNCE_MS = 250;

export function placeLabel(p: Place): string {
  return `${p.name}, ${p.regionName}`;
}

function useDebounced<T>(value: T, ms: number): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

/**
 * Town or city autocomplete (WAI-ARIA combobox with a list popup). Searches the chosen country once two
 * letters are typed. `value` is the chosen place; typing again clears it until a new one is picked.
 * Give it `key={country}` so a new country starts with an empty field.
 */
export function PlaceSearch({
  country,
  value,
  onChange,
}: {
  country: CountryCode;
  value: Place | null;
  onChange: (place: Place | null) => void;
}) {
  const id = useId();
  const listId = `${id}-list`;
  const hintId = `${id}-hint`;
  const [text, setText] = useState(value ? placeLabel(value) : '');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const q = useDebounced(text.trim(), DEBOUNCE_MS);

  const search = useQuery({
    queryKey: ['places', country, q],
    queryFn: () => api.searchPlaces(country, q),
    enabled: open && q.length >= MIN_CHARS && !value,
    staleTime: 5 * 60_000,
  });
  const places = search.data ?? [];
  const showList = open && !value && q.length >= MIN_CHARS;

  function choose(p: Place) {
    onChange(p);
    setText(placeLabel(p));
    setOpen(false);
  }

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{en.intake.step1.place}</Label>
      <div className="relative">
        <Input
          id={id}
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={listId}
          aria-describedby={hintId}
          aria-activedescendant={showList && places[active] ? `${listId}-${active}` : undefined}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setActive(0);
            setOpen(true);
            if (value) onChange(null);
          }}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (!showList) return;
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, places.length - 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === 'Enter' && places[active]) {
              e.preventDefault();
              choose(places[active]);
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
        />
        <ul
          id={listId}
          role="listbox"
          aria-label={en.intake.step1.place}
          hidden={!showList}
          className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-lg bg-popover p-1 text-sm shadow-md ring-1 ring-foreground/10"
        >
          {places.map((p, i) => (
            <li
              key={p.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              // mousedown, not click: it fires before the input's blur closes the list.
              onMouseDown={(e) => {
                e.preventDefault();
                choose(p);
              }}
              onMouseEnter={() => setActive(i)}
              className={cn(
                'flex min-h-11 cursor-pointer items-center rounded-md px-2.5',
                i === active && 'bg-accent',
              )}
            >
              <span>
                <span className="font-medium">{p.name}</span>
                <span className="text-muted-foreground">, {p.regionName}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p id={hintId} className="text-[13px] text-muted-foreground" aria-live="polite">
        {showList && search.isFetching
          ? en.intake.step1.placeSearching
          : showList && search.isSuccess && places.length === 0
            ? en.intake.step1.placeNone
            : en.intake.step1.placeHint}
      </p>
    </div>
  );
}
