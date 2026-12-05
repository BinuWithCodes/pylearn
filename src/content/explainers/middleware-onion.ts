import type { ExplainerDef } from '../explainer-types';

export const middlewareOnionExplainer: ExplainerDef = {
  id: 'explainer-middleware-onion',
  sceneId: 'middleware-onion',
  aliases: ['middleware-onion-explainer'],
  title: {
    en: 'The Middleware Onion & Execution Flow',
    ta: 'The Middleware Onion: Ulla poi veliya varum order',
  },
  subtitle: {
    en: 'Requests enter through layers (Logger -> Auth -> RateLimit) and exit in reverse order',
    ta: 'Request ovvoru layer vazhiya ulla pogum, response thirumbi adhey vazhiya veliya varum',
  },
  kadaiContext: {
    en: 'Every Kadai request passes through timing logs, token verification, and token-bucket rate limiting before reaching the route handler.',
    ta: 'Kadai-ku vara ovvoru request-um logging, token check, apram rate limiting thaandi dhaan route-ku pogum.',
  },
  codeSnippet: [
    '@app.middleware("http")',
    'async def timing_middleware(request, call_next):',
    '    start = time.perf_counter()',
    '    response = await call_next(request)  # Enter inner onion',
    '    response.headers["X-Process-Time"] = str(time.perf_counter() - start)',
    '    return response',
  ].join('\n'),
  theaterTinkerCode: [
    'def simulate_middleware_onion():',
    '    layers = ["Logger", "Auth", "RateLimit"]',
    '    print("--> Entering:", " -> ".join(layers))',
    '    print("    [Handler]: Handling Kadai checkout route")',
    '    print("<-- Exiting :", " <- ".join(reversed(layers)))',
    'simulate_middleware_onion()',
  ].join('\n'),
  frames: [
    {
      id: 'frame-1-enter',
      scene: 'enter-onion',
      title: { en: '1. Inbound Request Piercing Outer Layers', ta: '1. Request Layer Ulla Pogudhu' },
      caption: {
        en: 'Request arrives at Outer Layer 1 (Logger), records timestamp, and forwards to Layer 2 (Auth).',
        ta: 'Request mudhalla Logger kitta varudhu. Time note panni Auth layer-ku anuppudhu.',
      },
      elements: [
        { id: 'client', type: 'actor', label: 'HTTP Client', x: 10, y: 50, status: 'active' },
        { id: 'm1', type: 'box', label: '1. Logger', sublabel: 'start_time', x: 32, y: 50, status: 'active', badge: 'Passed' },
        { id: 'm2', type: 'box', label: '2. Auth JWT', sublabel: 'verify_token', x: 54, y: 50, status: 'active', badge: 'Active' },
        { id: 'm3', type: 'box', label: '3. RateLimit', sublabel: 'token_bucket', x: 74, y: 50, status: 'idle' },
        { id: 'handler', type: 'circle', label: 'Route Handler', sublabel: 'POST /checkout', x: 92, y: 50, status: 'idle' },
      ],
      connections: [
        { id: 'c1', from: 'client', to: 'm1', label: 'Inbound', animated: true, pulseColor: 'cyan' },
        { id: 'c2', from: 'm1', to: 'm2', label: 'call_next()', animated: true, pulseColor: 'cyan' },
      ],
      whatChanged: { en: 'Request passed Logger and entered Auth layer', ta: 'Logger layer thaandi Auth layer vandhurukku' },
    },
    {
      id: 'frame-2-handler',
      scene: 'core-handler',
      title: { en: '2. Core Handler Processing', ta: '2. Route Handler Execution' },
      caption: {
        en: 'All guards cleared. The core route handler executes business logic (creating Kadai order).',
        ta: 'Ella check-um pass aayiduchu. Core route handler ippo business logic execute pannudhu.',
      },
      elements: [
        { id: 'client', type: 'actor', label: 'HTTP Client', x: 10, y: 50, status: 'idle' },
        { id: 'm1', type: 'box', label: '1. Logger', x: 32, y: 50, status: 'idle' },
        { id: 'm2', type: 'box', label: '2. Auth JWT', x: 54, y: 50, status: 'idle' },
        { id: 'm3', type: 'box', label: '3. RateLimit', x: 74, y: 50, status: 'idle' },
        { id: 'handler', type: 'circle', label: 'Route Handler', sublabel: 'Created Order #42', x: 92, y: 50, status: 'success', badge: 'DB Write' },
      ],
      connections: [
        { id: 'c3', from: 'm3', to: 'handler', label: 'Execute', animated: true, pulseColor: 'emerald' },
      ],
      whatChanged: { en: 'Business logic executed inside innermost scope', ta: 'Core logic order create panniduchu' },
    },
    {
      id: 'frame-3-exit',
      scene: 'exit-onion',
      title: { en: '3. Response Exiting in Reverse Order', ta: '3. Response Velila Varudhu' },
      caption: {
        en: 'Response flows backwards through RateLimit -> Auth -> Logger, where execution duration header is attached.',
        ta: 'Response thirumbi RateLimit -> Auth -> Logger vazhiya veliya poi, processing time header add aagudhu.',
      },
      elements: [
        { id: 'client', type: 'actor', label: 'HTTP Client', x: 10, y: 50, status: 'success', badge: 'Received' },
        { id: 'm1', type: 'box', label: '1. Logger', sublabel: 'X-Process: 12ms', x: 32, y: 50, status: 'success', badge: 'Header Added' },
        { id: 'm2', type: 'box', label: '2. Auth JWT', x: 54, y: 50, status: 'idle' },
        { id: 'm3', type: 'box', label: '3. RateLimit', x: 74, y: 50, status: 'idle' },
        { id: 'handler', type: 'circle', label: 'Route Handler', x: 92, y: 50, status: 'idle' },
      ],
      connections: [
        { id: 'c4', from: 'm1', to: 'client', label: '200 OK + Headers', animated: true, pulseColor: 'emerald' },
      ],
      whatChanged: { en: 'X-Process-Time header attached to outbound response', ta: 'Timing header response-la otti veliya anuppiyachu' },
    },
  ],
};
