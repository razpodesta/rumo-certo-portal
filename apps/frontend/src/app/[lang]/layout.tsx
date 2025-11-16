// RUTA: apps/frontend/src/app/[lang]/layout.tsx
// =================================================================================
// APARATO: LAYOUT RAÍZ Y ORQUESTADOR MAESTRO (NIVELADO)
// RUTA: apps/frontend/src/app/[lang]/layout.tsx
// VERSIÓN: 2.3 (Producción, Nivelado y Documentado)
// DESCRIPCIÓN: Orquestador soberano de la aplicación. Como Server Component,
//              gestiona el ciclo de vida del renderizado: genera rutas estáticas,
//              construye metadatos para SEO, obtiene el diccionario de idioma,
//              delega los contextos al cliente y ensambla la estructura visual
//              principal de la página.
// ACCIÓN DE NIVELACIÓN: Documentación de élite que clarifica el flujo de trabajo
//                       holístico y se confirma la delegación granular de datos.
// =================================================================================

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { internationalization as i18n, type Locale } from '@/config/i18n.config';
import { fontInter, fontMontserrat } from '@/lib/fonts';
import { getDictionary } from '@/lib/get-dictionary';
import { Providers } from '@/components/layout/Providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

// 1. GENERAR: Define las rutas de idioma para la generación de páginas estáticas (SSG).
export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

// 2. CONSTRUIR: Genera metadatos dinámicos para SEO y compartición social.
export async function generateMetadata({ params }: { params: { lang: Locale } }): Promise<Metadata> {
  // Se obtiene la URL base del guardián de entorno para máxima seguridad.
  // Nota: Para usar `env` aquí, `environment.config.ts` no puede tener `'use client'`.
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:4200';

  const alternates: { [key: string]: string } = {};
  i18n.locales.forEach((locale) => {
    alternates[locale] = `${baseUrl}/${locale}`;
  });

  return {
    metadataBase: new URL(baseUrl),
    title: {
      template: '%s | Projeto Rumo Certo',
      default: 'Projeto Rumo Certo | Acolhimento e Reinserción Social',
    },
    description: 'Forjando caminhos de esperança e oportunidade para a população em situação de rua de Florianópolis.',
    alternates: {
      canonical: `${baseUrl}/${params.lang}`,
      languages: alternates,
    },
  };
}

type RootLayoutProps = {
  children: React.ReactNode;
  params: { lang: Locale };
};

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  if (!i18n.locales.includes(params.lang)) {
    notFound();
  }

  // 3. OBTENER: Carga el diccionario completo para el idioma solicitado.
  const dictionary = await getDictionary(params.lang);

  return (
    <html lang={params.lang} className={`${fontMontserrat.variable} ${fontInter.variable}`} suppressHydrationWarning>
      <head />
      <body className="bg-background text-foreground font-sans antialiased">
        {/* 4. DELEGAR: Pasa el diccionario al puente de contexto del cliente. */}
        <Providers locale={params.lang} messages={dictionary}>
          <div className="flex min-h-screen flex-col">
            {/* 5. ENSAMBLAR: Construye la UI, pasando solo los datos necesarios (slices). */}
            <Header dictionary={dictionary.header} />
            <main className="flex-grow">{children}</main>
            <Footer content={dictionary.footer} navLabels={dictionary.header} />
          </div>
        </Providers>
      </body>
    </html>
  );
}
