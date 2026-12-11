import { z } from 'zod';

export const projectTypes = ['Site vitrine', 'E-commerce', 'Portfolio', 'Application web', 'Design et identité', 'Community management', 'Refonte de site'] as const;
export const budgets = ['À définir ensemble'] as const;
export const leadSchema = z.object({
  nom: z.string().trim().min(2, 'Indiquez votre nom.').max(100),
  email: z.string().trim().email('Indiquez un e-mail valide.').max(255),
  telephone: z.string().trim().min(8, 'Indiquez votre numéro.').max(30).regex(/^[+\d\s().-]+$/, 'Numéro de téléphone invalide.'),
  besoin: z.enum(projectTypes),
  budget: z.enum(budgets),
  message: z.string().trim().min(10, 'Décrivez votre projet en quelques mots.').max(3000),
  consentement: z.literal(true, { errorMap: () => ({ message: 'Votre consentement est nécessaire.' }) }),
  website: z.string().max(0).default(''),
});