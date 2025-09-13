import { z } from 'zod';

export const projectFormSchema = z.object({
  name: z
    .string()
    .min(1, 'Nome do projeto é obrigatório')
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(50, 'Nome deve ter no máximo 50 caracteres')
    .trim(),
  
  client: z
    .string()
    .max(50, 'Cliente deve ter no máximo 50 caracteres')
    .optional()
    .or(z.literal('')),
  
  description: z
    .string()
    .max(200, 'Descrição deve ter no máximo 200 caracteres')
    .optional()
    .or(z.literal('')),
});

export type ProjectFormData = z.infer<typeof projectFormSchema>;
