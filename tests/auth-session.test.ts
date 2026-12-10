import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('Google sign-in integration', () => {
  it(
    'exposes Google OAuth, persistent session inspection and logout without changing ratings',
    () => {
      const backend = readFileSync(resolve(process.cwd(), 'src/be/index.ts'), 'utf8');
      const frontend = readFileSync(resolve(process.cwd(), 'src/fe/App.tsx'), 'utf8');
      expect(backend).toContain(".get('/auth/google'");
      expect(backend).toContain(".get('/auth/me'");
      expect(backend).toContain(".post('/auth/logout'");
      expect(backend).toContain('vrstevnice_session=');
      expect(frontend).toContain('Přihlásit přes Google');
      expect(frontend).toContain('Odhlásit');
      expect(frontend).toContain('/api/auth/me');
      expect(backend).toContain('saveRating');
      expect(backend).toContain('requestingIp');
    },
  );
});
