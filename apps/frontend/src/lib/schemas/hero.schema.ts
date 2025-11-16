import { z } from 'zod';

export const heroSchema = z.object({
  slide1_titulo: z.string(),
  slide1_subtitulo: z.string(),
  slide2_titulo: z.string(),
  slide2_subtitulo: z.string(),
  slide3_titulo: z.string(),
  slide3_subtitulo: z.string(),
  slide4_titulo: z.string(),
  slide4_subtitulo: z.string(),
  slide5_titulo: z.string(),
  slide5_subtitulo: z.string(),
  cta_saiba_mais: z.string(),
});
