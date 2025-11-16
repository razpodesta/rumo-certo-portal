// RUTA: apps/rumo-certo-frontend/src/app/[lang]/restricted/page.tsx
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export default function RestrictedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center px-4">
      <ShieldAlert className="w-24 h-24 text-yellow-500" />
      <h1 className="mt-4 text-3xl font-semibold text-foreground">Acceso Restringido</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        No tienes permiso para ver esta página. Por favor, inicia sesión si crees que es un error.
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
