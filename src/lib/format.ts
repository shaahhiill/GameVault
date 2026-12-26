/** Whole rupees. A pattern rather than Intl.NumberFormat, which takes phones about 100ms to start. */
export const formatPrice = (rupees: number) => `Rs ${String(rupees).replace(/\B(?=(\d{3})+$)/g, ',')}`;

/** Release dates have no time, so they are read as UTC to stay on the same day everywhere. */
export const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', {dateStyle: 'long', timeZone: 'UTC'});
export const formatLocalDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', {dateStyle: 'long'});

export const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
