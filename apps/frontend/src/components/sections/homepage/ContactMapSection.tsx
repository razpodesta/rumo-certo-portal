// RUTA: apps/frontend/src/components/sections/homepage/ContactMapSection.tsx
// VERSIÓN: 1.0 - Rumo Certo
// DESCRIPCIÓN: Seção com mapa do Google incorporado para mostrar a localização do projeto.

'use client';

import { motion } from 'framer-motion';
import type { Dictionary } from '@/lib/schemas/dictionary.schema';

type ContactMapSectionProps = {
  dictionary: Dictionary['homepage']['map'];
};

export function ContactMapSection({ dictionary }: ContactMapSectionProps) {
  return (
    <section className="w-full py-20 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center mb-12"
        >
          <h2 className="font-bold text-3xl sm:text-4xl text-foreground">
            {dictionary.titulo}
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            {dictionary.subtitulo}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden border border-border shadow-lg"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3536.216297351664!2d-48.5630541849402!3d-27.5866189828424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9527370a59b6cfc9%3A0x232d328399b15801!2sPassarela%20do%20Samba%20Nego%20Quirido!5e0!3m2!1spt-BR!2sbr!4v1670000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização da Passarela da Cidadania"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
