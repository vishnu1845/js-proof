import { engineFromUserAgent } from './engine-label';

describe('engineFromUserAgent', () => {
  it('names Chrome and V8', () => {
    const ua =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36';
    expect(engineFromUserAgent(ua)).toEqual({ id: 'chromium', label: 'Chrome 153 · V8' });
  });

  it('names Edge before Chrome (Edge also says Chrome)', () => {
    const ua =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36 Edg/153.0.0.0';
    expect(engineFromUserAgent(ua).label).toBe('Edge 153 · V8');
  });

  it('names Firefox and SpiderMonkey', () => {
    const ua = 'Mozilla/5.0 (X11; Linux x86_64; rv:155.0) Gecko/20100101 Firefox/155.0';
    expect(engineFromUserAgent(ua)).toEqual({
      id: 'firefox',
      label: 'Firefox 155 · SpiderMonkey',
    });
  });

  it('names Safari and JavaScriptCore', () => {
    const ua =
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.2 Safari/605.1.15';
    expect(engineFromUserAgent(ua)).toEqual({
      id: 'webkit',
      label: 'Safari 26.2 · JavaScriptCore',
    });
  });

  it('falls back to a plain label', () => {
    expect(engineFromUserAgent('curl/8.0')).toEqual({ id: null, label: 'your browser' });
  });
});
