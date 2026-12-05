import type { ExplainerDef } from '../explainer-types';

export const fastapiDiExplainer: ExplainerDef = {
  id: 'di-graph-explainer',
  sceneId: 'fastapi-di-graph',
  aliases: ['fastapi-basics-explainer', 'pydantic-validation-explainer'],
  title: {
    en: 'FastAPI Request Validation & Dependency Injection DAG',
    ta: 'FastAPI Validation & Depends() Dependency Graph',
  },
  subtitle: {
    en: 'FastAPI parses types with Pydantic v2 and resolves `Depends()` factories cleanly before calling your route.',
    ta: 'Route run aagarathukku munnadi Pydantic validate panni `Depends()` dependencies-a inject pannum.',
  },
  kadaiContext: {
    en: 'Inject `get_inventory()` and enforce Pydantic stock bounds cleanly across every Kadai endpoint.',
    ta: 'Every route-la DB or inventory helper duplicate pannaama `Depends(get_inventory)` use pannalaam.',
  },
  codeSnippet: `from fastapi import FastAPI, Depends
from pydantic import BaseModel, Field

app = FastAPI()

class OrderIn(BaseModel):
    sku: str
    qty: int = Field(ge=1)

def get_catalog():
    return {"rice": 60, "dal": 120}

@app.post("/orders")
def create_order(body: OrderIn, catalog: dict = Depends(get_catalog)):
    return {"sku": body.sku, "total": catalog[body.sku] * body.qty}`,
  frames: [
    {
      id: 'di-1',
      scene: 'pydantic-gate',
      title: { en: '1. Pydantic v2 Schema Validation Gate', ta: '1. Pydantic v2 Schema Check' },
      caption: {
        en: 'Before Python route code runs, Pydantic validates JSON against `OrderIn`. Invalid payloads stop immediately with HTTP 422.',
        ta: 'JSON data `OrderIn` schema-ku match aagatti route code-ey run aagama HTTP 422 thiruppi anuppidum.',
      },
      elements: [
        { id: 'req', type: 'actor', label: 'Client JSON', x: 18, y: 48, width: 16, height: 16, status: 'active' },
        { id: 'pyd', type: 'box', label: 'Pydantic v2', sublabel: 'OrderIn(qty>=1)', x: 52, y: 48, width: 22, height: 18, status: 'success', badge: '422 Gate' },
        { id: 'route', type: 'box', label: '@app.post', sublabel: 'create_order', x: 84, y: 48, width: 18, height: 18, status: 'idle' },
      ],
      connections: [
        { id: 'c1', from: 'req', to: 'pyd', label: 'JSON', animated: true, pulseColor: 'cyan' },
        { id: 'c2', from: 'pyd', to: 'route', label: 'validated', pulseColor: 'emerald' },
      ],
      highlightCode: [6, 7, 8],
      whatChanged: { en: 'Validated OrderIn instance ready for handler', ta: 'Validated OrderIn object ready aachu' },
    },
    {
      id: 'di-2',
      scene: 'depends-resolve',
      title: { en: '2. Dependency Injection (`Depends`) Resolution', ta: '2. `Depends()` Inject Panrathu' },
      caption: {
        en: 'FastAPI calls `get_catalog()` once per request, injects the result into `catalog`, and eases mocking in tests.',
        ta: 'Request-ku oru thadava `get_catalog()` run aagi route-ku inject pannum — test panna romba easy!',
      },
      elements: [
        { id: 'dep', type: 'cylinder', label: 'get_catalog()', sublabel: 'Depends()', x: 35, y: 30, width: 22, height: 16, status: 'active' },
        { id: 'route', type: 'box', label: 'create_order', sublabel: '200 OK JSON', x: 75, y: 55, width: 24, height: 18, status: 'success', badge: 'INJECTED' },
      ],
      connections: [
        { id: 'inj', from: 'dep', to: 'route', label: 'injects dict', animated: true, pulseColor: 'emerald' },
      ],
      highlightCode: [10, 14, 15],
      whatChanged: { en: 'Handler runs cleanly with injected service', ta: 'Service dependency cleanly inject aachu' },
    },
  ],
};

export const dockerCicdExplainer: ExplainerDef = {
  id: 'docker-cicd-explainer',
  sceneId: 'docker-layers',
  aliases: ['cicd-pipeline'],
  title: {
    en: 'Multi-Stage Docker Builds & CI/CD Shipping',
    ta: 'Docker Image Layers & Automated CI/CD',
  },
  subtitle: {
    en: 'Order Dockerfile layers from least-changed (`requirements.txt`) to most-changed (`app/`) to keep builds fast.',
    ta: 'Requirements modhalla copy panni code kadaisila potta Docker cache fast-aa irukkum.',
  },
  kadaiContext: {
    en: 'Every Kadai PR runs `ruff`, `mypy`, and `pytest` automatically before building a lean container image.',
    ta: 'Every Kadai commit CI pipeline-la pytest pass aana appuram thaan container deploy aagum.',
  },
  codeSnippet: `FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY kadai/ ./kadai/
CMD ["uvicorn", "kadai.app:app", "--host", "0.0.0.0"]`,
  frames: [
    {
      id: 'dc-1',
      scene: 'layer-cache',
      title: { en: '1. Cached Dependency Layer', ta: '1. Cached Dependencies Layer' },
      caption: {
        en: 'Copying `requirements.txt` before source code keeps heavy `pip install` cached across code edits.',
        ta: 'Code change aanalum `requirements.txt` maaradha varaikum pip layer cached-aa irukkum.',
      },
      elements: [
        { id: 'l1', type: 'box', label: 'python:3.12-slim', x: 22, y: 48, width: 22, height: 16, status: 'idle' },
        { id: 'l2', type: 'box', label: 'pip install (cached)', x: 52, y: 48, width: 22, height: 16, status: 'success', badge: 'CACHED' },
        { id: 'l3', type: 'box', label: 'COPY kadai/', x: 82, y: 48, width: 20, height: 16, status: 'active' },
      ],
      connections: [
        { id: 'c12', from: 'l1', to: 'l2', pulseColor: 'emerald' },
        { id: 'c23', from: 'l2', to: 'l3', animated: true, pulseColor: 'cyan' },
      ],
      highlightCode: [3, 4, 5],
      whatChanged: { en: 'Rebuild skips pip install and finishes in ~2s', ta: 'Build seconds-la mudiyum' },
    },
  ],
};
