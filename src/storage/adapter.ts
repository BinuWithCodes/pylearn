import type { Language } from '../i18n/types';
import type { EvidenceEntry } from '../engine/gamification/types';
import type { FlashCard } from '../engine/fsrs';

// ── Types ──

export type Rank = 'intern' | 'junior' | 'sde1' | 'senior-track' | 'sde2-ready';

export type PhaseId = 'P0' | 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | 'P7' | 'P8' | 'P9' | 'P10' | 'P11' | 'P12';

export interface NodeProgress {
  nodeId: string;
  stepsCompleted: number[];
  masteryScore: number;
  attempts: number;
  completedAt: string | null;
}

export interface UserSettings {
  language: Language;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  terminalTheme: string;
  sageApiKey: string | null;
}

export interface LearnerProfile {
  id: string;
  displayName: string;
  language: Language;
  rank: Rank;
  xp: number;
  streak: number;
  shieldDays: number;
  lastStreakDate: string | null;
  currentPhase: PhaseId;
  currentNodeId: string | null;
  nodeProgress: Record<string, NodeProgress>;
  earnedBadges: string[];
  evidenceLog: EvidenceEntry[];
  fsrsCards: FlashCard[];
  coldStartCompletedIds: string[];
  completedCrisisIds: string[];
  ticketStates: Record<string, 'todo' | 'in-progress' | 'done'>;
  virtualRepo: Record<string, string>;
  focusSessionsCompleted: number;
  activeFocusUntil: string | null;
  settings: UserSettings;
  createdAt: string;
  lastActiveAt: string;
}

// ── Interface ──

export interface SaveResult {
  success: boolean;
  quotaWarning: boolean;
}

export interface StorageAdapter {
  load(): LearnerProfile | null;
  save(profile: LearnerProfile): SaveResult;
  exportJSON(): string;
  importJSON(json: string): LearnerProfile;
  clear(): void;
}

export const INITIAL_VIRTUAL_REPO: Record<string, string> = {
  'kadai/__init__.py': '# Kadai Quick-Commerce Backend\n',
  'kadai/cli.py': [
    'import json',
    '',
    'def calculate_total(items: list[str], catalog: dict[str, int]) -> int:',
    '    return sum(catalog[item] for item in items if item in catalog)',
    '',
    'if __name__ == "__main__":',
    '    inventory = {"rice": 60, "dal": 120, "ghee": 240}',
    '    print("Kadai CLI Ready:", calculate_total(["rice", "dal"], inventory))',
  ].join('\n'),
  'kadai/app.py': [
    'from fastapi import FastAPI, HTTPException',
    'from pydantic import BaseModel, Field',
    '',
    'app = FastAPI(title="Kadai Store API", version="1.0.0")',
    '',
    'CATALOG = {',
    '    "rice": {"name": "Ponni Rice 5kg", "price": 390},',
    '    "dal": {"name": "Toor Dal 1kg", "price": 145},',
    '    "coffee": {"name": "Filter Coffee 250g", "price": 180},',
    '}',
    '',
    'class OrderItem(BaseModel):',
    '    sku: str',
    '    qty: int = Field(ge=1, le=20)',
    '',
    '@app.get("/health")',
    'def health_check():',
    '    return {"status": "ok", "service": "kadai"}',
    '',
    '@app.get("/items/{sku}")',
    'def get_item(sku: str):',
    '    if sku not in CATALOG:',
    '        raise HTTPException(status_code=404, detail="SKU not found")',
    '    return {"sku": sku, **CATALOG[sku]}',
    '',
    '@app.post("/orders")',
    'def create_order(order: OrderItem):',
    '    if order.sku not in CATALOG:',
    '        raise HTTPException(status_code=404, detail="Unknown SKU")',
    '    unit_price = CATALOG[order.sku]["price"]',
    '    return {"sku": order.sku, "qty": order.qty, "total": unit_price * order.qty}',
  ].join('\n'),
  'kadai/tests/test_kadai.py': [
    'from kadai.cli import calculate_total',
    '',
    'def test_calculate_total():',
    '    inv = {"rice": 60, "dal": 120}',
    '    assert calculate_total(["rice", "dal"], inv) == 180',
    '    assert calculate_total(["unknown"], inv) == 0',
  ].join('\n'),
  'kadai/orders.json': '[\n  {"id": 1, "item": "Filter Coffee", "qty": 1}\n]\n',
};

// ── Default Profile ──

export function createDefaultProfile(): LearnerProfile {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    displayName: 'Engineer',
    language: 'en',
    rank: 'intern',
    xp: 0,
    streak: 0,
    shieldDays: 0,
    lastStreakDate: null,
    currentPhase: 'P0',
    currentNodeId: null,
    nodeProgress: {},
    earnedBadges: [],
    evidenceLog: [],
    fsrsCards: [],
    coldStartCompletedIds: [],
    completedCrisisIds: [],
    ticketStates: {},
    virtualRepo: { ...INITIAL_VIRTUAL_REPO },
    focusSessionsCompleted: 0,
    activeFocusUntil: null,
    settings: {
      language: 'en',
      theme: 'dark',
      reducedMotion: false,
      terminalTheme: 'obsidian-workbench',
      sageApiKey: null,
    },
    createdAt: now,
    lastActiveAt: now,
  };
}
