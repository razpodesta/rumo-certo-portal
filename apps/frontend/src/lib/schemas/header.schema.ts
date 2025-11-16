import { z } from 'zod';

export const headerSchema = z.object({
  quem_somos: z.string(),
  a_associacao: z.string(),
  nossa_equipe: z.string(),
  o_projeto: z.string(),
  metodologia: z.string(),
  prestacao_contas: z.string(),
  noticias: z.string(),
  parceiros: z.string(),
  contato: z.string(),
  fale_conosco: z.string(),
  whatsapp: z.string(),
  cta_apoie: z.string(),
});
