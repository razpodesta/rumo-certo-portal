// =================================================================================
// APARATO: CLIENTE DE SUPABASE (NIVELADO)
// RUTA: lib/supabaseClient.ts
// VERSIÓN: 1.1 (Producción, Refactorizado)
// DESCRIPCIÓN: Instancia única del cliente de Supabase. Centraliza la creación
//              del cliente para ser reutilizado en toda la aplicación.
//
// ACCIÓN DE NIVELACIÓN: Se eliminaron las aserciones de riesgo '!' y se
//                       reemplazaron por el consumo del objeto 'env' validado
//                       por Zod, garantizando la seguridad y el cumplimiento
//                       del Pilar X de los 12 Pilares.
// =================================================================================

import { createClient } from '@supabase/supabase-js';
import { env } from '@/config/environment.config'; // Importa el guardián de entorno

/**
 * Cliente de Supabase inicializado con credenciales validadas y seguras.
 * Expórtalo para usarlo en cualquier parte de tu aplicación para interactuar
 * con tu base de datos, autenticación, almacenamiento, etc.
 *
 * @example
 * import { supabase } from '@/lib/supabaseClient';
 *
 * const fetchUsers = async () => {
 *   const { data, error } = await supabase.from('users').select('*');
 *   if (error) console.error('Error fetching users:', error);
 *   return data;
 * };
 */
export const supabase = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
