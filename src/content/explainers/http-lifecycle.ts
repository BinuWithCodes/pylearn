import type { ExplainerDef } from '../explainer-types';

export const httpLifecycleExplainer: ExplainerDef = {
  id: 'explainer-http-lifecycle',
  sceneId: 'dns-tcp-http',
  aliases: [
    'dns-resolution-explainer',
    'tcp-handshake-explainer',
    'tls-explainer',
    'http-request-explainer',
    'http-response-explainer',
    'status-codes-explainer',
    'headers-cookies-explainer',
    'http-versions-explainer',
    'idempotency-explainer',
    'rest-constraints-explainer',
    'raw-http-parser-explainer',
  ],
  title: {
    en: 'HTTP Request Lifecycle: From URL to Response',
    ta: 'HTTP Request Lifecycle: URL-la irundhu Response varaikkum',
  },
  subtitle: {
    en: 'DNS resolution, TCP 3-way handshake, and HTTP payload delivery in Kadai',
    ta: 'Kadai backend-la DNS thedal, TCP connection, apram HTTP data transport',
  },
  kadaiContext: {
    en: 'When a customer taps "Order Filter Coffee", their mobile app navigates DNS, establishes a TCP socket, and sends GET /orders/42.',
    ta: 'Customer "Order Coffee" click pannumbodhu, mobile app DNS thedi, TCP connection open panni, GET /orders/42 anuppum.',
  },
  codeSnippet: [
    '# Client sends HTTP request',
    'import httpx',
    'response = httpx.get("https://api.kadai.shop/orders/42")',
    'print(response.status_code, response.json())',
  ].join('\n'),
  theaterTinkerCode: [
    'import json',
    'order_id = 42',
    'request = {',
    '    "method": "GET",',
    '    "path": f"/orders/{order_id}",',
    '    "headers": {"Host": "api.kadai.shop", "Accept": "application/json"}',
    '}',
    'print("Serialized Request:", json.dumps(request, indent=2))',
  ].join('\n'),
  tryIt: {
    paramName: 'order_id',
    label: { en: 'Order ID', ta: 'Order ID' },
    defaultValue: 42,
    options: [7, 42, 99],
  },
  frames: [
    {
      id: 'frame-1-dns',
      scene: 'dns-resolution',
      title: { en: '1. DNS Resolution', ta: '1. DNS Thedal' },
      caption: {
        en: 'The client looks up "api.kadai.shop" in DNS cache and resolves the domain to IP 198.51.100.24.',
        ta: 'Client "api.kadai.shop" domain-ku sariyaana IP address (198.51.100.24) ah DNS server kitta ketkudhu.',
      },
      elements: [
        { id: 'client', type: 'actor', label: 'Customer Phone', x: 15, y: 50, status: 'active', badge: 'Client' },
        { id: 'dns', type: 'cylinder', label: 'DNS Server', sublabel: '1.1.1.1', x: 50, y: 20, status: 'active', badge: 'Lookup' },
        { id: 'server', type: 'box', label: 'Kadai Gateway', sublabel: '198.51.100.24', x: 85, y: 50, status: 'idle' },
      ],
      connections: [
        { id: 'c1', from: 'client', to: 'dns', label: 'DNS Query (api.kadai.shop)', animated: true, pulseColor: 'cyan' },
      ],
      whatChanged: { en: 'Domain name resolved to IPv4 address', ta: 'Domain name IP address-aa convert aagirukku' },
    },
    {
      id: 'frame-2-tcp',
      scene: 'tcp-handshake',
      title: { en: '2. TCP 3-Way Handshake', ta: '2. TCP 3-Way Handshake' },
      caption: {
        en: 'Client and Kadai server establish a reliable byte stream socket: SYN -> SYN-ACK -> ACK.',
        ta: 'Client matrum Server rendu perum SYN -> SYN-ACK -> ACK moolama reliable socket open panraanga.',
      },
      elements: [
        { id: 'client', type: 'actor', label: 'Customer Phone', x: 15, y: 50, status: 'active' },
        { id: 'dns', type: 'cylinder', label: 'DNS Server', x: 50, y: 20, status: 'idle' },
        { id: 'server', type: 'box', label: 'Kadai Gateway', sublabel: 'Port 443', x: 85, y: 50, status: 'active', badge: 'SYN-ACK' },
      ],
      connections: [
        { id: 'c2', from: 'client', to: 'server', label: 'TCP SYN -> SYN-ACK -> ACK', animated: true, pulseColor: 'emerald' },
      ],
      whatChanged: { en: 'TCP Connection Established (ESTABLISHED)', ta: 'TCP Connection ready aayiduchu' },
    },
    {
      id: 'frame-3-http-get',
      scene: 'http-payload',
      title: { en: '3. HTTP Request & Response', ta: '3. HTTP Payload Transport' },
      caption: {
        en: 'Client transmits "GET /orders/42 HTTP/1.1". Gateway terminates TLS, runs routing, and replies with 200 OK.',
        ta: 'Client "GET /orders/42" anuppudhu. Kadai gateway data eduthu 200 OK JSON response thiruppi anuppudhu.',
      },
      elements: [
        { id: 'client', type: 'actor', label: 'Customer Phone', x: 15, y: 50, status: 'success', badge: '200 OK' },
        { id: 'dns', type: 'cylinder', label: 'DNS Server', x: 50, y: 20, status: 'idle' },
        { id: 'server', type: 'box', label: 'Kadai Gateway', sublabel: '200 OK', x: 85, y: 50, status: 'success', badge: 'Order Found' },
      ],
      connections: [
        { id: 'c3', from: 'server', to: 'client', label: 'HTTP/1.1 200 OK (JSON)', animated: true, pulseColor: 'emerald' },
      ],
      whatChanged: { en: 'Response received in 18ms', ta: '18ms-la response vandhuduchu' },
    },
  ],
};
