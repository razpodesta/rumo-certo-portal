// RUTA: apps/frontend/src/components/layout/Footer.tsx
// VERSIÓN: 1.0 - Rumo Certo
// DESCRIPCIÓN: Footer potente e informativo, com navegação, informações de contato e formulário de newsletter.

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Dictionary } from '@/lib/schemas/dictionary.schema';
import { footerNavStructure } from '@/lib/nav-links';
// Debes crear este archivo con tus redes sociales
// import { socialLinks } from '@/lib/social-links';

type FooterProps = {
  content: Dictionary['footer'];
  navLabels: Dictionary['header'];
};

export function Footer({ content, navLabels }: FooterProps) {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
      className="border-t border-border bg-background text-zinc-400"
    >
      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
               <Image src="/logo-rumo-certo.png" alt="Logo do Projeto Rumo Certo" width={50} height={50} />
               <h2 className="font-bold text-xl text-white">Projeto Rumo Certo</h2>
            </div>
            <p className="max-w-xs text-sm">{content.descricao}</p>
          </div>

          {footerNavStructure.map((column) => (
            <div key={column.columnKey} className="col-span-6 md:col-span-2">
              <h3 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase">
                {content[column.columnKey as keyof typeof content]}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.labelKey}>
                    <Link href={link.href || '#'} className="flex items-center gap-2 text-sm transition-colors hover:text-white hover:underline">
                      {link.Icon && <link.Icon size={14} className="shrink-0 text-zinc-500" />}
                      <span>{navLabels[link.labelKey as keyof typeof navLabels]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-12 md:col-span-4">
             <h3 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase">
                {content.newsletter_titulo}
              </h3>
             <form className="flex w-full max-w-md gap-2 mt-4">
              <input type="email" placeholder={content.newsletter_placeholder} className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-white placeholder-zinc-500 focus:border-green-500 focus:ring-green-500" />
              <button type="submit" className="shrink-0 rounded-md bg-green-600 px-4 py-2 text-sm font-bold text-white transition-transform hover:scale-105" aria-label={content.newsletter_botao}>
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-6 border-t border-border pt-8 md:flex-row">
          <p className="text-center text-sm md:text-left">{content.direitos_reservados}</p>
          {/* <div className="flex items-center gap-4">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white">
                <Icon size={20} />
              </a>
            ))}
          </div> */}
        </div>
      </div>
    </motion.footer>
  );
}
