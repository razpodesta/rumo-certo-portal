// RUTA: apps/frontend/src/components/sections/homepage/HeroSection.tsx
// VERSIÓN: 1.0 - Rumo Certo
// DESCRIPCIÓN: Seção de herói com carrossel de tela cheia que conta a história do projeto.

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { EmblaCarouselType, EmblaOptionsType } from 'embla-carousel';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Dictionary } from '@/lib/schemas/dictionary.schema';

const carouselItems = [
  { id: 'slide-01', titleKey: 'slide1_titulo', subtitleKey: 'slide1_subtitulo', imageUrl: '/images/hero/slide-01.jpg' },
  { id: 'slide-02', titleKey: 'slide2_titulo', subtitleKey: 'slide2_subtitulo', imageUrl: '/images/hero/slide-02.jpg' },
  { id: 'slide-03', titleKey: 'slide3_titulo', subtitleKey: 'slide3_subtitulo', imageUrl: '/images/hero/slide-03.jpg' },
  { id: 'slide-04', titleKey: 'slide4_titulo', subtitleKey: 'slide4_subtitulo', imageUrl: '/images/hero/slide-04.jpg' },
  { id: 'slide-05', titleKey: 'slide5_titulo', subtitleKey: 'slide5_subtitulo', imageUrl: '/images/hero/slide-05.jpg' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } };

const DotButton = ({ selected, onClick }: { selected: boolean; onClick: () => void }) => (
    <button
        className={`h-2.5 w-2.5 rounded-full transition-all duration-500 ease-out ${selected ? 'bg-white w-8' : 'bg-white/40 hover:bg-white/70'}`}
        type="button" onClick={onClick}
    />
);

type HeroSectionProps = {
    dictionary: Dictionary['homepage']['hero'];
};

export function HeroSection({ dictionary }: HeroSectionProps) {
    const options: EmblaOptionsType = { loop: true };
    const [emblaRef, emblaApi] = useEmblaCarousel(options, [ Fade(), Autoplay({ delay: 8000, stopOnInteraction: false })]);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);
    const onSelect = useCallback((emblaApiInstance: EmblaCarouselType) => setSelectedIndex(emblaApiInstance.selectedScrollSnap()), []);

    useEffect(() => {
        if (emblaApi) emblaApi.on('select', onSelect);
        return () => { if (emblaApi) emblaApi.off('select', onSelect) };
    }, [emblaApi, onSelect]);

    return (
        <section className="relative h-screen w-full overflow-hidden bg-black">
            <div className="overflow-hidden h-full" ref={emblaRef}>
                <div className="flex h-full">
                    {carouselItems.map((item, index) => (
                        <div className="relative min-w-0 flex-[0_0_100%]" key={item.id}>
                            <div className="absolute inset-0">
                                <Image src={item.imageUrl} alt={dictionary[item.titleKey as keyof typeof dictionary]} fill className="object-cover" priority={index === 0} sizes="100vw" />
                            </div>
                            <div className="absolute inset-0 bg-black/50" />
                            <div className="relative z-10 flex h-full flex-col justify-center p-8 text-white">
                                <div className="container mx-auto">
                                    <motion.div
                                        initial="hidden" animate={index === selectedIndex ? "visible" : "hidden"} variants={containerVariants}
                                        className="max-w-3xl"
                                    >
                                        <motion.h1 variants={itemVariants} className="font-bold text-4xl md:text-6xl leading-tight">
                                          {dictionary[item.titleKey as keyof typeof dictionary]}
                                        </motion.h1>
                                        <motion.p variants={itemVariants} className="mt-4 text-lg md:text-xl text-zinc-300">
                                          {dictionary[item.subtitleKey as keyof typeof dictionary]}
                                        </motion.p>
                                        <motion.div variants={itemVariants} className="mt-8">
                                            <Link href="/projeto/metodologia" className="inline-flex items-center gap-2 rounded-full bg-green-600 px-8 py-4 text-base font-bold text-white transition-transform hover:scale-105">
                                                {dictionary.cta_saiba_mais}
                                                <ArrowRight size={20} />
                                            </Link>
                                        </motion.div>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {carouselItems.map((_, index) => <DotButton key={index} selected={index === selectedIndex} onClick={() => scrollTo(index)} />)}
            </div>
        </section>
    );
}
