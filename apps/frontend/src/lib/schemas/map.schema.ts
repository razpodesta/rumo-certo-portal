import { z } from 'zod';

export const mapSchema = z.object({
  titulo: z.string(),
  subtitulo: z.string(),
});
