// RUTA: apps/rumo-certo-frontend/src/app/[lang]/not-found.tsx

import Link from 'next/link';

// Esta página no necesita traducciones complejas, ya que es genérica.
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center px-4">
      <h1 className="text-9xl font-bold text-primary">404</h1>
      <h2 className="mt-4 text-3xl font-semibold text-foreground">Página No Encontrada</h2>
      <p className="mt-2 text-lg text-muted-foreground">
        Lo sentimos, no pudimos encontrar la página que estás buscando.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white transition-transform rounded-full bg-green-600 hover:bg-green-700 hover:scale-105"
      >
        Volver al Inicio
      </Link>
    </div>
  );
}
