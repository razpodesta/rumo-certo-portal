// RUTA: apps/frontend/src/lib/fonts.ts
// VERSIÓN: 1.0 - Rumo Certo
// DESCRIPCIÓN: Módulo centralizado para la carga y configuración de fuentes locales
//              utilizando next/font, garantizando el máximo rendimiento y evitando layout shifts.

import localFont from 'next/font/local';

// Montserrat para títulos (font-display)
export const fontMontserrat = localFont({
  src: [
    {
      path: '../fonts/Montserrat-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/Montserrat-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-display', // Variable CSS para Tailwind
  display: 'swap',
});

// Inter para el cuerpo del texto (font-sans)
export const fontInter = localFont({
  src: '../fonts/Inter-Variable.woff2',
  variable: '--font-sans', // Variable CSS para Tailwind
  display: 'swap',
});
