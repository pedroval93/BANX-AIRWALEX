// El nombre que el admin le pone a cada tarjeta y que sale impreso en ella.

/** Lo que cabe en una línea de la tarjeta (el mismo tope que usan las tarjetas físicas). */
export const HOLDER_NAME_MAX = 26;

/** Limpia los espacios. Vacío quiere decir "quitar el nombre". */
export function parseHolderName(raw: string): { name: string | null } | { error: string } {
  const name = raw.trim().replace(/\s+/g, " ");
  if (!name) return { name: null };
  if (name.length > HOLDER_NAME_MAX) return { error: `Máximo ${HOLDER_NAME_MAX} caracteres.` };
  return { name };
}
