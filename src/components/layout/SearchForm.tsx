'use client';

import {useState} from 'react';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Search} from 'lucide-react';
import {useRouter} from 'next/navigation';

/** Works as a plain form before the scripts load. */
export function SearchForm({label = 'Site search', initial = '', onSearch, size}: {label?: string; initial?: string; onSearch?: (query: string) => void; size?: 'lg'}) {
  const [query, setQuery] = useState(initial);
  const [lastInitial, setLastInitial] = useState(initial);
  const router = useRouter();

  // Follow the address without remounting, so the field keeps focus.
  if (initial !== lastInitial) {
    setLastInitial(initial);
    setQuery(initial);
  }

  return (
    <form
      role="search"
      aria-label={label}
      action="/search/"
      style={{width: '100%'}}
      onSubmit={(event) => {
        event.preventDefault();
        router.push(`/search/?q=${encodeURIComponent(query.trim())}`);
      }}
    >
      <TextInput
        type="search"
        label="Search products"
        isLabelHidden
        htmlName="q"
        placeholder="Search"
        value={query}
        size={size}
        width="100%"
        startIcon={<Search size={18} aria-hidden />}
        enterKeyHint="search"
        autoComplete="off"
        onChange={(value) => {
          setQuery(value);
          onSearch?.(value);
        }}
      />
    </form>
  );
}
