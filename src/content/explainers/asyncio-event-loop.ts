import type { ExplainerDef } from '../explainer-types';

export const asyncioEventLoopExplainer: ExplainerDef = {
  id: 'explainer-asyncio-event-loop',
  sceneId: 'asyncio-event-loop',
  title: {
    en: 'Asyncio Event Loop & Non-Blocking I/O',
    ta: 'Asyncio Event Loop: Non-Blocking I/O epdi velai seiyudhu',
  },
  subtitle: {
    en: 'How Python handles 10,000 concurrent requests without 10,000 OS threads',
    ta: '10,000 threads illama orey event loop-la ella requests-ayum handle panra vidham',
  },
  kadaiContext: {
    en: 'While Task 1 waits for the payment gateway webhook, the event loop yields control and processes Task 2 inventory checks!',
    ta: 'Payment webhook response vara wait panra nerathula, event loop adutha order inventory-a check pannum.',
  },
  codeSnippet: [
    'async def process_order(order_id):',
    '    # Non-blocking pause: yields execution back to the loop',
    '    payment = await payment_gateway.charge(order_id)',
    '    return payment',
  ].join('\n'),
  theaterTinkerCode: [
    'import asyncio',
    'async def mock_task(name, delay):',
    '    print(f"[{name}] Started")',
    '    await asyncio.sleep(delay)',
    '    print(f"[{name}] Finished")',
    '',
    'async def main():',
    '    await asyncio.gather(mock_task("Order_1", 0.1), mock_task("Order_2", 0.05))',
    'asyncio.run(main())',
  ].join('\n'),
  frames: [
    {
      id: 'frame-1-scheduled',
      scene: 'tasks-queued',
      title: { en: '1. Tasks Scheduled on Event Loop', ta: '1. Event Loop-la Tasks Ready' },
      caption: {
        en: 'Two incoming orders schedule coroutines on the single-threaded event loop ready queue.',
        ta: 'Rendu orders event loop ready queue-ku vandhu schedule aagudhu.',
      },
      elements: [
        { id: 'loop', type: 'circle', label: 'Event Loop', sublabel: 'Single Thread', x: 50, y: 35, status: 'active', badge: 'Running' },
        { id: 't1', type: 'box', label: 'Task 1: Order #42', sublabel: 'charge()', x: 20, y: 70, status: 'active', badge: 'Current' },
        { id: 't2', type: 'box', label: 'Task 2: Order #43', sublabel: 'check_stock()', x: 80, y: 70, status: 'idle', badge: 'Ready' },
      ],
      connections: [
        { id: 'c1', from: 'loop', to: 't1', label: 'Executes', animated: true, pulseColor: 'cyan' },
      ],
      whatChanged: { en: 'Task 1 starts execution on main thread', ta: 'Task 1 execute aaga aarambikidhu' },
    },
    {
      id: 'frame-2-yield',
      scene: 'await-yield',
      title: { en: '2. await Yields Control to Next Task', ta: '2. await Panradhanaala Adutha Task-ku Pogudhu' },
      caption: {
        en: 'Task 1 awaits payment I/O and yields control. The event loop immediately executes Task 2 without blocking!',
        ta: 'Task 1 payment-kaaga wait panna await aagudhu. Loop udane Task 2-a execute panna pogudhu!',
      },
      elements: [
        { id: 'loop', type: 'circle', label: 'Event Loop', sublabel: 'Switched Task', x: 50, y: 35, status: 'active', badge: 'Zero Blocking' },
        { id: 't1', type: 'box', label: 'Task 1: Order #42', sublabel: 'Waiting I/O (epoll)', x: 20, y: 70, status: 'warning', badge: 'Awaiting' },
        { id: 't2', type: 'box', label: 'Task 2: Order #43', sublabel: 'Running now!', x: 80, y: 70, status: 'success', badge: 'Active' },
      ],
      connections: [
        { id: 'c2', from: 'loop', to: 't2', label: 'Immediate Switch', animated: true, pulseColor: 'emerald' },
      ],
      whatChanged: { en: 'CPU kept 100% busy during external network latency', ta: 'Network delay nerathilum CPU execute aagi mudinjurukku' },
    },
  ],
};
