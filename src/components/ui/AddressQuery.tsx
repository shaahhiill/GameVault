'use client';

import {Suspense, useEffect} from 'react';
import {useSearchParams} from 'next/navigation';

type Props = {onChange: (query: string) => void};

function Reader({onChange}: Props) {
  const query = useSearchParams().toString();
  useEffect(() => onChange(query), [query, onChange]);
  return null;
}

/**
 * Reports the part of the address after "?". Next.js discards the static HTML of
 * whatever calls useSearchParams, so only this empty component does.
 */
export const AddressQuery = (props: Props) => (
  <Suspense>
    <Reader {...props} />
  </Suspense>
);
