import { describe, expect, it } from 'vitest';
import { projects } from '@/lib/site-data';
import logo from '@/assets/embedded/logo';
import symbol from '@/assets/embedded/symbol';
import studio from '@/assets/embedded/studio';

describe('visuels autonomes du site', () => {
  it.each([
    ['logo', logo],
    ['symbole', symbol],
    ['image d’accueil', studio],
  ])('inclut %s sans adresse de stockage', (_name, source) => {
    expect(source).toMatch(/^data:image\/(svg\+xml|webp);base64,/);
    expect(source).not.toContain('/__l5e/');
  });

  it('inclut chaque visuel de réalisation dans les fichiers du site', () => {
    expect(projects).toHaveLength(12);
    for (const project of projects) {
      if (project.image) {
        expect(project.image).toMatch(/^data:image\/webp;base64,/);
        expect(project.image).not.toContain('/__l5e/');
      }
    }
  });
});
