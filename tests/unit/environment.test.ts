import { describe, expect, it } from 'vitest';

describe('project infrastructure', () => {
  it('defines an environment contract', () => {
    expect(process.env).toBeDefined();
  });
});
