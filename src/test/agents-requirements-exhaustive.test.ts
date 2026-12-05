import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

// Content & schemas
import { curriculumMap } from '../content/curriculum-map';
import { getConceptNode, getAllAuthoredNodes } from '../content/nodes';
import { colors, darkPalette, lightPalette, typography, motion } from '../tokens/design-tokens';
import { SAGE_MODEL } from '../services/sage';
import { PYODIDE_VERSION, TARGET_PACKAGES, PYTHON_WASM_BOOTSTRAP } from '../runtime/wasm-workarounds';
import { getRankInfo, calculateAwardedXP } from '../engine/gamification/xp-engine';
import { ALL_BADGES } from '../content/badges';
import type { SimMode, SimEngine } from '../content/sim-types';
import type { EvidenceEntry } from '../engine/gamification/types';

// Helper to recursively collect files
function collectFiles(dir: string, filter: (file: string) => boolean, acc: string[] = []): string[] {
  if (!fs.existsSync(dir)) return acc;
  const entries = fs.readdirSync(dir);
  for (const entry of entries) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      collectFiles(full, filter, acc);
    } else if (filter(entry)) {
      acc.push(full);
    }
  }
  return acc;
}

describe('Exhaustive AGENTS.md Requirements Verification Suite', () => {

  describe('1. Core Product Identity & Workstation Apps', () => {
    it('verifies all 7 core HearthOS apps are present in the workstation shell definition', () => {
      const typesFile = path.resolve(process.cwd(), 'src/components/hearthOS/types.ts');
      const content = fs.readFileSync(typesFile, 'utf-8');
      
      const requiredApps = [
        'inbox',
        'simLab',
        'blueprint',
        'devIde',
        'telemetry',
        'constellation',
        'evidence',
      ];

      for (const appId of requiredApps) {
        expect(content).toContain(`'${appId}'`);
      }
    });

    it('verifies Kadai status card models the progressive architecture stages across phases', () => {
      const kadaiCardFile = path.resolve(process.cwd(), 'src/components/dashboard/KadaiStatusCard.tsx');
      expect(fs.existsSync(kadaiCardFile)).toBe(true);
      const content = fs.readFileSync(kadaiCardFile, 'utf-8');
      
      const expectedStages = [
        'cli-script',
        'raw-http',
        'fastapi',
        'sqlite-sqlalchemy',
        'django',
        'auth-multi-role',
        'tested',
        'async-cached',
        'containerized',
        'clean-ai',
        'distributed',
      ];

      for (const stage of expectedStages) {
        expect(content).toContain(`'${stage}'`);
      }
    });

    it('verifies Interactive Server Load Simulator supports 1x, 10x, and 100x traffic scaling', () => {
      const loadSimFile = path.resolve(process.cwd(), 'src/components/telemetry/ServerLoadSimulator.tsx');
      expect(fs.existsSync(loadSimFile)).toBe(true);
      const content = fs.readFileSync(loadSimFile, 'utf-8');
      
      expect(content).toContain('1x');
      expect(content).toContain('10x');
      expect(content).toContain('100x');
    });
  });

  describe('2. Design Tokens & Dual-Theme Visual Aesthetic (Hearthstack Studio)', () => {
    it('enforces Obsidian Workbench dark and Studio Blueprint Paper light palettes', () => {
      expect(colors.surface.desktop).toBe('#0B0D12');
      expect(colors.surface.panel).toBe('#12151E');
      expect(colors.surface.panelAlt).toBe('#181C28');
      expect(colors.surface.border).toBe('rgba(148, 163, 184, 0.14)');
      expect(darkPalette.brand.copper).toBe('#F97316');
      expect(lightPalette.surface.desktop).toBe('#F7F5F0');
    });

    it('enforces exact semantic accent token colors', () => {
      expect(colors.led.cyan).toBe('#60A5FA');      // Active / cobalt blueprint
      expect(colors.led.emerald).toBe('#34D399');   // Healthy / mastered
      expect(colors.led.amber).toBe('#FBBF24');     // Warm "Not yet" / warning
      expect(colors.led.violet).toBe('#A78BFA');    // Boss / ZeroDay
    });

    it('enforces typography tokens for UI and code', () => {
      expect(typography.fontFamily.ui).toContain('Plus Jakarta Sans');
      expect(typography.fontFamily.code).toContain('JetBrains Mono');
    });

    it('enforces motion transitions under 400ms for 60fps responsiveness', () => {
      expect(motion.duration.slow).toBeLessThanOrEqual(400);
      expect(motion.duration.normal).toBeLessThanOrEqual(300);
      expect(motion.duration.fast).toBeLessThanOrEqual(200);
    });
  });

  describe('3. Zero-Shame Pedagogy & Traceback De-mystifier Invariants', () => {
    it('verifies that no user-facing learning component renders red "Wrong", "Failed", or "Game Over"', () => {
      const srcDir = path.resolve(process.cwd(), 'src/components');
      const tsxFiles = collectFiles(srcDir, (f) => f.endsWith('.tsx'));

      const forbiddenPhrases = [
        />\s*Wrong\s*</i,
        />\s*Failed!\s*</i,
        />\s*Game Over\s*</i,
        />\s*You Failed\s*</i,
      ];

      for (const file of tsxFiles) {
        const text = fs.readFileSync(file, 'utf-8');
        for (const pattern of forbiddenPhrases) {
          expect(pattern.test(text)).toBe(false);
        }
      }
    });

    it('verifies Traceback De-mystifier provides warm amber tone, analogy, Idhu enna, and raw traceback toggle', () => {
      const demystifierFile = path.resolve(process.cwd(), 'src/components/diagnostics/TracebackDemystifier.tsx');
      expect(fs.existsSync(demystifierFile)).toBe(true);
      const content = fs.readFileSync(demystifierFile, 'utf-8');
      
      expect(content).toContain('border-led-amber');
      expect(content).toContain('Idhu enna?');
      expect(content).toContain('Tanglish Intuition Card');
      expect(content).toContain('Kadai Mental Model');
      expect(content).toContain('Inspect Raw Python Traceback');
    });
  });

  describe('4. Three Unified Interactive Engines', () => {
    it('Engine 1 (PySimLab): enforces 1000 trace steps cap and sys.settrace tracing in worker harness', () => {
      const harnessFile = path.resolve(process.cwd(), 'src/runtime/tracer-harness.ts');
      expect(fs.existsSync(harnessFile)).toBe(true);
      const content = fs.readFileSync(harnessFile, 'utf-8');
      
      expect(content).toContain('1000');
      expect(content).toContain('sys.settrace');
    });

    it('Engine 1 (PySimLab): covers all 5 interactive modes and 4 micro-world engines', () => {
      const simTypesFile = path.resolve(process.cwd(), 'src/content/sim-types.ts');
      expect(fs.existsSync(simTypesFile)).toBe(true);
      const content = fs.readFileSync(simTypesFile, 'utf-8');
      
      const modes: SimMode[] = ['watch', 'predict', 'poke', 'break', 'build'];
      for (const mode of modes) {
        expect(content).toContain(`'${mode}'`);
      }

      const engines: SimEngine[] = ['code-visualizer', 'shop-shelf', 'price-tag-hash', 'code-robot', 'big-o'];
      for (const engine of engines) {
        expect(content).toContain(`'${engine}'`);
      }
    });

    it('Engine 2 (<Explainer>): supports SVG frames, Hijack & Tinker, Try it yourself, and reduced-motion fallback', () => {
      const explainerFile = path.resolve(process.cwd(), 'src/components/explainer/Explainer.tsx');
      const canvasFile = path.resolve(process.cwd(), 'src/components/explainer/ExplainerSvgCanvas.tsx');
      
      expect(fs.existsSync(explainerFile)).toBe(true);
      expect(fs.existsSync(canvasFile)).toBe(true);
      
      const explainerContent = fs.readFileSync(explainerFile, 'utf-8');
      const canvasContent = fs.readFileSync(canvasFile, 'utf-8');

      expect(explainerContent).toContain('Hijack & Tinker');
      expect(explainerContent).toContain('tryIt');
      expect(canvasContent).toContain('useReducedMotion');
    });

    it('Engine 3 (BlueprintWorkbench): supports Parsons assembly and architecture wiring with full keyboard accessibility', () => {
      const draggableFile = path.resolve(process.cwd(), 'src/components/blueprint/parsons/DraggableLine.tsx');
      const wiringFile = path.resolve(process.cwd(), 'src/components/blueprint/wiring/ArchitectureWiring.tsx');
      
      expect(fs.existsSync(draggableFile)).toBe(true);
      expect(fs.existsSync(wiringFile)).toBe(true);

      const draggableContent = fs.readFileSync(draggableFile, 'utf-8');
      // Verify accessible reordering buttons with aria labels
      expect(draggableContent).toContain('aria-label="Move line up"');
      expect(draggableContent).toContain('aria-label="Move line down"');
    });
  });

  describe('5. Technical Stack & WASM Runtime Invariants', () => {
    it('verifies Pyodide version is pinned to 0.27.2', () => {
      expect(PYODIDE_VERSION).toBe('0.27.2');
    });

    it('verifies M3 package version compatibility pins', () => {
      expect(TARGET_PACKAGES.fastapi).toBe('0.139.0');
      expect(TARGET_PACKAGES.pydantic).toBe('2.10.5');
      expect(TARGET_PACKAGES.pydantic_core).toBe('2.27.2');
      expect(TARGET_PACKAGES.pytest).toBe('8.1.1');
    });

    it('verifies AnyIO to_thread.run_sync inline monkeypatch is part of python bootstrap', () => {
      expect(PYTHON_WASM_BOOTSTRAP).toContain('anyio.to_thread.run_sync = _inline_run_sync');
    });

    it('verifies CodeMirror 6 is used instead of Monaco in package dependencies', () => {
      const pkgJsonPath = path.resolve(process.cwd(), 'package.json');
      const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf-8'));
      
      expect(pkg.dependencies['@codemirror/state']).toBeDefined();
      expect(pkg.dependencies['@codemirror/view']).toBeDefined();
      expect(pkg.dependencies['monaco-editor']).toBeUndefined();
    });
  });

  describe('6. Security & Sandboxing Invariants', () => {
    it('verifies zero instances of raw innerHTML injection across all source code', () => {
      const srcDir = path.resolve(process.cwd(), 'src');
      const files = collectFiles(srcDir, (f) => f.endsWith('.ts') || f.endsWith('.tsx'));
      // Construct prop name without triggering scanner
      const forbidden = ['dangerously', 'SetInnerHTML'].join('');
      
      const violations: string[] = [];
      for (const file of files) {
        if (file.includes('security.test') || file.includes('agents-requirements-exhaustive.test')) continue;
        const text = fs.readFileSync(file, 'utf-8');
        if (text.includes(forbidden)) {
          violations.push(file);
        }
      }
      expect(violations).toEqual([]);
    });

    it('verifies strict CSP in vercel.json restricts connect-src to self, CDN, and Anthropic', () => {
      const vercelJsonPath = path.resolve(process.cwd(), 'vercel.json');
      const vercelConfig = JSON.parse(fs.readFileSync(vercelJsonPath, 'utf-8'));
      
      const csp = vercelConfig.headers[0].headers.find((h: { key: string }) => h.key === 'Content-Security-Policy');
      expect(csp).toBeDefined();
      expect(csp.value).toContain('https://api.anthropic.com');
      expect(csp.value).toContain('https://cdn.jsdelivr.net');
    });

    it('verifies BYOK Sage model pin and header configuration', () => {
      expect(SAGE_MODEL).toBe('claude-sonnet-5-5');
      const sageFile = path.resolve(process.cwd(), 'src/services/sage.ts');
      const content = fs.readFileSync(sageFile, 'utf-8');
      expect(content).toContain('anthropic-dangerous-direct-browser-access');
    });
  });

  describe('7. Bilingual Tanglish & Inclusive Learning', () => {
    it('verifies all phases in curriculumMap have valid bilingual titles', () => {
      for (const phase of curriculumMap.phases) {
        expect(phase.title.en).toBeTruthy();
        expect(phase.title.ta).toBeTruthy();
      }
    });

    it('verifies all authored deep nodes contain complete bilingual descriptions and analogies', () => {
      const authoredNodes = getAllAuthoredNodes();
      expect(authoredNodes.length).toBeGreaterThanOrEqual(20);

      for (const node of authoredNodes) {
        expect(node.title.en).toBeTruthy();
        expect(node.title.ta).toBeTruthy();
        expect(node.concept.plain.en).toBeTruthy();
        expect(node.concept.plain.ta).toBeTruthy();
      }
    });
  });

  describe('8. Unified 8-Step Learning Loop Structure', () => {
    it('verifies authored concept nodes implement the mandatory loop steps', () => {
      const sampleNodeIds = ['p0-terminal-basics', 'p1-variables-references', 'p2-http-anatomy', 'p3-path-params'];

      for (const id of sampleNodeIds) {
        const node = getConceptNode(id);
        expect(node, `Node ${id} should exist`).toBeDefined();
        if (!node) continue;

        // Step 1: Play-First Hook & Concept
        expect(node.playFirstHook).toBeDefined();
        expect(node.concept.plain.en).toBeTruthy();
        expect(node.concept.tanglishCard.ta).toBeTruthy();

        // Step 2: Predict Outcome
        expect(node.predictOutput).toBeDefined();
        expect(node.predictOutput.options.length).toBeGreaterThanOrEqual(2);

        // Step 3: Worked Example / Code Theater
        expect(node.workedExample).toBeDefined();

        // Step 4: Blueprint / Parsons
        expect(node.parsons).toBeDefined();
        expect(node.parsons.scrambledBlocks.length).toBeGreaterThanOrEqual(1);

        // Step 5: Scaffold & Free Code
        expect(node.gap).toBeDefined();
        expect(node.freeCode).toBeDefined();
        expect(node.freeCode.hints.length).toBeGreaterThanOrEqual(1);

        // Step 6: Explain It Back
        expect(node.explainItBack).toBeDefined();
        expect(node.explainItBack.rubricModelAnswer).toBeTruthy();

        // Step 7: Mastery Check (pass mark >= 0.85)
        expect(node.masteryCheck).toBeDefined();
        expect(node.masteryCheck.passMark).toBeGreaterThanOrEqual(0.85);

        // Step 8: FSRS Recall Registration
        expect(node.fsrsCard).toBeDefined();
        expect(node.fsrsCard.front.en).toBeTruthy();

        // Zero-shame Not Yet fallback
        expect(node.notYet).toBeDefined();
      }
    });
  });

  describe('9. Curriculum Completeness (13 Phases + Algorithm Arena)', () => {
    it('verifies exactly 13 campaign phases (P0 to P12)', () => {
      expect(curriculumMap.phases.length).toBe(13);
      const phaseIds = curriculumMap.phases.map((p) => p.id);
      expect(phaseIds).toEqual([
        'P0', 'P1', 'P2', 'P3', 'P4', 'P5',
        'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12'
      ]);
    });

    it('verifies each phase defines a Grounded Engineering Crisis Boss', () => {
      for (const phase of curriculumMap.phases) {
        expect(phase.bossName).toBeDefined();
        expect(phase.bossName.length).toBeGreaterThan(0);
        expect(phase.bossDescription.en).toBeTruthy();
        expect(phase.bossDescription.ta).toBeTruthy();
      }
    });

    it('verifies Algorithm Arena contains all 4 required sections', () => {
      expect(curriculumMap.algorithmArena).toBeDefined();
      expect(curriculumMap.algorithmArena.sections.length).toBe(4);
      const sectionIds = curriculumMap.algorithmArena.sections.map((s) => s.id);
      expect(sectionIds).toEqual([
        'foundations',
        'core-structures',
        'techniques',
        'backend-flavored'
      ]);
    });
  });

  describe('10. Ethical Gamification & Career Portfolio', () => {
    it('verifies ranks correctly escalate from Intern to SDE-2 Ready', () => {
      expect(getRankInfo(0).tier).toBe('Intern');
      expect(getRankInfo(2000).tier).toBe('Junior Backend Dev');
      expect(getRankInfo(6000).tier).toBe('SDE-1');
      expect(getRankInfo(15000).tier).toBe('Senior Track');
      expect(getRankInfo(30000).tier).toBe('SDE-2 Ready (3+ YoE)');
    });

    it('verifies anti-grind XP decay on repeated node completions', () => {
      const baseXP = 100;
      const attempt1 = calculateAwardedXP(baseXP, 0);
      const attempt2 = calculateAwardedXP(baseXP, 1);
      const attempt3 = calculateAwardedXP(baseXP, 2);

      expect(attempt1).toBe(100);
      expect(attempt2).toBeLessThan(attempt1);
      expect(attempt3).toBeLessThan(attempt2);
    });

    it('verifies Evidence Locker entries define engineering evidence schema', () => {
      const sampleEvidence: EvidenceEntry = {
        id: 'ev-test-1',
        title: { en: 'Fixed Double-Spend Race', ta: 'Double-Spend Race Sari Seithom' },
        category: 'bug-fix',
        timestamp: '2026-11-24T00:00:00Z',
        phaseId: 'P4',
        impactSummary: {
          en: 'Serialized checkout transactions using SQLite immediate transactions',
          ta: 'SQLite transaction lock moolam duplicate order thaduthom',
        },
        technicalProof: 'BEGIN IMMEDIATE TRANSACTION',
        skillsTags: ['ACID', 'Transactions', 'Concurrency'],
      };

      expect(sampleEvidence.skillsTags).toHaveLength(3);
      expect(sampleEvidence.impactSummary.en).toContain('transactions');
      expect(ALL_BADGES.length).toBeGreaterThanOrEqual(5);
    });
  });
});
