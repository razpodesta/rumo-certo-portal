// RUTA: apps/rumo-certo-frontend/src/app/[lang]/error.tsx
'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Opcional: Registrar el error en un servicio de monitoreo
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center px-4">
      <h2 className="text-3xl font-semibold text-foreground">Algo salió mal</h2>
      <p className="mt-2 text-lg text-muted-foreground">
        Ocurrió un error inesperado al procesar tu solicitud.
      </p>
      <button
        onClick={() => reset()}
        className="mt-8 inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white transition-transform rounded-full bg-blue-600 hover:bg-blue-700 hover:scale-105"
      >
        Intentar de Nuevo
      </button>
    </div>
  );
}
