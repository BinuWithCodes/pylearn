import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

function scanDirectory(dir: string, fileList: string[] = []): string[] {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      scanDirectory(fullPath, fileList);
    } else if (
      (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.jsx')) &&
      !file.includes('security.test')
    ) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

describe('Production Security Invariants', () => {
  it('enforces 0 instances of dangerous HTML injection across the entire application codebase', () => {
    const srcDir = path.resolve(process.cwd(), 'src');
    const allSourceFiles = scanDirectory(srcDir);

    const forbiddenProp = ['dangerously', 'SetInnerHTML'].join('');
    const violations: { file: string; line: number; content: string }[] = [];

    for (const filePath of allSourceFiles) {
      const content = fs.readFileSync(filePath, 'utf-8');
      const lines = content.split('\n');
      lines.forEach((line: string, index: number) => {
        if (line.includes(forbiddenProp)) {
          violations.push({
            file: path.relative(srcDir, filePath),
            line: index + 1,
            content: line.trim(),
          });
        }
      });
    }

    expect(
      violations,
      `Found forbidden dangerous innerHTML violations: ${JSON.stringify(violations, null, 2)}`
    ).toEqual([]);
  });

  it('validates vercel.json strict CSP headers configuration', () => {
    const vercelConfigPath = path.resolve(process.cwd(), 'vercel.json');
    expect(fs.existsSync(vercelConfigPath)).toBe(true);

    const config = JSON.parse(fs.readFileSync(vercelConfigPath, 'utf-8'));
    const cspHeader = config.headers?.[0]?.headers?.find(
      (h: { key: string }) => h.key === 'Content-Security-Policy'
    );

    expect(cspHeader).toBeDefined();
    expect(cspHeader.value).toContain("default-src 'self'");
    expect(cspHeader.value).toContain('https://api.anthropic.com');
    expect(cspHeader.value).toContain('https://cdn.jsdelivr.net');
    expect(cspHeader.value).toContain("worker-src 'self' blob:");
  });

  it('verifies BYOK API client connects strictly and exclusively to Anthropic API endpoint', () => {
    const sagePath = path.resolve(process.cwd(), 'src/services/sage.ts');
    expect(fs.existsSync(sagePath)).toBe(true);

    const sageSource = fs.readFileSync(sagePath, 'utf-8');
    expect(sageSource).toContain('https://api.anthropic.com/v1/messages');
    expect(sageSource).toContain('anthropic-dangerous-direct-browser-access');

    // Assert no third-party telemetry, proxy, or server endpoints are called
    const urls = sageSource.match(/https?:\/\/[^\s'"`]+/g) || [];
    for (const url of urls) {
      expect(url.startsWith('https://api.anthropic.com')).toBe(true);
    }
  });

  it('enforces 0 external links inside the core learning loop (mission runner)', () => {
    const missionDir = path.resolve(process.cwd(), 'src/components/mission');
    const missionFiles = scanDirectory(missionDir);

    const linkViolations: string[] = [];
    for (const filePath of missionFiles) {
      const content = fs.readFileSync(filePath, 'utf-8');
      if (content.includes('target="_blank"') || /href=["']https?:\/\//.test(content)) {
        linkViolations.push(path.relative(missionDir, filePath));
      }
    }

    expect(
      linkViolations,
      `Found external links inside core mission components: ${linkViolations.join(', ')}`
    ).toEqual([]);
  });
});
