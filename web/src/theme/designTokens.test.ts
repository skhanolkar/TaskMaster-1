import { designTokens, getFocusRing, getCardStyles } from './designTokens';

describe('design tokens mapping', () => {
  it('exposes expected palette values', () => {
    expect(designTokens.palette.surface.card).toMatch(/^#/);
    expect(designTokens.palette.brand.primary).toBe('#3B82F6');
  });

  it('returns a focus ring shadow string', () => {
    expect(getFocusRing()).toContain('rgba(59,130,246');
  });

  it('returns card styles with border and shadow', () => {
    const card = getCardStyles();
    expect(card.background).toBe(designTokens.palette.surface.card);
    expect(card.border).toContain(designTokens.palette.surface.borderSubtle);
    expect(card.shadow).toBe(designTokens.shadows.lg);
  });
});


