/** Separa "12+" en número (12) y sufijo ("+"); null si no empieza por un número. */
export function splitStat(text: string): { value: number; suffix: string } | null {
  const m = text.match(/^(\d[\d.]*)(.*)$/);
  return m ? { value: Number(m[1].replace(/\./g, "")), suffix: m[2] } : null;
}
