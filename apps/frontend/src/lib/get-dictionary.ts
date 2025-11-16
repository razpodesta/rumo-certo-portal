// =================================================================================
// APARATO: CARGADOR DE DICCIONARIOS DE INTERNACIONALIZACIÓN (NIVELADO)
// RUTA: apps/frontend/src/lib/get-dictionary.ts
// VERSIÓN: 1.1 (Producción, Corregido)
// DESCRIPCIÓN: Este módulo es responsable de cargar de forma segura y eficiente
//              los diccionarios de idioma generados por el script de pre-build.
//              Utiliza importación dinámica y cacheo para un rendimiento óptimo.
//
// ACCIÓN DE NIVELACIÓN: Corregida la ruta de importación dinámica para alinearse
//                       con la ubicación de salida del script de pre-build y
//                       el alias de ruta soberano '@'.
// =================================================================================

import 'server-only';
import { cache } from 'react';
import type { Locale } from '@/config/i18n.config';
import type { Dictionary } from './schemas/dictionary.schema';

// Define un mapa que asocia cada 'locale' con la función de importación dinámica.
// Esto permite a TypeScript entender y precargar la información de los módulos.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  'pt-BR': () => import('@/dictionaries/pt-BR.json').then((module) => module.default),
  'es-ES': () => import('@/dictionaries/es-ES.json').then((module) => module.default),
  'en-US': () => import('@/dictionaries/en-US.json').then((module) => module.default),
};

/**
 * Obtiene el contenido del diccionario para un idioma específico.
 * La función está envuelta en `React.cache` para asegurar que la operación de
 * importación dinámica solo se ejecute una vez por solicitud, incluso si
 * múltiples componentes del servidor la invocan.
 *
 * @param locale El código del idioma para el cual se cargará el diccionario.
 * @returns Una promesa que se resuelve con el objeto del diccionario.
 */
export const getDictionary = cache(async (locale: Locale): Promise<Dictionary> => {
  const loadDictionary = dictionaries[locale] ?? dictionaries['pt-BR'];
  return loadDictionary();
});
