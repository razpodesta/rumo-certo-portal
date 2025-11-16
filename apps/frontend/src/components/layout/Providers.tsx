// RUTA: apps/frontend/src/components/layout/Providers.tsx
// =================================================================================
// APARATO: PUENTE DE CONTEXTO DE CLIENTE (NIVELADO)
// RUTA: apps/frontend/src/components/layout/Providers.tsx
// VERSIÓN: 1.1 (Producción, Documentación de Élite)
// DESCRIPCIÓN: Componente de cliente que actúa como el puente entre el entorno
//              del servidor y el cliente. Encapsula todos los proveedores de
//              contexto (i18n, theming), disponibilizando estados globales y
//              funciones para todos los componentes interactivos de la aplicación.
// =================================================================================

'use client';

import { ThemeProvider } from 'next-themes';
import { NextIntlClientProvider } from 'next-intl';

type ProvidersProps = {
  children: React.ReactNode;
  locale: string;
  messages: any; // next-intl gestiona la seguridad de tipo internamente.
};

/**
 * Renderiza los proveedores de contexto necesarios para la aplicación.
 * @param {React.ReactNode} children - Los componentes hijos que tendrán acceso a los contextos.
 * @param {string} locale - El idioma actual, recibido desde el Server Component padre.
 * @param {any} messages - El objeto de diccionario, recibido desde el Server Component padre.
 */
export function Providers({ children, locale, messages }: ProvidersProps) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        {children}
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
