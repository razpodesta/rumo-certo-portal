/**
 * @fileoverview Instancia única del cliente de Supabase.
 * Este archivo centraliza la creación del cliente de Supabase para que pueda ser
 * reutilizado en toda la aplicación, tanto en el lado del cliente como en el del servidor.
 * Utiliza las variables de entorno públicas definidas en .env.local.
 */

import { createClient } from '@supabase/supabase-js';

// Obtenemos la URL del proyecto Supabase desde las variables de entorno.
// Con '@types/node' instalado, TypeScript ahora entiende qué es 'process.env'.
// El '!' al final le indica a TypeScript que estamos seguros de que esta variable
// existirá en el entorno de ejecución, ya que es fundamental para la aplicación.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

// Obtenemos la clave anónima (pública) de Supabase desde las variables de entorno.
// TypeScript ahora reconoce 'process.env' sin errores.
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/**
 * Cliente de Supabase inicializado.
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
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
