import { describe, it, expect } from 'vitest';
import { leadSchema } from '@/lib/lead-schema';
const valid={nom:'Test vérification',email:'verification@example.com',telephone:'+229 0100000000',besoin:'Site vitrine',budget:'À définir ensemble',message:'Demande de devis de vérification.',consentement:true};
describe('Quote consent and input validation',()=>{
 it('requires explicit consent before storing a lead',()=>{expect(leadSchema.safeParse({...valid,consentement:false}).success).toBe(false);expect(leadSchema.safeParse(valid).success).toBe(true);});
 it('rejects invalid email addresses',()=>{expect(leadSchema.safeParse({...valid,email:'invalid'}).success).toBe(false);});
 it('rejects unexpected project types',()=>{expect(leadSchema.safeParse({...valid,besoin:'Unknown'}).success).toBe(false);});
 it('accepts only a budget to define together, with no public price',()=>{expect(leadSchema.safeParse(valid).success).toBe(true);expect(leadSchema.safeParse({...valid,budget:'Essentiel'}).success).toBe(false);});
 it('rejects filled bot fields',()=>{expect(leadSchema.safeParse({...valid,website:'spam'}).success).toBe(false);});
});
