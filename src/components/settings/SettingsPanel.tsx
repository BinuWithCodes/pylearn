import { useState, useRef, type ChangeEvent } from 'react';
import { Download, Upload, Shield, Languages, Eye, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { ui } from '../../i18n/strings/ui';
import { Button, Card, LEDIndicator } from '../ui';
import { exportProfile, importProfile } from '../../storage/export-import';
import type { LearnerProfile } from '../../storage/adapter';

interface SettingsPanelProps {
  profile: LearnerProfile;
  onUpdateProfile: (updater: (prev: LearnerProfile) => LearnerProfile) => void;
  onResetProfile: () => void;
  onClose: () => void;
}

export function SettingsPanel({
  profile,
  onUpdateProfile,
  onResetProfile,
  onClose,
}: SettingsPanelProps) {
  const { t, language, setLanguage } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [toastMsg, setToastMsg] = useState<{ text: string; error?: boolean } | null>(null);
  const [apiKeyInput, setApiKeyInput] = useState(profile.settings.sageApiKey ?? '');

  const showToast = (text: string, error = false) => {
    setToastMsg({ text, error });
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleExport = () => {
    try {
      exportProfile();
      showToast(t(ui.settings.exportSuccess));
    } catch {
      showToast(t(ui.toast.error), true);
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await importProfile(file);
      onUpdateProfile(() => imported);
      setLanguage(imported.language);
      showToast(t(ui.settings.importSuccess));
    } catch {
      showToast(t(ui.settings.importError), true);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSaveApiKey = () => {
    onUpdateProfile((prev) => ({
      ...prev,
      settings: { ...prev.settings, sageApiKey: apiKeyInput.trim() || null },
    }));
    showToast(t(ui.toast.saved));
  };

  const toggleReducedMotion = () => {
    onUpdateProfile((prev) => ({
      ...prev,
      settings: { ...prev.settings, reducedMotion: !prev.settings.reducedMotion },
    }));
  };

  return (
    <div data-tour-target="tour-settings-panel" className="max-w-2xl mx-auto space-y-6">
      {/* Toast Notification */}
      {toastMsg && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg border text-xs font-ui ${
            toastMsg.error
              ? 'bg-led-amber/10 border-led-amber text-led-amber'
              : 'bg-led-emerald/10 border-led-emerald text-led-emerald'
          }`}
        >
          {toastMsg.error ? (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          )}
          <span>{toastMsg.text}</span>
        </div>
      )}

      {/* 1: Appearance & Language Preferences */}
      <Card className="space-y-4">
        <div className="flex items-center gap-2 text-text-primary text-sm font-semibold">
          <Languages className="w-4 h-4 text-brand-copper" />
          <span>Appearance &amp; {t(ui.settings.language)}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onUpdateProfile((prev) => ({
                ...prev,
                settings: { ...prev.settings, theme: 'dark' },
              }))
            }
            className={`px-3 py-1.5 rounded-md border text-xs font-code transition-colors ${
              profile.settings.theme !== 'light'
                ? 'bg-brand-copper/15 border-brand-copper text-brand-copper font-bold'
                : 'border-surface-border text-text-secondary hover:text-text-primary'
            }`}
          >
            Obsidian Workbench (Dark)
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdateProfile((prev) => ({
                ...prev,
                settings: { ...prev.settings, theme: 'light' },
              }))
            }
            className={`px-3 py-1.5 rounded-md border text-xs font-code transition-colors ${
              profile.settings.theme === 'light'
                ? 'bg-brand-copper/15 border-brand-copper text-brand-copper font-bold'
                : 'border-surface-border text-text-secondary hover:text-text-primary'
            }`}
          >
            Studio Blueprint Paper (Light)
          </button>
        </div>
        <p className="text-xs text-text-secondary leading-relaxed">
          Switch between English and natural Tanglish (spoken Tamil in Latin script). Code keywords always stay in English.
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1.5 rounded-lg border text-xs font-code transition-colors ${
              language === 'en'
                ? 'bg-surface-panel-hover border-led-cyan text-led-cyan font-bold'
                : 'border-surface-border text-text-secondary hover:text-text-primary'
            }`}
          >
            English (Global)
          </button>
          <button
            onClick={() => setLanguage('ta')}
            className={`px-3 py-1.5 rounded-lg border text-xs font-code transition-colors ${
              language === 'ta'
                ? 'bg-surface-panel-hover border-led-cyan text-led-cyan font-bold'
                : 'border-surface-border text-text-secondary hover:text-text-primary'
            }`}
          >
            Tanglish (Tamil Nadu)
          </button>
        </div>
      </Card>

      {/* 2: Data Management (Export & Import) */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-text-primary text-sm font-semibold">
            <Download className="w-4 h-4 text-led-emerald" />
            <span>Data Management & Backup</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-text-muted font-code">
            <LEDIndicator color="emerald" size="sm" />
            <span>Local Storage Active</span>
          </div>
        </div>
        <p className="text-xs text-text-secondary leading-relaxed">
          Your progress is stored in your browser. Export anytime to save a JSON snapshot of all your mastered nodes and evidence entries.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            icon={<Download className="w-3.5 h-3.5" />}
            onClick={handleExport}
          >
            {t(ui.settings.dataExport)}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            icon={<Upload className="w-3.5 h-3.5" />}
            onClick={() => fileInputRef.current?.click()}
          >
            {t(ui.settings.dataImport)}
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </Card>

      {/* 3: Motion & Accessibility */}
      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-text-primary text-sm font-semibold">
            <Eye className="w-4 h-4 text-led-amber" />
            <span>{t(ui.settings.reducedMotion)}</span>
          </div>
          <button
            onClick={toggleReducedMotion}
            className={`w-11 h-6 rounded-full transition-colors relative p-0.5 border ${
              profile.settings.reducedMotion
                ? 'bg-led-cyan border-led-cyan'
                : 'bg-surface-panel-alt border-surface-border'
            }`}
            aria-label="Toggle reduced motion"
          >
            <span
              className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                profile.settings.reducedMotion ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
        <p className="text-xs text-text-secondary">
          Switches heavy simulations to static step cards and disables workstation dock magnification.
        </p>
      </Card>

      {/* 4: Sage AI Mentor (BYOK) */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-text-primary text-sm font-semibold">
            <Shield className="w-4 h-4 text-led-violet" />
            <span>Sage AI Mentor (BYOK — Claude Sonnet 5.5)</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-code">
            <LEDIndicator color={profile.settings.sageApiKey ? 'emerald' : 'amber'} size="sm" />
            <span className={profile.settings.sageApiKey ? 'text-led-emerald' : 'text-text-muted'}>
              {profile.settings.sageApiKey ? 'Configured' : 'Offline Mode'}
            </span>
          </div>
        </div>

        <div className="p-3 bg-surface-desktop rounded-xl border border-surface-border space-y-1.5 text-xs">
          <span className="font-bold text-text-primary flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-led-emerald" />
            Strict Client-Side Privacy Promise:
          </span>
          <p className="text-text-muted leading-relaxed font-sans">
            Your Anthropic API key is stored strictly in your browser's <code className="text-led-cyan">localStorage</code>. HearthOS has zero backend proxy, zero telemetry logging, and zero server interceptors. Requests travel directly from your browser to <code className="text-led-cyan">https://api.anthropic.com</code> using the official CORS header.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="password"
            value={apiKeyInput}
            onChange={(e) => setApiKeyInput(e.target.value)}
            placeholder="sk-ant-api03-..."
            className="flex-1 bg-surface-desktop border border-surface-border rounded-lg px-3 py-2 text-xs font-code text-text-primary focus:outline-none focus:border-led-cyan placeholder:text-text-muted"
          />
          <Button variant="secondary" size="sm" onClick={handleSaveApiKey}>
            {t(ui.common.save)}
          </Button>
          {profile.settings.sageApiKey && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setApiKeyInput('');
                onUpdateProfile((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, sageApiKey: null },
                }));
                showToast('API key removed. Sage reverted to Offline Mode.');
              }}
              className="text-led-amber hover:text-led-amber/80"
            >
              Clear
            </Button>
          )}
        </div>
      </Card>

      {/* 5: Reset Profile (Zero-Shame Recovery) */}
      <div className="pt-4 border-t border-surface-border flex items-center justify-between">
        <button
          onClick={() => {
            if (window.confirm('Reset local progress back to Intern Day 1? You can export your current data first.')) {
              onResetProfile();
              showToast('Progress reset cleanly.');
            }
          }}
          className="text-xs text-text-muted hover:text-led-amber transition-colors font-ui"
        >
          Reset workstation to clean state
        </button>

        <Button variant="primary" size="sm" onClick={onClose}>
          {t(ui.common.close)}
        </Button>
      </div>
    </div>
  );
}
