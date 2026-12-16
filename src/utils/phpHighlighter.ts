export type TokenType =
  | 'tag'
  | 'keyword'
  | 'variable'
  | 'string'
  | 'number'
  | 'comment'
  | 'function'
  | 'operator'
  | 'plain';

export interface CodeToken {
  type: TokenType;
  value: string;
}

const KEYWORDS = new Set([
  'echo',
  'class',
  'extends',
  'public',
  'private',
  'protected',
  'function',
  'if',
  'else',
  'elseif',
  'while',
  'for',
  'foreach',
  'as',
  'new',
  'return',
  'die',
  'isset',
  'array',
]);

const BUILTIN_FUNCTIONS = new Set([
  'strlen',
  'strtoupper',
  'strtolower',
  'strrev',
  'str_word_count',
  'max',
  'min',
  'sqrt',
  'pow',
  'rand',
  'date',
  'fopen',
  'fwrite',
  'fclose',
  'fread',
  'filesize',
  'nl2br',
  'mysqli_connect',
  'mysqli_connect_error',
  'mysqli_query',
  'mysqli_select_db',
  'mysqli_num_rows',
  'mysqli_fetch_assoc',
  'mysqli_close',
  'setcookie',
  'time',
  'imagecreatetruecolor',
  'imagecolorallocate',
  'imagefill',
  'imagerectangle',
  'imageellipse',
  'header',
  'imagepng',
  'imagedestroy',
]);

export function tokenizePhpLine(line: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;

  const pushToken = (type: TokenType, value: string) => {
    if (!value) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.type === type) {
      prev.value += value;
    } else {
      tokens.push({type, value});
    }
  };

  while (i < line.length) {
    // PHP open/close tags
    if (line.startsWith('<?php', i)) {
      pushToken('tag', '<?php');
      i += 5;
      continue;
    }
    if (line.startsWith('?>', i)) {
      pushToken('tag', '?>');
      i += 2;
      continue;
    }

    // Single-line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      pushToken('comment', line.slice(i));
      break;
    }

    // String literals ("..." or '...')
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\' && j + 1 < line.length) {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      pushToken('string', line.slice(i, j));
      i = j;
      continue;
    }

    // Variables ($var)
    if (line[i] === '$') {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) {
        j++;
      }
      if (j > i + 1) {
        pushToken('variable', line.slice(i, j));
        i = j;
        continue;
      }
    }

    // Numbers
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9.]/.test(line[j])) {
        j++;
      }
      pushToken('number', line.slice(i, j));
      i = j;
      continue;
    }

    // Identifiers, keywords, built-ins, and function calls
    if (/[A-Za-z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) {
        j++;
      }
      const word = line.slice(i, j);
      const lower = word.toLowerCase();

      if (KEYWORDS.has(lower)) {
        pushToken('keyword', word);
      } else if (BUILTIN_FUNCTIONS.has(lower) || line[j] === '(') {
        pushToken('function', word);
      } else {
        pushToken('plain', word);
      }
      i = j;
      continue;
    }

    // Multi-char operators
    if (line.startsWith('=>', i) || line.startsWith('->', i) || line.startsWith('.=', i)) {
      pushToken('operator', line.slice(i, i + 2));
      i += 2;
      continue;
    }

    // Single-char operators & punctuation
    if (/[=<>!+\-*/.;,:(){}[\]]/.test(line[i])) {
      pushToken('operator', line[i]);
      i++;
      continue;
    }

    // Whitespace or any other character
    pushToken('plain', line[i]);
    i++;
  }

  return tokens;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
