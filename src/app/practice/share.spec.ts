import { fromFragment, toFragment } from './share';

describe('share links', () => {
  it('round-trips code, mode and env', () => {
    const shared = {
      code: "console.log('Naruto', 1 + 1);\n// ₹ and émoji 🍥",
      mode: 'script',
      env: 'dom',
    } as const;

    expect(fromFragment(toFragment(shared))).toEqual(shared);
  });

  it('leaves the defaults out of the link', () => {
    const fragment = toFragment({ code: '1', mode: 'module', env: 'worker' });

    expect(fragment).not.toContain('mode=');
    expect(fragment).not.toContain('env=');
    expect(fromFragment(fragment)).toEqual({ code: '1', mode: 'module', env: 'worker' });
  });

  it('accepts a leading #', () => {
    expect(fromFragment('#' + toFragment({ code: 'x', mode: 'module', env: 'worker' }))?.code).toBe(
      'x',
    );
  });

  it('returns null for an empty or broken link', () => {
    expect(fromFragment('')).toBeNull();
    expect(fromFragment(null)).toBeNull();
    expect(fromFragment('mode=script')).toBeNull();
  });
});
