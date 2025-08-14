import { createTheme } from '@mui/material/styles';
import { designTokens } from './designTokens';

export function createAppTheme() {
  return createTheme({
    cssVariables: true,
    palette: {
      mode: 'dark',
      primary: {
        main: designTokens.palette.brand.primary,
        dark: designTokens.palette.brand.primaryActive,
        light: designTokens.palette.brand.primaryHover,
      },
      background: {
        default: designTokens.palette.background.base,
        paper: designTokens.palette.surface.card,
      },
      text: {
        primary: designTokens.palette.text.primary,
        secondary: designTokens.palette.text.secondary,
        disabled: designTokens.palette.text.disabled,
      },
      divider: designTokens.palette.surface.divider,
      success: { main: designTokens.palette.semantic.success },
      warning: { main: designTokens.palette.semantic.warning },
      error: { main: designTokens.palette.semantic.danger },
      info: { main: designTokens.palette.semantic.info },
    },
    typography: {
      fontFamily: designTokens.typography.fontFamily,
      h1: {
        fontSize: designTokens.typography.scale.h1.size,
        fontWeight: designTokens.typography.scale.h1.weight,
        lineHeight: designTokens.typography.scale.h1.lineHeight,
        letterSpacing: designTokens.typography.scale.h1.letterSpacing,
      },
      h2: {
        fontSize: designTokens.typography.scale.h2.size,
        fontWeight: designTokens.typography.scale.h2.weight,
        lineHeight: designTokens.typography.scale.h2.lineHeight,
      },
      h3: {
        fontSize: designTokens.typography.scale.h3.size,
        fontWeight: designTokens.typography.scale.h3.weight,
        lineHeight: designTokens.typography.scale.h3.lineHeight,
      },
      body1: {
        fontSize: designTokens.typography.scale.body.size,
        fontWeight: designTokens.typography.scale.body.weight,
        lineHeight: designTokens.typography.scale.body.lineHeight,
      },
      caption: {
        fontSize: designTokens.typography.scale.caption.size,
        fontWeight: designTokens.typography.scale.caption.weight,
        lineHeight: designTokens.typography.scale.caption.lineHeight,
      },
    },
    shape: {
      borderRadius: 16,
    },
    shadows: [
      'none',
      designTokens.shadows.sm,
      designTokens.shadows.md,
      designTokens.shadows.lg,
      ...Array(21).fill(designTokens.shadows.md),
    ] as any,
  });
}


