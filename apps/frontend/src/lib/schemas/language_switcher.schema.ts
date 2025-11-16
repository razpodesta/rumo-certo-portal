// RUTA: apps/frontend/src/lib/schemas/language_switcher.schema.ts
// VERSIÓN: 1.0 - Rumo Certo
// DESCRIPCIÓN: Contrato de datos para los textos del componente de cambio de idioma.

import { z } from 'zod';

export const languageSwitcherSchema = z.object({
  label: z.string(),
  'pt-BR': z.string(),
  'es-ES': z.string(),
  'en-US': z.string(),
});

export type LanguageSwitcherDict = z.infer<typeof languageSwitcherSchema>;
