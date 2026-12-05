import { describe, it, expect } from 'vitest';
import { colors, darkPalette, lightPalette, typography, motion, spacing, radius, breakpoints } from '../tokens/design-tokens';

describe('Design Tokens — Hearthstack Studio Dual-Theme System', () => {
  it('defines the Obsidian Workbench dark palette and Studio Blueprint Paper light palette', () => {
    expect(colors.surface.desktop).toBe('#0B0D12');
    expect(colors.surface.panel).toBe('#12151E');
    expect(colors.surface.panelAlt).toBe('#181C28');
    expect(colors.surface.border).toBe('rgba(148, 163, 184, 0.14)');

    expect(darkPalette.surface.desktop).toBe('#0B0D12');
    expect(lightPalette.surface.desktop).toBe('#F7F5F0');
    expect(lightPalette.surface.panel).toBe('#FFFFFF');
    expect(lightPalette.text.primary).toBe('#181A20');
  });

  it('defines the Copper, Cobalt, Sage, Ochre, and Plum semantic accent palettes', () => {
    expect(colors.brand.copper).toBe('#F97316');
    expect(colors.led.cyan).toBe('#60A5FA');
    expect(colors.led.emerald).toBe('#34D399');
    expect(colors.led.amber).toBe('#FBBF24');
    expect(colors.led.violet).toBe('#A78BFA');

    expect(lightPalette.brand.copper).toBe('#EA580C');
    expect(lightPalette.led.cyan).toBe('#2563EB');
  });

  it('enforces UI transitions <= 400ms for responsive feel', () => {
    expect(motion.duration.slow).toBeLessThanOrEqual(400);
    expect(motion.duration.normal).toBeLessThan(motion.duration.slow);
    expect(motion.duration.fast).toBeLessThan(motion.duration.normal);
  });

  it('defines mobile and desktop breakpoints', () => {
    expect(breakpoints.lg).toBe(1024);
    expect(breakpoints.sm).toBe(640);
  });

  it('defines Plus Jakarta Sans and JetBrains Mono fonts', () => {
    expect(typography.fontFamily.ui).toContain('Plus Jakarta Sans');
    expect(typography.fontFamily.code).toContain('JetBrains Mono');
  });

  it('defines spacing and architectural border radius tokens', () => {
    expect(spacing.md).toBe('1rem');
    expect(radius.md).toBe('0.375rem');
  });
});
