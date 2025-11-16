// =================================================================================
// APARATO: ORQUESTADOR DE LA PÁGINA PRINCIPAL
// RUTA: apps/frontend/src/app/[lang]/page.tsx
// VERSIÓN: 2.0 (Producción, Holístico)
// DESCRIPCIÓN: Este es el componente de servidor que actúa como punto de entrada
//              para la ruta raíz de la aplicación. Su única responsabilidad es
//              orquestar la página: obtiene los datos de texto necesarios
//              y los delega a los componentes de sección correspondientes.
// =================================================================================

import type { Metadata } from 'next';
import { type Locale } from '@/config/i18n.config';
import { getDictionary } from '@/lib/get-dictionary';
import { HeroSection } from '@/components/sections/homepage/HeroSection';
import { ContactMapSection } from '@/components/sections/homepage/ContactMapSection';

/**
 * Define la estructura de las propiedades que este componente de página recibe.
 * En el App Router de Next.js, los parámetros de la ruta dinámica están disponibles
 * en el objeto `params`.
 */
type HomePageProps = {
  params: { lang: Locale };
};

/**
 * Genera metadatos específicos para la página de inicio.
 * Esta función se ejecuta en el servidor durante el renderizado para
 * generar las etiquetas <title> y <meta> óptimas para SEO.
 *
 * @param params Los parámetros de la ruta, que incluyen el idioma actual.
 * @returns Un objeto de metadatos para la página.
 */
export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  // Nota: Si los metadatos necesitaran texto del diccionario, se podría llamar a
  // `getDictionary(params.lang)` aquí también. React.cache lo haría eficiente.
  return {
    title: 'Início | Projeto Rumo Certo',
    description: 'Forjando caminhos de esperança e oportunidade para a população em situação de rua de Florianópolis.',
  };
}

/**
 * El componente de servidor principal para la página de inicio.
 * Orquesta la composición de la página.
 *
 * @param props Las propiedades del componente, incluyendo los parámetros de la ruta.
 * @returns El elemento JSX que representa la página de inicio completa.
 */
export default async function HomePage({ params }: HomePageProps) {
  // 1. ADQUISICIÓN DE DATOS: Se invoca al aparato de carga de diccionarios
  //    para obtener todos los textos del idioma correspondiente.
  const dictionary = await getDictionary(params.lang);

  // 2. EXTRACCIÓN Y DISTRIBUCIÓN: Se extrae el fragmento del diccionario
  //    relevante solo para la página principal.
  const homepageDictionarySlice = dictionary.homepage;

  // 3. DELEGACIÓN DE RENDERIZADO: Se renderizan los componentes de sección,
  //    pasándoles únicamente el fragmento de datos que necesitan.
  //    Esta delegación mantiene este componente limpio y enfocado.
  return (
    <>
      <HeroSection dictionary={homepageDictionarySlice.hero} />

      {/*
        Este es el lugar designado para añadir futuras secciones.
        Por ejemplo:
        <AboutUsSection dictionary={homepageDictionarySlice.aboutUs} />
        <TeamSection dictionary={homepageDictionarySlice.team} />
      */}

      <ContactMapSection dictionary={homepageDictionarySlice.map} />
    </>
  );
}
