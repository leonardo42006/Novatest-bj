import { createServerFn } from '@tanstack/react-start';
import { leadSchema } from './lead-schema';

export const submitLead = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => leadSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('leads').insert({ nom: data.nom, email: data.email, telephone: data.telephone, besoin: data.besoin, budget: data.budget, message: data.message, consentement: data.consentement });
    if (error) throw new Error('Votre demande n’a pas pu être enregistrée. Veuillez réessayer.');
    return { success: true };
  });