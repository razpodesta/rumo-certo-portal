// RUTA: apps/frontend/middleware.ts
// =================================================================================
// APARATO: MIDDLEWARE DE SOLICITUDES (NIVELADO)
// RUTA: apps/frontend/middleware.ts
// VERSIÓN: 2.1 (Producción, Documentación de Élite)
// DESCRIPCIÓN: Este middleware intercepta las solicitudes entrantes para gestionar
//              dos responsabilidades críticas:
//              1. Soberanía de Internacionalización: Asegura que cada ruta tenga
//                 un prefijo de idioma válido, redirigiendo si es necesario.
//              2. Guardián de Seguridad (Futuro): Prepara la lógica para
//                 proteger rutas basado en la autenticación del usuario.
//
// ACCIÓN DE NIVELACIÓN: Documentación elevada a nivel de manifiesto para
//                       clarificar su rol holístico como guardián de la entrada.
// =================================================================================

import { NextResponse, type NextRequest } from 'next/server';
import { match as matchLocale } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';
import { internationalization, type Locale } from './src/config/i18n.config';

/**
 * Determina el idioma preferido del usuario a partir de las cabeceras HTTP.
 * Utiliza una negociación de contenido estándar para comparar las preferencias
 * del usuario (Accept-Language) con los idiomas soportados por la aplicación.
 *
 * @param request La solicitud entrante de Next.js.
 * @returns El código de idioma (Locale) más adecuado.
 */
function getPreferredLocaleFromRequest(request: NextRequest): Locale {
  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  const supportedLocales: string[] = [...internationalization.locales];
  const userLanguages = new Negotiator({ headers: negotiatorHeaders }).languages();

  const locale = matchLocale(userLanguages, supportedLocales, internationalization.defaultLocale);
  return locale as Locale;
}

/**
 * La función principal del middleware. Se ejecuta en cada solicitud que
 * coincida con el `config.matcher`.
 *
 * @param request La solicitud entrante de Next.js.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // --- RESPONSABILIDAD 1: GESTIÓN DE INTERNACIONALIZACIÓN ---
  // Verifica si a la ruta le falta un prefijo de idioma soportado.
  const pathnameIsMissingLocale = internationalization.locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  // Si a la ruta le falta el prefijo, se redirige a la URL correcta,
  // utilizando el idioma detectado de las preferencias del usuario.
  if (pathnameIsMissingLocale) {
    const preferredLocale = getPreferredLocaleFromRequest(request);
    const newUrl = new URL(`/${preferredLocale}${pathname.startsWith('/') ? '' : ''}${pathname}`, request.url);
    return NextResponse.redirect(newUrl);
  }

  // --- RESPONSABILIDAD 2: GUARDIÁN DE RUTAS (LÓGICA FUTURA) ---
  // Este es el lugar designado para implementar la lógica de autenticación
  // y autorización.
  // Ejemplo:
  // const isAuthenticated = checkUserAuthentication(request);
  // if (pathname.startsWith('/dashboard') && !isAuthenticated) {
  //   return NextResponse.redirect(new URL('/login', request.url));
  // }

  // Si ninguna regla se aplica, la solicitud continúa su curso normal.
  return NextResponse.next();
}

/**
 * Configuración que especifica en qué rutas se debe ejecutar el middleware.
 * Esta optimización es crucial: excluye rutas de assets estáticos y de la API
 * para evitar ejecuciones innecesarias, mejorando el rendimiento global.
 */
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|assets|favicon.ico|sw.js).*)',
  ],
};
