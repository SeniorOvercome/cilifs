// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** JSON with object keys sorted, so two equal values always give the same text. */
export function stableStringify(value: unknown): string {
  return JSON.stringify(value, (_key, v) => {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      return Object.keys(v as Record<string, unknown>)
        .sort()
        .reduce<Record<string, unknown>>((out, k) => {
          const item = (v as Record<string, unknown>)[k];
          if (item !== undefined) out[k] = item;
          return out;
        }, {});
    }
    return v;
  });
}
