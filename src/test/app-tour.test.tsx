import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider } from '../i18n';
import { AppTourModal } from '../components/onboarding/AppTourModal';
import { TOUR_STOPS } from '../components/onboarding/tour-stops';
import type { WorkspaceView } from '../components/hearthOS/types';

describe('HearthOS Full-Platform Guided App Tour', () => {
  it('covers every HearthOS workspace page and key sub-modules', () => {
    const requiredViews: WorkspaceView[] = [
      'dashboard',
      'mission',
      'constellation',
      'simLab',
      'devIde',
      'blueprint',
      'telemetry',
      'inbox',
      'standup',
      'evidence',
      'settings',
    ];
    const coveredViews = new Set(TOUR_STOPS.map((s) => s.view));
    for (const v of requiredViews) {
      expect(coveredViews.has(v), `Missing tour coverage for view "${v}"`).toBe(true);
    }

    const coveredSubTabs = new Set(TOUR_STOPS.map((s) => s.subTab).filter(Boolean));
    expect(coveredSubTabs.has('asgi')).toBe(true);
    expect(coveredSubTabs.has('load')).toBe(true);
    expect(coveredSubTabs.has('sqlite')).toBe(true);
    expect(coveredSubTabs.has('graph')).toBe(true);
    expect(coveredSubTabs.has('matrix')).toBe(true);
  });

  it('navigates all stops, supports Module Index jump, switches EN/Tanglish, and launches Lesson 1', () => {
    const onClose = vi.fn();
    const onStartLesson1 = vi.fn();
    const onOpenApp = vi.fn();
    const onNavigateStop = vi.fn();
    const onOpenIdhuEnna = vi.fn();
    const onOpenPlacement = vi.fn();

    render(
      <LanguageProvider>
        <AppTourModal
          isOpen
          onClose={onClose}
          onStartLesson1={onStartLesson1}
          onOpenApp={onOpenApp}
          onNavigateStop={onNavigateStop}
          onOpenIdhuEnna={onOpenIdhuEnna}
          onOpenPlacement={onOpenPlacement}
        />
      </LanguageProvider>
    );

    expect(screen.getByText(/Welcome! You Are Intern #1 at Hearthstack Labs/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Tanglish/i }));
    expect(screen.getByText(/Vanakkam! Neenga Thaan Kadai Intern #1/i)).toBeTruthy();

    // Open Modules jump index and jump to Dev IDE ASGI stop, then return to stop 1
    fireEvent.click(screen.getByRole('button', { name: /Toggle module index/i }));
    fireEvent.click(screen.getByRole('button', { name: /12\. ASGI Tester & Git Sim/i }));
    expect(onNavigateStop).toHaveBeenLastCalledWith(
      expect.objectContaining({ view: 'devIde', subTab: 'asgi' })
    );

    // Jump back to Stop 1 and step sequentially to the final stop
    fireEvent.click(screen.getByRole('button', { name: /Toggle module index/i }));
    fireEvent.click(screen.getByRole('button', { name: /1\. Cockpit Home/i }));

    for (let i = 0; i < TOUR_STOPS.length - 1; i++) {
      fireEvent.click(screen.getByRole('button', { name: /Adutha Step/i }));
    }

    expect(screen.getByText(/Settings, JSON Backup, Sage AI & Start Pannalaam!/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /1\. Lesson 1 Start Pannalaam/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onStartLesson1).toHaveBeenCalledTimes(1);
  });
});
