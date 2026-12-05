import { describe, it, expect } from 'vitest';
import { explainerCatalog, getExplainerById } from '../content/explainers';

describe('Explainer Engine & Catalog Datasets', () => {
  it('loads all authored explainers in catalog', () => {
    expect(explainerCatalog.length).toBeGreaterThanOrEqual(4);

    const httpExp = getExplainerById('explainer-http-lifecycle');
    expect(httpExp).toBeDefined();
    expect(httpExp?.sceneId).toBe('dns-tcp-http');
    expect(httpExp?.frames.length).toBe(3);

    const onionExp = getExplainerById('explainer-middleware-onion');
    expect(onionExp).toBeDefined();
    expect(onionExp?.sceneId).toBe('middleware-onion');

    const btreeExp = getExplainerById('explainer-sql-btree-joins');
    expect(btreeExp).toBeDefined();

    const loopExp = getExplainerById('explainer-asyncio-event-loop');
    expect(loopExp).toBeDefined();
  });

  it('validates frame connections and coordinates format', () => {
    const httpExp = getExplainerById('explainer-http-lifecycle');
    const firstFrame = httpExp!.frames[0];

    expect(firstFrame.elements.length).toBeGreaterThan(0);
    firstFrame.elements.forEach((elem) => {
      expect(elem.x).toBeGreaterThanOrEqual(0);
      expect(elem.x).toBeLessThanOrEqual(100);
      expect(elem.y).toBeGreaterThanOrEqual(0);
      expect(elem.y).toBeLessThanOrEqual(100);
    });

    expect(firstFrame.connections.length).toBeGreaterThan(0);
    expect(firstFrame.connections[0].from).toBe('client');
    expect(firstFrame.connections[0].to).toBe('dns');
  });

  it('checks tryIt interactive parameter configuration', () => {
    const httpExp = getExplainerById('explainer-http-lifecycle');
    expect(httpExp?.tryIt).toBeDefined();
    expect(httpExp?.tryIt?.paramName).toBe('order_id');
    expect(httpExp?.tryIt?.defaultValue).toBe(42);
    expect(httpExp?.tryIt?.options).toContain(42);
  });
});
