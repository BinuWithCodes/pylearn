import { useState } from 'react';
import { Send, Loader2, Globe, Clock, CheckCircle2, AlertTriangle, Code2 } from 'lucide-react';
import { Button } from '../ui';
import { CodeEditor } from '../editor/CodeEditor';
import { TracebackDemystifier } from '../diagnostics/TracebackDemystifier';
import { pyodideClient } from '../../runtime/pyodide-client';
import type { RunAsgiResponse } from '../../runtime/types';

export interface AsgiTesterPanelProps {
  code?: string;
  entryModule?: string;
  virtualRepo?: Record<string, string>;
  defaultMethod?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  defaultPath?: string;
  defaultBody?: string;
  onResponse?: (resp: RunAsgiResponse) => void;
}

const PRESET_REQUESTS: Array<{
  label: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  body: string;
}> = [
  { label: 'GET /health', method: 'GET', path: '/health', body: '' },
  { label: 'GET /items/rice', method: 'GET', path: '/items/rice', body: '' },
  { label: 'GET /items/unknown (404)', method: 'GET', path: '/items/unknown', body: '' },
  {
    label: 'POST /orders (Valid)',
    method: 'POST',
    path: '/orders',
    body: JSON.stringify({ sku: 'coffee', qty: 2 }, null, 2),
  },
  {
    label: 'POST /orders (422 Invalid Qty)',
    method: 'POST',
    path: '/orders',
    body: JSON.stringify({ sku: 'coffee', qty: 99 }, null, 2),
  },
];

function formatMaybeJson(raw: string): string {
  try {
    return JSON.stringify(JSON.parse(raw), null, 2);
  } catch {
    return raw;
  }
}

export function AsgiTesterPanel({
  code,
  entryModule = 'kadai.app',
  virtualRepo,
  defaultMethod = 'GET',
  defaultPath = '/health',
  defaultBody = '{\n  "sku": "coffee",\n  "qty": 2\n}',
  onResponse,
}: AsgiTesterPanelProps) {
  const [method, setMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>(defaultMethod);
  const [path, setPath] = useState(defaultPath);
  const [bodyJson, setBodyJson] = useState(defaultBody);
  const [isSending, setIsSending] = useState(false);
  const [response, setResponse] = useState<RunAsgiResponse | null>(null);

  const handleSend = async () => {
    setIsSending(true);
    try {
      if (virtualRepo && Object.keys(virtualRepo).length > 0) {
        await pyodideClient.syncVfs(virtualRepo);
      }
      const res = await pyodideClient.runAsgiRequest({
        code,
        entryModule: code ? undefined : entryModule,
        method,
        path,
        headers: { 'content-type': 'application/json' },
        bodyJson: method === 'POST' || method === 'PUT' ? bodyJson : undefined,
      });
      setResponse(res);
      if (onResponse) onResponse(res);
    } finally {
      setIsSending(false);
    }
  };

  const isSuccessStatus = response && response.statusCode >= 200 && response.statusCode < 300;
  const isClientError = response && response.statusCode >= 400 && response.statusCode < 500;

  return (
    <div className="p-3.5 bg-surface-panel rounded-xl border border-surface-border space-y-3">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-surface-border">
        <div className="flex items-center gap-2 text-xs font-code font-bold text-led-cyan uppercase">
          <Globe className="w-4 h-4" />
          <span>HTTP / FastAPI ASGI Inspector (httpx.ASGITransport)</span>
        </div>
        {response?.installedFastapiVersion && (
          <span className="text-[10px] font-code px-2 py-0.5 rounded bg-led-emerald/15 text-led-emerald border border-led-emerald/30">
            FastAPI v{response.installedFastapiVersion}
          </span>
        )}
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-1.5">
        {PRESET_REQUESTS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setMethod(p.method);
              setPath(p.path);
              if (p.body) setBodyJson(p.body);
            }}
            className="px-2 py-0.5 rounded bg-surface-desktop border border-surface-border text-[10px] font-code text-text-secondary hover:text-led-cyan hover:border-led-cyan/40"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Method + Path + Send Bar */}
      <div className="flex flex-col sm:flex-row gap-2">
        <select
          aria-label="HTTP Method"
          value={method}
          onChange={(e) => setMethod(e.target.value as 'GET' | 'POST' | 'PUT' | 'DELETE')}
          className="px-2.5 py-1.5 rounded-lg bg-surface-desktop border border-surface-border text-xs font-code font-bold text-led-cyan focus:outline-none focus:border-led-cyan"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>

        <input
          type="text"
          aria-label="Request Path"
          value={path}
          onChange={(e) => setPath(e.target.value)}
          placeholder="/items/rice"
          className="flex-1 px-3 py-1.5 rounded-lg bg-surface-desktop border border-surface-border text-xs font-code text-text-primary focus:outline-none focus:border-led-cyan"
        />

        <Button
          variant="primary"
          size="sm"
          onClick={handleSend}
          disabled={isSending}
          className="text-xs font-code gap-1.5 shrink-0"
        >
          {isSending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
          <span>{isSending ? 'Loading FastAPI & Dispatching...' : 'Send ASGI Request'}</span>
        </Button>
      </div>

      {/* JSON Payload Editor for POST / PUT */}
      {(method === 'POST' || method === 'PUT') && (
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] font-code uppercase text-text-muted">
            <Code2 className="w-3 h-3" />
            <span>JSON Request Body</span>
          </div>
          <CodeEditor
            value={bodyJson}
            onChange={setBodyJson}
            onRun={handleSend}
            minHeight="95px"
          />
        </div>
      )}

      {/* Response Viewer */}
      {response && (
        <div className="p-3 rounded-xl bg-surface-desktop border border-surface-border space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isSuccessStatus ? (
                <CheckCircle2 className="w-4 h-4 text-led-emerald" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-led-amber" />
              )}
              <span
                className={`px-2 py-0.5 rounded text-xs font-code font-bold border ${
                  isSuccessStatus
                    ? 'bg-led-emerald/15 text-led-emerald border-led-emerald/40'
                    : isClientError
                    ? 'bg-led-cyan/15 text-led-cyan border-led-cyan/40'
                    : 'bg-led-amber/15 text-led-amber border-led-amber/40'
                }`}
              >
                HTTP {response.statusCode}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-[11px] font-code text-text-muted">
              <Clock className="w-3 h-3" />
              <span>{response.durationMs} ms</span>
            </span>
          </div>

          {response.bodyText && (
            <pre className="p-2.5 rounded-lg bg-surface-panel border border-surface-border font-code text-xs text-text-primary overflow-x-auto whitespace-pre-wrap">
              {formatMaybeJson(response.bodyText)}
            </pre>
          )}

          {(response.stderr || response.error) && (
            <TracebackDemystifier rawTraceback={response.stderr || response.error || ''} />
          )}
        </div>
      )}
    </div>
  );
}
