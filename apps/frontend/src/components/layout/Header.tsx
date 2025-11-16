// RUTA: apps/frontend/src/components/layout/Header.tsx
// VERSIÓN: 1.0 - Rumo Certo
// DESCRIPCIÓN: Header principal da aplicação, com navegação responsiva e menus suspensos.

'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import type { Dictionary } from '@/lib/schemas/dictionary.schema';
import { mainNavStructure, type NavItem } from '@/lib/nav-links';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

const NavMenuItem = ({ item, label }: { item: NavItem; label: string }) => {
  if ('isSeparator' in item) {
    return <div className="h-px my-2 bg-zinc-800" />;
  }
  if (item.href) {
    return (
      <Link href={item.href} className="flex items-center gap-3 p-2 text-sm rounded-md text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors">
        {item.Icon && <item.Icon size={16} />}
        {label}
      </Link>
    );
  }
  return null;
};

type HeaderProps = {
  dictionary: Dictionary['header'];
};

export function Header({ dictionary }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLabels = useMemo(() => dictionary, [dictionary]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
            <Image src="/logo-rumo-certo.png" alt="Logo do Projeto Rumo Certo" width={40} height={40} />
            <span className="font-bold text-lg text-foreground hidden sm:inline">Projeto Rumo Certo</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {mainNavStructure.map((navGroup) => (
              <div key={navGroup.labelKey} className="relative group">
                <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-full text-zinc-300 transition-colors hover:text-white hover:bg-zinc-800">
                  {navGroup.Icon && <navGroup.Icon size={14} className="mr-1" />}
                  {navLabels[navGroup.labelKey as keyof typeof navLabels]}
                  {navGroup.children && <ChevronDown size={14} className="text-zinc-500 transition-transform group-hover:rotate-180" />}
                </button>
                {navGroup.children && (
                  <div className="absolute top-full mt-2 w-48 origin-top-left rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg p-2 space-y-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {navGroup.children.map((item) => (
                      <NavMenuItem key={item.labelKey} item={item} label={navLabels[item.labelKey as keyof typeof navLabels]} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            <Link href="/apoie" className="px-4 py-2 text-sm font-bold text-white transition-transform rounded-full bg-green-600 hover:bg-green-700 hover:scale-105">
              {dictionary.cta_apoie}
            </Link>
            <button onClick={() => setIsMenuOpen(true)} aria-label="Abrir menu" className="p-2 text-foreground md:hidden">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/80 backdrop-blur-sm" onClick={closeMenu}
          >
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute top-0 right-0 w-4/5 h-full max-w-sm p-6 bg-zinc-900" onClick={(e) => e.stopPropagation()}
            >
              <button onClick={closeMenu} aria-label="Fechar menu" className="absolute text-zinc-400 right-4 top-5">
                <X size={32} />
              </button>
              <nav className="flex flex-col items-center gap-8 mt-20">
                {mainNavStructure.map((item) => (
                  <Link key={item.labelKey} href={item.href || '#'} className="text-2xl font-semibold text-white" onClick={closeMenu}>
                    {navLabels[item.labelKey as keyof typeof navLabels]}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
