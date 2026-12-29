import { BUILD_CONTENT } from './build-content';
import { BUILDS } from './build-list';
import { parseBuild } from './parse-build';

// The code of every build is proven in a real browser: scripts/check-builds.mjs and e2e/build.spec.ts
describe('Builds', () => {
  it('are 12, each with its own content file', () => {
    const slugs = BUILDS.map(({ slug }) => slug);
    expect(slugs).toHaveLength(12);
    expect(new Set(slugs).size).toBe(12);
    expect(Object.keys(BUILD_CONTENT).sort()).toEqual([...slugs].sort());
  });

  it('are read into their parts', async () => {
    const build = parseBuild((await BUILD_CONTENT['counter']()).default);
    expect(build.page.html).toContain('<div class="counter">');
    expect(build.page.css).toContain('.counter');
    expect(build.starter).toContain('function createCounter(root)');
    expect(build.solution).toContain('function draw()');
    expect(build.hints).toHaveLength(3);
    expect(build.followUps).toHaveLength(3);
  });
});
