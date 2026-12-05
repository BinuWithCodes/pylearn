import type { ExplainerDef } from '../explainer-types';

export const gitCommitGraphExplainer: ExplainerDef = {
  id: 'git-commit-graph',
  sceneId: 'git-commit-graph',
  aliases: ['git-branch-visual', 'git-rebase-visual'],
  title: {
    en: 'Git Commit DAG, Branching & Linear Rebase',
    ta: 'Git Commit DAG, Branching & Rebase eppadi velai seiyuthu',
  },
  subtitle: {
    en: 'Commits are immutable snapshots pointing backward to parent SHAs; branches are movable labels.',
    ta: 'Commits ellam immutable snapshots; branch na adha point panra oru label mattum thaan.',
  },
  kadaiContext: {
    en: 'At Hearthstack, Karthik merges main daily while you build Kadai cart pricing on a feature branch.',
    ta: 'Hearthstack-la Karthik daily main update panraar; neenga feature branch-la Kadai cart build panreenga.',
  },
  codeSnippet: `# Snapshot & branch workflow in Kadai
git checkout -b feat/gst-pricing
git add kadai/pricing.py
git commit -m "feat: add 5% GST slab"
git rebase main`,
  tryIt: {
    paramName: 'workflow',
    label: { en: 'Branch strategy', ta: 'Branch murai' },
    defaultValue: 'rebase',
    options: ['merge-commit', 'rebase'],
  },
  frames: [
    {
      id: 'git-f1',
      scene: 'commit-snapshot',
      title: { en: '1. Commit Snapshot on main', ta: '1. main-la Commit Snapshot' },
      caption: {
        en: 'HEAD points to branch label `main`, which holds commit `c101`. Every commit stores the full directory snapshot.',
        ta: 'HEAD `main` branch label-a point pannuthu (`c101`). Ovvoru commit-um full folder snapshot.',
      },
      elements: [
        { id: 'c1', type: 'circle', label: 'c101', sublabel: 'init kadai', x: 25, y: 45, status: 'success', badge: 'main' },
        { id: 'head', type: 'box', label: 'HEAD', sublabel: '-> main', x: 25, y: 18, width: 14, height: 14, status: 'active' },
      ],
      connections: [
        { id: 'h-c1', from: 'head', to: 'c1', label: 'tracks', animated: true, pulseColor: 'cyan' },
      ],
      highlightCode: [1],
      whatChanged: { en: 'HEAD tracks `main` at c101', ta: 'HEAD `main` c101-la irukku' },
    },
    {
      id: 'git-f2',
      scene: 'branch-diverge',
      title: { en: '2. Branch Diverges in Parallel', ta: '2. Parallel Branch Create' },
      caption: {
        en: 'Creating `feat/gst-pricing` lets you commit `f202` safely while main advances to `c102` independently.',
        ta: '`feat/gst-pricing` branch create pannadhum main `c102`-ku ponalum unga `f202` safe-aa irukkum.',
      },
      elements: [
        { id: 'c1', type: 'circle', label: 'c101', sublabel: 'base', x: 20, y: 42, status: 'idle' },
        { id: 'c2', type: 'circle', label: 'c102', sublabel: 'hotfix on main', x: 55, y: 28, status: 'warning', badge: 'main' },
        { id: 'f1', type: 'circle', label: 'f202', sublabel: 'gst pricing', x: 55, y: 72, status: 'active', badge: 'feat' },
      ],
      connections: [
        { id: 'c1-c2', from: 'c1', to: 'c2', label: 'parent', pulseColor: 'amber' },
        { id: 'c1-f1', from: 'c1', to: 'f1', label: 'branch', animated: true, pulseColor: 'cyan' },
      ],
      highlightCode: [2, 3, 4],
      whatChanged: { en: 'Two parallel histories share common ancestor c101', ta: 'Rendu histories-kum c101 common base' },
    },
    {
      id: 'git-f3',
      scene: 'rebase-linear',
      title: { en: '3. Linear History via Rebase', ta: '3. Rebase moolam Linear History' },
      caption: {
        en: '`git rebase main` replays `f202` cleanly on top of `c102` as `f202\'`, keeping `git log` clean and bisectable.',
        ta: '`git rebase main` panna `f202` apdiye `c102` mela `f202\'-aa replay aagi history clean aagum.',
      },
      elements: [
        { id: 'c1', type: 'circle', label: 'c101', x: 18, y: 50, status: 'idle' },
        { id: 'c2', type: 'circle', label: 'c102', x: 50, y: 50, status: 'success', badge: 'main' },
        { id: 'f1p', type: 'circle', label: "f202'", sublabel: 'rebased HEAD', x: 82, y: 50, status: 'success', badge: 'HEAD' },
      ],
      connections: [
        { id: 'l1', from: 'c1', to: 'c2', pulseColor: 'emerald' },
        { id: 'l2', from: 'c2', to: 'f1p', label: 'replay', animated: true, pulseColor: 'emerald' },
      ],
      highlightCode: [5],
      whatChanged: { en: 'Feature commit now descends directly from latest main', ta: 'Feature commit ipo latest main mela irukku' },
    },
  ],
};
