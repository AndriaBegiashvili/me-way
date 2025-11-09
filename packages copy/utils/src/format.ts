export const money = (n: number, currency = "USD") =>
    new Intl.NumberFormat(undefined, { style: "currency", currency }).format(n);
  
  export const title = (s: string) =>
    s.replace(/\s+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase());
  