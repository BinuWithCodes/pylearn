import { LocalStorageAdapter } from './local-storage';
import type { LearnerProfile } from './adapter';

/**
 * Export the learner profile as a downloadable JSON file.
 */
export function exportProfile(): void {
  const adapter = new LocalStorageAdapter();
  const json = adapter.exportJSON();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `hearthOS-progress-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Import a learner profile from a JSON file.
 * Returns the imported profile or throws on invalid data.
 */
export async function importProfile(file: File): Promise<LearnerProfile> {
  const text = await file.text();
  const adapter = new LocalStorageAdapter();
  return adapter.importJSON(text);
}
