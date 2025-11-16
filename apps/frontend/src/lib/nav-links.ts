// RUTA: apps/frontend/src/lib/nav-links.ts
// VERSIÓN: 1.0 - Rumo Certo
// DESCRIPCIÓN: Fuente de verdad centralizada para todas las estructuras de navegación de la aplicación.
//              Define los menús del Header y las columnas del Footer, adaptado a la misión del proyecto.

import type { ComponentType } from 'react';
import {
  Users,
  Target,
  Newspaper,
  HeartHandshake,
  MessageSquare,
  Mail,
  Home,
  ShieldCheck,
  Scale,
} from 'lucide-react';
import { SiWhatsapp } from '@icons-pack/react-simple-icons';

// --- DEFINICIÓN DE TIPOS UNIFICADOS ---
export interface NavLink {
  labelKey: string;
  href?: string;
  Icon?: ComponentType<{ size?: number; className?: string }>;
  children?: NavItem[];
  isNested?: boolean;
}

export interface NavSeparator { isSeparator: true; }
export type NavItem = NavLink | NavSeparator;

// --- DEFINICIÓN DE SUB-ESTRUCTURAS MODULARES ---
const quemSomosChildren: NavItem[] = [
  { labelKey: 'a_associacao', href: '/quem-somos/associacao', Icon: Home },
  { labelKey: 'nossa_equipe', href: '/quem-somos/equipe', Icon: Users },
];

const oProjetoChildren: NavItem[] = [
  { labelKey: 'metodologia', href: '/projeto/metodologia', Icon: Target },
  { labelKey: 'prestacao_contas', href: '/projeto/prestacao-contas', Icon: ShieldCheck },
];

const contatoChildren: NavItem[] = [
  { labelKey: 'fale_conosco', href: '/contato', Icon: Mail },
  { labelKey: 'whatsapp', href: 'https://wa.me/55NUMEROAQUI', Icon: SiWhatsapp }, // Reemplazar con el número real
];

// --- ESTRUCTURA PRINCIPAL DE NAVEGACIÓN (HEADER) ---
export const mainNavStructure: NavLink[] = [
  { labelKey: 'quem_somos', children: quemSomosChildren, Icon: Users },
  { labelKey: 'o_projeto', children: oProjetoChildren, Icon: Target },
  { labelKey: 'noticias', href: '/noticias', Icon: Newspaper },
  { labelKey: 'parceiros', href: '/parceiros', Icon: HeartHandshake },
  { labelKey: 'contato', children: contatoChildren, Icon: MessageSquare },
];

// --- ESTRUCTURA DE NAVEGACIÓN (FOOTER) ---
const footerNavColumn: NavLink[] = [
  { labelKey: 'quem_somos', href: '/quem-somos' },
  { labelKey: 'o_projeto', href: '/projeto' },
  { labelKey: 'noticias', href: '/noticias' },
  { labelKey: 'contato', href: '/contato' },
];

const footerProjetoColumn: NavLink[] = [
  { labelKey: 'metodologia', href: '/projeto/metodologia' },
  { labelKey: 'nossa_equipe', href: '/quem-somos/equipe' },
  { labelKey: 'parceiros', href: '/parceiros' },
];

const footerLegalColumn: NavLink[] = [
  { labelKey: 'politica_privacidade', href: '/legal/politica-de-privacidade', Icon: ShieldCheck },
  { labelKey: 'termos_de_uso', href: '/legal/termos-de-uso', Icon: Scale },
];

export const footerNavStructure = [
  { columnKey: 'coluna_navegacao', links: footerNavColumn },
  { columnKey: 'coluna_projeto', links: footerProjetoColumn },
  { columnKey: 'coluna_legal', links: footerLegalColumn },
];
