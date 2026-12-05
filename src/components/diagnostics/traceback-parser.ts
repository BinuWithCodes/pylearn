import { getExceptionInfo, type ExceptionMeta } from './exception-database';
import type { BilingualString } from '../../i18n/types';

export interface TracebackFrame {
  filename: string;
  lineNumber: number;
  functionName: string;
  codeLine?: string;
}

export interface ParsedTraceback {
  errorType: string;
  errorMessage: string;
  lineNumber?: number;
  frames: TracebackFrame[];
  rawTraceback: string;
}

export interface DemystifiedError {
  parsed: ParsedTraceback;
  meta: ExceptionMeta;
  headline: BilingualString;
  explanation: BilingualString;
  analogy: BilingualString;
  fixSuggestion: BilingualString;
  pictorialCue: string;
}

export function parseTraceback(rawTraceback: string): ParsedTraceback {
  if (!rawTraceback || typeof rawTraceback !== 'string') {
    return {
      errorType: 'RuntimeError',
      errorMessage: 'Unknown error occurred.',
      frames: [],
      rawTraceback: '',
    };
  }

  const lines = rawTraceback.split('\n');
  const frames: TracebackFrame[] = [];

  // Frame regex: File "...", line 123, in func_name
  const frameRegex = /File\s+["'](.*?)["'],\s+line\s+(\d+)(?:,\s+in\s+(.*))?/i;
  // Error regex: SomeError: message
  const errorRegex = /([A-Z][a-zA-Z0-9_]*Error|[A-Z][a-zA-Z0-9_]*Exception):\s*(.*)/;

  let errorType = 'RuntimeError';
  let errorMessage = '';
  let deepestLineNumber: number | undefined;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    const frameMatch = line.match(frameRegex);
    if (frameMatch) {
      const filename = frameMatch[1];
      const lineNumber = parseInt(frameMatch[2], 10);
      const functionName = frameMatch[3] ? frameMatch[3].trim() : '<module>';
      let codeLine: string | undefined;

      // The next line often contains the actual source code
      if (i + 1 < lines.length && !lines[i + 1].trim().startsWith('File ') && !lines[i + 1].match(errorRegex)) {
        codeLine = lines[i + 1].trim();
      }

      frames.push({
        filename,
        lineNumber,
        functionName,
        codeLine,
      });

      deepestLineNumber = lineNumber;
    }

    const errorMatch = line.match(errorRegex);
    if (errorMatch) {
      errorType = errorMatch[1];
      errorMessage = errorMatch[2].trim();
    }
  }

  // If no error regex matched, check last non-empty line
  if (errorType === 'RuntimeError') {
    const lastLine = lines.filter((l) => l.trim().length > 0).pop() || '';
    const match = lastLine.match(/([A-Z][a-zA-Z0-9_]*Error)/);
    if (match) {
      errorType = match[1];
      errorMessage = lastLine;
    } else if (lastLine) {
      errorMessage = lastLine;
    }
  }

  // If no frame line matched, check for "line N" in raw text
  if (!deepestLineNumber) {
    const fallbackLineMatch = rawTraceback.match(/line (\d+)/i);
    if (fallbackLineMatch) {
      deepestLineNumber = parseInt(fallbackLineMatch[1], 10);
    }
  }

  return {
    errorType,
    errorMessage: errorMessage || rawTraceback,
    lineNumber: deepestLineNumber,
    frames,
    rawTraceback,
  };
}

export function demystify(parsed: ParsedTraceback): DemystifiedError {
  const meta = getExceptionInfo(parsed.errorType);

  const lineSuffixEn = parsed.lineNumber ? ` (Line ${parsed.lineNumber})` : '';
  const lineSuffixTa = parsed.lineNumber ? ` (Line ${parsed.lineNumber})` : '';

  const headline: BilingualString = {
    en: `${meta.headline.en}${lineSuffixEn}`,
    ta: `${meta.headline.ta}${lineSuffixTa}`,
  };

  return {
    parsed,
    meta,
    headline,
    explanation: meta.explanation,
    analogy: meta.analogy,
    fixSuggestion: meta.fixSuggestion,
    pictorialCue: meta.pictorialCue,
  };
}
