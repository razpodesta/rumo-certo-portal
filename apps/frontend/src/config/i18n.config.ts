// RUTA: apps/frontend/src/config/i18n.config.ts
// =================================================================================
// APARATO: CONTRATO SOBERANO DE INTERNACIONALIZACIÓN (NIVELADO)
// RUTA: apps/frontend/src/config/i18n.config.ts
// VERSIÓN: 1.1 (Producción, Documentación de Élite)
// DESCRIPCIÓN: Este archivo es la Única Fuente de Verdad (SSoT) para la
//              configuración de idiomas en toda la aplicación. Define el tipo
//              'Locale' y la configuración que gobiernan el middleware, la
//              generación de páginas estáticas y los componentes de UI.
//              Su inmutabilidad es crítica para la estabilidad del sistema.
// =================================================================================

/**
 * Define un tipo estricto para los códigos de idioma soportados.
 * Utilizar este tipo en toda la aplicación previene errores de tipeo
 * y asegura que solo se utilicen idiomas válidos. Es el contrato
 * que todo el sistema i18n debe respetar.
 */
export type Locale = 'pt-BR' | 'es-ES' | 'en-US';

/**
 * Define la estructura del objeto de configuración de internacionalización.
 */
interface InternationalizationConfig {
  defaultLocale: Locale;
  locales: Locale[];
}

/**
 * Objeto de configuración principal para la internacionalización (i18n).
 * Expórtalo para ser utilizado por el middleware, los layouts y cualquier
 * otro componente que necesite conocer los idiomas disponibles.
 */
export const internationalization: InternationalizationConfig = {
  /**
   * El idioma que se mostrará si no se puede determinar la preferencia
   * del usuario o si se accede a una ruta sin prefijo de idioma.
   */
  defaultLocale: 'pt-BR',

  /**
   * Una lista de todos los idiomas que la aplicación soporta oficialmente.
   * El middleware utilizará esta lista para validar las rutas de idioma.
   */
  locales: ['pt-BR', 'es-ES', 'en-US'],
};
