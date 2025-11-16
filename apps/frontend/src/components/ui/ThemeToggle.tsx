// RUTA: apps/frontend/src/components/ui/ThemeToggle.tsx
// VERSIÓN: 1.0 - Rumo Certo
// DESCRIPCIÓN: Componente de cliente para alternar entre os temas claro e escuro.

'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // Evita hydration mismatch renderizando um placeholder no servidor
    return <div className="flex h-10 w-10 items-center justify-center rounded-full" />;
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
      aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
    >
      {isDark ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
}
