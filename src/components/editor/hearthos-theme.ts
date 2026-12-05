import { EditorView } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';
import { darkPalette, lightPalette, typography, type ThemeMode } from '../../tokens/design-tokens';

/**
 * Hearthstack Studio CodeMirror 6 Themes
 * Uses CSS variables for surfaces so light/dark switching is instant,
 * plus dedicated syntax highlight palettes for WCAG AA contrast in both modes.
 */
export const createHearthEditorTheme = (mode: ThemeMode) =>
  EditorView.theme(
    {
      '&': {
        color: 'rgb(var(--text-primary))',
        backgroundColor: 'rgb(var(--surface-desktop))',
        fontFamily: typography.fontFamily.code,
        fontSize: '13px',
        height: '100%',
      },
      '.cm-content': {
        caretColor: 'rgb(var(--brand-copper))',
        fontFamily: typography.fontFamily.code,
        padding: '10px 0',
      },
      '&.cm-focused .cm-cursor': {
        borderLeftColor: 'rgb(var(--brand-copper))',
        borderLeftWidth: '2px',
      },
      '&.cm-focused .cm-selectionBackground, ::selection': {
        backgroundColor:
          mode === 'dark' ? 'rgba(96, 165, 250, 0.22)' : 'rgba(37, 99, 235, 0.16)',
      },
      '.cm-selectionMatch': {
        backgroundColor:
          mode === 'dark' ? 'rgba(96, 165, 250, 0.14)' : 'rgba(37, 99, 235, 0.12)',
      },
      '.cm-gutters': {
        backgroundColor: 'rgb(var(--surface-panel-alt))',
        color: 'rgb(var(--text-muted))',
        borderRight: '1px solid var(--surface-border)',
        fontFamily: typography.fontFamily.code,
        fontSize: '11px',
      },
      '.cm-activeLineGutter': {
        backgroundColor: 'rgb(var(--surface-panel-hover))',
        color: 'rgb(var(--brand-copper))',
        fontWeight: '600',
      },
      '.cm-activeLine': {
        backgroundColor:
          mode === 'dark' ? 'rgba(31, 36, 51, 0.45)' : 'rgba(231, 227, 218, 0.45)',
      },
      '.cm-line': {
        padding: '0 10px',
        lineHeight: '1.65',
      },
      '.cm-matchingBracket': {
        backgroundColor:
          mode === 'dark' ? 'rgba(52, 211, 153, 0.22)' : 'rgba(5, 150, 105, 0.16)',
        color: 'rgb(var(--led-emerald))',
        outline: '1px solid rgb(var(--led-emerald))',
      },
      '.cm-nonmatchingBracket': {
        backgroundColor:
          mode === 'dark' ? 'rgba(251, 191, 36, 0.22)' : 'rgba(217, 119, 6, 0.16)',
        color: 'rgb(var(--led-amber))',
        outline: '1px solid rgb(var(--led-amber))',
      },
      '.cm-scroller': {
        overflow: 'auto',
        fontFamily: typography.fontFamily.code,
      },
    },
    { dark: mode === 'dark' }
  );

const buildHighlightStyle = (mode: ThemeMode) => {
  const palette = mode === 'dark' ? darkPalette : lightPalette;
  return HighlightStyle.define([
    { tag: t.keyword, color: palette.led.violet, fontWeight: '600' },
    { tag: [t.name, t.deleted, t.character, t.propertyName, t.macroName], color: palette.text.primary },
    { tag: [t.function(t.variableName), t.labelName], color: palette.led.cyan },
    { tag: [t.color, t.constant(t.name), t.standard(t.name)], color: palette.brand.copper },
    { tag: [t.definition(t.name), t.separator], color: palette.text.primary },
    {
      tag: [t.typeName, t.className, t.changed, t.annotation, t.modifier, t.self],
      color: palette.led.cyan,
      fontStyle: 'italic',
    },
    { tag: [t.number], color: palette.led.amber },
    {
      tag: [t.operator, t.operatorKeyword, t.url, t.escape, t.regexp, t.link, t.special(t.string)],
      color: palette.text.secondary,
    },
    { tag: [t.meta, t.comment], color: palette.text.muted, fontStyle: 'italic' },
    { tag: t.strong, fontWeight: 'bold' },
    { tag: t.emphasis, fontStyle: 'italic' },
    { tag: t.strikethrough, textDecoration: 'line-through' },
    { tag: t.link, color: palette.led.cyan, textDecoration: 'underline' },
    { tag: t.heading, fontWeight: 'bold', color: palette.brand.copper },
    { tag: [t.atom, t.bool, t.special(t.variableName)], color: palette.led.violet },
    { tag: [t.processingInstruction, t.string, t.inserted], color: palette.led.emerald },
    { tag: t.invalid, color: palette.led.amber },
  ]);
};

export const getHearthCodeMirrorTheme = (mode: ThemeMode) => [
  createHearthEditorTheme(mode),
  syntaxHighlighting(buildHighlightStyle(mode)),
];

export const hearthosEditorTheme = createHearthEditorTheme('dark');
export const hearthosHighlightStyle = buildHighlightStyle('dark');
export const hearthosCodeMirrorExtensions = getHearthCodeMirrorTheme('dark');
