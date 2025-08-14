import tokens from './tokens.json';

export type DesignTokens = typeof tokens;

export const designTokens: DesignTokens = tokens as DesignTokens;

export function getFocusRing(): string {
  return designTokens.shadows.focusRing;
}

export function getCardStyles() {
  return {
    background: designTokens.palette.surface.card,
    border: `1px solid ${designTokens.palette.surface.borderSubtle}`,
    radius: '16px',
    shadow: designTokens.shadows.lg,
  } as const;
}


