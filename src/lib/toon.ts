// TOON (Token-Optimized Object Notation) Converter
// Converts JSON to a more compact format to save tokens

export interface ConversionResult {
  output: string;
  error?: string;
}

// Convert JSON to TOON format
export function jsonToToon(jsonString: string): ConversionResult {
  try {
    const parsed = JSON.parse(jsonString);
    const toon = compressObject(parsed);
    return { output: toon };
  } catch (error) {
    return { output: '', error: error instanceof Error ? error.message : 'Invalid JSON' };
  }
}

// Convert TOON to JSON format
export function toonToJson(toonString: string): ConversionResult {
  try {
    const expanded = expandObject(toonString);
    const json = JSON.stringify(expanded, null, 2);
    return { output: json };
  } catch (error) {
    return { output: '', error: error instanceof Error ? error.message : 'Invalid TOON format' };
  }
}

// Compress JSON object to TOON format
function compressObject(obj: any): string {
  if (obj === null) return 'n';
  if (obj === true) return 't';
  if (obj === false) return 'f';
  if (typeof obj === 'number') return obj.toString();
  if (typeof obj === 'string') return `"${obj}"`;
  
  if (Array.isArray(obj)) {
    const items = obj.map(item => compressObject(item)).join(',');
    return `[${items}]`;
  }
  
  if (typeof obj === 'object') {
    const entries = Object.entries(obj)
      .map(([key, value]) => `${key}:${compressObject(value)}`)
      .join(',');
    return `{${entries}}`;
  }
  
  return String(obj);
}

// Expand TOON format back to JSON object
function expandObject(toon: string): any {
  toon = toon.trim();
  
  if (toon === 'n') return null;
  if (toon === 't') return true;
  if (toon === 'f') return false;
  
  // Number
  if (/^-?\d+(\.\d+)?$/.test(toon)) {
    return parseFloat(toon);
  }
  
  // String
  if (toon.startsWith('"') && toon.endsWith('"')) {
    return toon.slice(1, -1);
  }
  
  // Array
  if (toon.startsWith('[') && toon.endsWith(']')) {
    const content = toon.slice(1, -1).trim();
    if (!content) return [];
    
    const items = splitByComma(content);
    return items.map(item => expandObject(item));
  }
  
  // Object
  if (toon.startsWith('{') && toon.endsWith('}')) {
    const content = toon.slice(1, -1).trim();
    if (!content) return {};
    
    const pairs = splitByComma(content);
    const result: any = {};
    
    pairs.forEach(pair => {
      const colonIndex = pair.indexOf(':');
      if (colonIndex === -1) throw new Error('Invalid TOON format: missing colon');
      
      const key = pair.slice(0, colonIndex).trim();
      const value = pair.slice(colonIndex + 1).trim();
      result[key] = expandObject(value);
    });
    
    return result;
  }
  
  throw new Error('Invalid TOON format');
}

// Helper to split by comma while respecting nested structures
function splitByComma(str: string): string[] {
  const result: string[] = [];
  let current = '';
  let depth = 0;
  let inString = false;
  
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    
    if (char === '"' && (i === 0 || str[i - 1] !== '\\')) {
      inString = !inString;
    }
    
    if (!inString) {
      if (char === '{' || char === '[') depth++;
      if (char === '}' || char === ']') depth--;
      
      if (char === ',' && depth === 0) {
        result.push(current.trim());
        current = '';
        continue;
      }
    }
    
    current += char;
  }
  
  if (current.trim()) {
    result.push(current.trim());
  }
  
  return result;
}

// Count tokens (approximate using character count / 4)
export function countTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

// Calculate savings percentage
export function calculateSavings(originalTokens: number, compressedTokens: number): number {
  if (originalTokens === 0) return 0;
  return Math.round(((originalTokens - compressedTokens) / originalTokens) * 100);
}
