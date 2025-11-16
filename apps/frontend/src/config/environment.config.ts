// =================================================================================
// APARATO: GUARDIÁN DE VARIABLES DE ENTORNO (NUEVO)
// RUTA: apps/frontend/src/config/environment.config.ts
// VERSIÓN: 1.0 (Producción, Soberano)
// DESCRIPCIÓN: Este módulo es la Única Fuente de Verdad (SSoT) para las
//              variables de entorno. Utiliza Zod para validar la presencia y
//              el formato de todas las variables requeridas al inicio de la
//              aplicación, previniendo fallos en tiempo de ejecución.
//              Cumple con el Pilar X de los 12 Pilares Consolidados.
// =================================================================================

import { z } from 'zod';

/**
 * Define el esquema de validación para las variables de entorno.
 * Este es el contrato que el entorno de ejecución DEBE cumplir.
 */
const environmentSchema = z.object({
  // Variables públicas, prefijadas con NEXT_PUBLIC_
  NEXT_PUBLIC_BASE_URL: z.string().url('La URL base debe ser una URL válida.'),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url('La URL de Supabase debe ser una URL válida.'),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1, 'La clave anónima de Supabase no puede estar vacía.'),

  // Variables del lado del servidor (si las hubiera en el futuro)
  // DATABASE_URL: z.string().url(),
});

/**
 * Intenta parsear y validar las variables de entorno actuales.
 * Si alguna variable falta o es inválida, el proceso de build/arranque fallará
 * inmediatamente, lo cual es el comportamiento deseado (fail-fast).
 */
const parsedEnvironment = environmentSchema.safeParse(process.env);

if (!parsedEnvironment.success) {
  console.error(
    '❌ Variables de entorno inválidas:',
    parsedEnvironment.error.flatten().fieldErrors,
  );
  throw new Error('Faltan variables de entorno requeridas o son inválidas.');
}

/**
 * Exporta el objeto de entorno validado y 100% tipado.
 * Este es el único objeto que el resto de la aplicación debe usar para
 * acceder a las variables de entorno.
 */
export const env = parsedEnvironment.data;
