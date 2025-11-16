import { z } from 'zod';

export const footerSchema = z.object({
  descricao: z.string(),
  newsletter_titulo: z.string(),
  newsletter_placeholder: z.string(),
  newsletter_botao: z.string(),
  coluna_navegacao: z.string(),
  coluna_projeto: z.string(),
  coluna_legal: z.string(),
  direitos_reservados: z.string(),
  politica_privacidade: z.string(),
  termos_de_uso: z.string(),
});
