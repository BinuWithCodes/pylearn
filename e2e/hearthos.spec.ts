import { test, expect, type Page } from '@playwright/test';

function attachErrorListeners(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });
  return { consoleErrors, pageErrors };
}

test.describe('Hearthstack Studio (Redesigned Platform) E2E Suite', () => {
  test('Desktop 1440x900 (Dark & Light) & Mobile 390x844 render cleanly with zero overflow and zero console errors', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Toggle to Studio Blueprint Paper Light Theme and verify persistence
    await page.getByRole('button', { name: 'Toggle color theme' }).first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(desktopOverflow).toBe(false);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(mobileOverflow).toBe(false);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('Ctrl+K Command Palette & 4-Act Split-Pane Mission Studio work end-to-end', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // Open Command Palette with Ctrl+K
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Command Palette' });
    await expect(dialog).toBeVisible();

    await dialog.getByPlaceholder(/Jump to workspace/i).fill('Terminal Basics');
    await dialog.getByText(/Terminal Basics/i).first().click();

    // Verify 4-Act Split-Pane Studio renders with Scratchpad on right
    await expect(page.getByText('1. Intuition & Predict')).toBeVisible();
    await expect(page.getByText(/Live Python 3.12 Tinker Pad/i)).toBeVisible();

    await page.getByRole('button', { name: 'Back to Cockpit' }).click();
    await expect(page.getByText(/Campaign Trajectory/i)).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('Onboarding Placement & Phase Test-Out Gate advance phase and persist XP', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Placement', exact: true }).click();
    await expect(page.getByText(/Phase Test-Out Gate/i)).toBeVisible();

    await page.getByRole('button', { name: /Phase Test-Out Gate/i }).click();
    await expect(page.getByText(/P0 Test-Out: Desk Setup & Git Fluency/i)).toBeVisible();

    await page.getByText(/Git halts and inserts conflict markers/i).click();
    await page.getByText(/To isolate dependency versions/i).click();

    await page.getByRole('button', { name: /Grade Phase Test-Out/i }).click();
    await expect(page.getByText(/Test-Out Cleared/i)).toBeVisible();
    await page.getByRole('button', { name: /Apply P0 Test-Out & Unlock Next Phase/i }).click();

    const stored = await page.evaluate(() =>
      JSON.parse(localStorage.getItem('hearthOS-profile') || '{}')
    );
    expect(stored.currentPhase).toBe('P1');
    expect(stored.xp).toBeGreaterThanOrEqual(1200);

    await page.reload();
    const afterReload = await page.evaluate(() =>
      JSON.parse(localStorage.getItem('hearthOS-profile') || '{}')
    );
    expect(afterReload.currentPhase).toBe('P1');
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('P1 Python Simulation trace, Step Back, and 3-second infinite loop recovery', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Sim Lab', exact: true }).first().click();
    await expect(page.getByText(/Pointer Aliasing/i).first()).toBeVisible();

    const stepForwardBtn = page.getByTitle('Step forward (Next line)');
    await expect(stepForwardBtn).toBeEnabled({ timeout: 60_000 });
    await expect(page.getByText(/Step 1 \/ \d+/i)).toBeVisible();

    await stepForwardBtn.click();
    await expect(page.getByText(/Step 2 \/ \d+/i)).toBeVisible();

    const stepBackBtn = page.getByTitle('Step back (Previous line)');
    await stepBackBtn.click();
    await expect(page.getByText(/Step 1 \/ \d+/i)).toBeVisible();

    await page.getByRole('button', { name: /Custom Code Tracer/i }).click();
    const textarea = page.locator('textarea[placeholder*="Write Python code here to trace"]');
    await textarea.fill('while True:\n    pass');

    await expect(page.getByText(/Not yet: Your loop never ends/i)).toBeVisible({
      timeout: 20_000,
    });
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('P3 Live FastAPI ASGI Inspector executes GET /health (200) & POST /orders (422) via Pyodide', async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await page.getByRole('button', { name: 'IDE & ASGI', exact: true }).first().click();
    await page.getByRole('button', { name: /HTTP \/ ASGI Tester/i }).click();

    const sendBtn = page.getByRole('button', { name: /Send ASGI Request/i });
    await expect(sendBtn).toBeVisible();
    await sendBtn.click();

    await expect(page.getByText(/HTTP 200/i)).toBeVisible({ timeout: 90_000 });
    await expect(page.getByText(/"service":\s*"kadai"/i)).toBeVisible();

    await page.getByRole('button', { name: /POST \/orders \(422 Invalid Qty\)/i }).click();
    await page.getByRole('button', { name: /Send ASGI Request/i }).click();

    await expect(page.getByText(/HTTP 422/i)).toBeVisible({ timeout: 20_000 });
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('FSRS Standup Queue persists cards across reload & Evidence Locker displays earned proof', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await page.getByRole('button', { name: /Standup Queue/i }).first().click();
    await expect(page.getByText(/Morning Standup Recall Queue/i)).toBeVisible();

    await page.getByRole('button', { name: /Reveal Answer/i }).click();
    await page.getByRole('button', { name: /Good/i }).first().click();

    const beforeReload = await page.evaluate(() =>
      JSON.parse(localStorage.getItem('hearthOS-profile') || '{}')
    );
    expect(Array.isArray(beforeReload.fsrsCards)).toBe(true);
    expect(beforeReload.fsrsCards.length).toBeGreaterThan(0);

    await page.reload();
    const afterReload = await page.evaluate(() =>
      JSON.parse(localStorage.getItem('hearthOS-profile') || '{}')
    );
    expect(afterReload.fsrsCards.length).toBeGreaterThan(0);

    await page.evaluate(() => {
      const p = JSON.parse(localStorage.getItem('hearthOS-profile') || '{}');
      p.evidenceLog = [
        {
          id: 'ev-e2e-test',
          title: { en: 'Patched Mutable Default Cart Bug', ta: 'Mutable Bug Fix' },
          category: 'bug-fix',
          timestamp: new Date().toISOString(),
          phaseId: 'P1',
          impactSummary: { en: 'Prevented shared cart leaks.', ta: 'Cart leak fixed.' },
          technicalProof: 'def add_item(item, cart=None): ...',
          skillsTags: ['P1', 'Memory'],
        },
      ];
      localStorage.setItem('hearthOS-profile', JSON.stringify(p));
    });
    await page.reload();

    await page.getByRole('button', { name: /Evidence Locker/i }).first().click();
    await expect(page.getByText(/Patched Mutable Default Cart Bug/i)).toBeVisible();
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('Unified Roadmap Phase Matrix, Reduced-Motion Explainer, and Ops Work Modes work cleanly', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    // Open Unified Roadmap & Constellation, switch to Phase Matrix, search P2 node
    await page.getByRole('button', { name: 'Roadmap & Map', exact: true }).first().click();
    await page.getByRole('button', { name: /Phase Matrix/i }).click();
    await page.getByPlaceholder(/Search 170\+ nodes/i).fill('HTTP Request Anatomy');
    await page.getByRole('button', { name: 'Launch', exact: true }).first().click();

    await expect(page.getByTestId('explainer-reduced-motion-cards')).toBeVisible();
    await page.getByRole('button', { name: 'Back to Cockpit' }).click();

    // Open Ops & Incidents and launch Crisis Bosses
    await page.getByRole('button', { name: 'Ops & Incidents', exact: true }).first().click();
    await page.getByRole('button', { name: 'Bosses', exact: true }).click();
    await expect(page.getByText(/Merge Conflict Lockout/i).first()).toBeVisible();

    await page.getByRole('button', { name: 'Debugging Dungeon', exact: true }).click();
    await expect(page.getByText(/Mystery of the Mutating Inventory/i).first()).toBeVisible();

    await page.getByRole('button', { name: 'Incident Siren', exact: true }).click();
    await expect(page.getByText(/Siren #1: DB Pool/i).first()).toBeVisible();

    await page.getByRole('button', { name: 'Code Review Dojo', exact: true }).click();
    await expect(page.getByText(/PR #112/i).first()).toBeVisible();

    await page.getByRole('button', { name: 'Legacy Archaeology', exact: true }).click();
    await expect(page.getByText(/Characterize Before Refactor/i)).toBeVisible();

    await page.getByRole('button', { name: 'Tradeoff Arena', exact: true }).click();
    await expect(page.getByText(/RFC & Tradeoff Arena/i)).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('P4–P12 nodes open honest RoadmapPreviewView and Telemetry slider updates live metrics', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    // Open Roadmap, switch to Phase Matrix, and preview a P4 node
    await page.getByRole('button', { name: 'Roadmap & Map', exact: true }).first().click();
    await page.getByRole('button', { name: /Phase Matrix/i }).click();
    await page.getByPlaceholder(/Search 170\+ nodes/i).fill('Relational Data Modeling');
    await page.getByRole('button', { name: 'Preview', exact: true }).nth(1).click();

    await expect(page.getByText(/Coming in your journey/i)).toBeVisible();
    await expect(page.getByText(/Competency Rubric/i)).toBeVisible();
    await page.getByRole('button', { name: 'Back to Cockpit' }).click();

    // Open Telemetry Console and test continuous load slider + architecture mitigation
    await page.getByRole('button', { name: 'DB & Telemetry', exact: true }).first().click();
    const slider = page.getByLabel('Traffic Load Multiplier');
    await expect(slider).toBeVisible();
    await page.getByRole('button', { name: '100x (Diwali Meltdown)' }).click();
    await expect(page.getByText(/TRIPPED \(SHEDDING\)/i)).toBeVisible();

    await page.getByRole('button', { name: /Redis Cache-Aside/i }).click();
    await expect(page.getByText(/Cache Hit Rate:/i)).toContainText('88%');

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('On-demand Full-Platform Guided Tour navigates across every HearthOS module and opens Lesson 1', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    // Tour does NOT block initial landing
    await expect(page.getByRole('dialog', { name: /HearthOS App Guided Tour/i })).toHaveCount(0);

    // Launch Tour on demand
    await page.getByRole('button', { name: 'App Tour', exact: true }).click();
    const tourDialog = page.getByRole('dialog', { name: /HearthOS App Guided Tour/i });
    await expect(tourDialog).toBeVisible();

    // Walk through all 19 stops across Cockpit, Mission Studio, Constellation, Sim Lab, Dev IDE/ASGI, Blueprint, Telemetry/SQLite, Ops, Standup, Evidence, Settings
    for (let i = 0; i < 18; i++) {
      const nextBtn = tourDialog.getByRole('button', { name: 'Next', exact: true });
      await expect(nextBtn).toBeVisible();
      const box = await nextBtn.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.y + box!.height).toBeLessThanOrEqual(768);
      await nextBtn.click();
    }

    // Verify final stop landed on Settings & shows Quick Launchpad
    await expect(tourDialog.getByText(/Settings, JSON Backup, Sage AI Key & Ready to Begin!/i)).toBeVisible();
    await expect(page.getByText(/Data Management & Backup/i)).toBeVisible();

    // Test Module Index jump directly to Sim Lab and back to final stop
    await tourDialog.getByRole('button', { name: /Toggle module index/i }).click();
    await tourDialog.getByRole('button', { name: /10\. Python Sim Lab/i }).click();
    await expect(page.getByText(/PySimLab Catalog/i)).toBeVisible();

    await tourDialog.getByRole('button', { name: /Toggle module index/i }).click();
    await tourDialog.getByRole('button', { name: /19\. Settings & Launchpad/i }).click();

    await tourDialog.getByRole('button', { name: /1\. Start Lesson 1 Now/i }).click();
    await expect(page.getByText(/Step 1: Try It First/i)).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('Mobile 390x844 launches Full Guided Tour from Workbench drawer with zero overflow', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Workbench', exact: true }).click();
    await page.getByRole('button', { name: 'Tour', exact: true }).click();

    const tourDialog = page.getByRole('dialog', { name: /HearthOS App Guided Tour/i });
    await expect(tourDialog).toBeVisible();

    await tourDialog.getByRole('button', { name: /Toggle module index/i }).click();
    await tourDialog.getByRole('button', { name: /7\. Mission Workbench/i }).click();
    await expect(page.getByText(/Live Python 3\.12 Tinker Pad/i)).toBeVisible();

    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(mobileOverflow).toBe(false);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('Smartphone 360x740 responsiveness across all workspace views has zero horizontal clipping', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/');

    // Header has zero internal clipping
    const headerOk = await page.evaluate(() => {
      const hdr = document.querySelector('header');
      return hdr ? hdr.scrollWidth <= hdr.clientWidth : false;
    });
    expect(headerOk).toBe(true);

    const openDrawerView = async (btnRegex: RegExp) => {
      await page.getByRole('button', { name: 'Workbench', exact: true }).last().click();
      await page.getByRole('button', { name: btnRegex }).click();
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow).toBe(false);
    };

    await openDrawerView(/^Sim Lab$/i);
    await openDrawerView(/^IDE & ASGI$/i);
    // Scroll Dev IDE Output pane into view on mobile
    await page.getByRole('button', { name: 'Output', exact: true }).scrollIntoViewIfNeeded();
    await expect(page.getByRole('button', { name: 'Output', exact: true })).toBeVisible();

    await openDrawerView(/^Blueprint Lab$/i);
    await openDrawerView(/^DB & Telemetry$/i);
    await openDrawerView(/^Ops & Incidents$/i);
    await openDrawerView(/^Standup Queue$/i);
    await openDrawerView(/^Evidence Locker$/i);
    await openDrawerView(/^Settings$/i);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
