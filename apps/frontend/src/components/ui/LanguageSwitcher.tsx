// =================================================================================
// APARATO: SELECTOR DE IDIOMA
// RUTA: apps/frontend/src/components/ui/LanguageSwitcher.tsx
// VERSIÓN: 1.1 (Producción, Alineado)
// DESCRIPCIÓN: Componente de cliente que permite al usuario cambiar el idioma de la
//              aplicación, reconstruyendo la URL actual con el nuevo prefijo de idioma.
// =================================================================================

'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useIntl } from 'next-intl';
import { Globe } from 'lucide-react';

// Importación corregida: Se importa 'internationalization' y se le da un alias local 'i18n'.
import { internationalization as i18n, type Locale } from '@/config/i18n.config';
import type { LanguageSwitcherDict } from '@/lib/schemas/language_switcher.schema';

export function LanguageSwitcher() {
  const translate = useIntl();
  const dictionary: LanguageSwitcherDict = translate('language_switcher') as any;

  const [isOpen, setIsOpen] = useState(false);
  const currentPathname = usePathname();
  const dropdownReference = useRef<HTMLDivElement>(null);

  const getRedirectedPathname = (targetLocale: Locale) => {
    if (!currentPathname) return '/';
    const segments = currentPathname.split('/');
    segments[1] = targetLocale;
    return segments.join('/');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownReference.current && !dropdownReference.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownReference} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center p-2 rounded-full text-zinc-400 hover:bg-zinc-800 transition-colors"
        aria-label={dictionary.label}
      >
        <Globe size={20} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full right-0 mt-2 w-max origin-top-right rounded-lg bg-zinc-900 border border-zinc-800 shadow-lg z-50"
          >
            <div className="p-1">
              {i18n.locales.map((locale) => (
                <Link
                  key={locale}
                  href={getRedirectedPathname(locale)}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 w-full p-2 text-left text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-md transition-colors"
                >
                  <span>{dictionary[locale]}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
