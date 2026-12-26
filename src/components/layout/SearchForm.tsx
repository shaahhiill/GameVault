'use client';

import {useId, useLayoutEffect, useRef, useState, type KeyboardEvent} from 'react';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Search} from 'lucide-react';
import {useRouter} from 'next/navigation';
import {searchProducts} from '@/lib/catalogue';
import {plural} from '@/lib/format';
import {BagThumbnail} from '../cart/BagDrawer';
import {Price} from '../product/Price';
import styles from './SearchForm.module.css';

const MAX_SHOWN = 6;

/** Shows matches while typing. Works as a plain form before the scripts load. */
export function SearchForm({label = 'Site search', initial = '', size}: {label?: string; initial?: string; size?: 'lg'}) {
  const [query, setQuery] = useState(initial);
  const [lastInitial, setLastInitial] = useState(initial);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const router = useRouter();
  const id = useId();
  const form = useRef<HTMLFormElement>(null);

  // On a slow phone people can type before the scripts load. React would clear those words.
  useLayoutEffect(() => {
    const early = form.current?.querySelector('input')?.value;
    if (!early) return;
    setQuery(early);
    setIsOpen(true);
  }, []);

  // Follow the address without remounting, so the field keeps focus.
  if (initial !== lastInitial) {
    setLastInitial(initial);
    setQuery(initial);
  }

  const text = query.trim();
  const isShown = isOpen && text !== '';
  const found = isShown ? searchProducts(text) : [];
  const shown = found.slice(0, MAX_SHOWN);
  const resultsHref = `/search/?q=${encodeURIComponent(text)}`;
  const options = [...shown.map(({slug}) => `/product/${slug}/`), ...(found.length > shown.length ? [resultsHref] : [])];

  const close = () => {
    setIsOpen(false);
    setActive(-1);
  };
  const go = (href: string) => {
    close();
    router.push(href);
  };
  const move = (index: number) => {
    setActive(index);
    document.getElementById(`${id}-${index}`)?.scrollIntoView({block: 'nearest'});
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // Enter and the arrows belong to the keyboard's own list while it composes a word.
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape' && isShown) {
      event.preventDefault();
      close();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!text) return;
      event.preventDefault();
      if (!isShown) setIsOpen(true);
      else if (options.length > 0) {
        // -1 is the field itself, so the arrows can always return to the typed words.
        const places = options.length + 1;
        move(((active + 1 + (event.key === 'ArrowDown' ? 1 : -1) + places) % places) - 1);
      }
    } else if (event.key === 'Enter' && isShown && options[active]) {
      event.preventDefault();
      go(options[active]);
    }
  };

  const option = (index: number) => ({
    id: `${id}-${index}`,
    role: 'option',
    'aria-selected': index === active,
    className: styles.option,
    onMouseMove: () => setActive(index),
    onClick: () => go(options[index]!),
  });

  return (
    <form
      ref={form}
      className={styles.form}
      role="search"
      aria-label={label}
      action="/search/"
      onSubmit={(event) => {
        event.preventDefault();
        go(resultsHref);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <TextInput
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
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={isShown && options.length > 0}
        aria-controls={isShown && options.length > 0 ? `${id}-list` : undefined}
        aria-activedescendant={isShown && active >= 0 ? `${id}-${active}` : undefined}
        onKeyDown={onKeyDown}
        onChange={(value) => {
          setQuery(value);
          setActive(-1);
          setIsOpen(true);
        }}
      />
      <p className="visually-hidden" role="status">
        {isShown && found.length > 0 && `${plural(found.length, 'match', 'matches')}. Use the arrow keys to choose.`}
      </p>
      {isShown && (
        // Keeps the focus in the field while the list is pressed or scrolled.
        <section className={styles.panel} aria-label="Matching products" onMouseDown={(event) => event.preventDefault()}>
          {options.length === 0 ? (
            <p className={styles.none} role="status">
              Nothing matches “{text}”
            </p>
          ) : (
            <ul id={`${id}-list`} role="listbox" aria-label="Matching products">
              {shown.map((product, index) => (
                <li key={product.slug} {...option(index)}>
                  <BagThumbnail image={product.image} isPhoto={product.category !== 'game'} size={48} />
                  <strong className={styles.name}>{product.name}</strong>
                  <Price product={product} className={styles.price} />
                </li>
              ))}
              {found.length > shown.length && (
                <li {...option(shown.length)} data-all>
                  See all {found.length} results
                </li>
              )}
            </ul>
          )}
        </section>
      )}
    </form>
  );
}
