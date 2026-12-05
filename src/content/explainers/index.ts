import type { ExplainerDef } from '../explainer-types';
import { httpLifecycleExplainer } from './http-lifecycle';
import { middlewareOnionExplainer } from './middleware-onion';
import { sqlBtreeJoinsExplainer } from './sql-btree-joins';
import { asyncioEventLoopExplainer } from './asyncio-event-loop';
import { gitCommitGraphExplainer } from './git-workflows';
import {
  memoryModelExplainer,
  callStackExplainer,
  tracebackAnatomyExplainer,
} from './call-stack-traceback';
import { fastapiDiExplainer, dockerCicdExplainer } from './fastapi-di-docker';

export const explainerCatalog: ExplainerDef[] = [
  httpLifecycleExplainer,
  middlewareOnionExplainer,
  sqlBtreeJoinsExplainer,
  asyncioEventLoopExplainer,
  gitCommitGraphExplainer,
  memoryModelExplainer,
  callStackExplainer,
  tracebackAnatomyExplainer,
  fastapiDiExplainer,
  dockerCicdExplainer,
];

export function getExplainerById(id: string): ExplainerDef | undefined {
  return explainerCatalog.find(
    (exp) => exp.id === id || exp.sceneId === id || exp.aliases?.includes(id)
  );
}

export * from '../explainer-types';
export {
  httpLifecycleExplainer,
  middlewareOnionExplainer,
  sqlBtreeJoinsExplainer,
  asyncioEventLoopExplainer,
  gitCommitGraphExplainer,
  memoryModelExplainer,
  callStackExplainer,
  tracebackAnatomyExplainer,
  fastapiDiExplainer,
  dockerCicdExplainer,
};
