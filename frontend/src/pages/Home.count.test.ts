// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { describe, expect, it } from 'vitest';
import { count } from './Home';

describe('Home counts', () => {
  it('singular for one, plural otherwise', () => {
    expect(count(1, 'credit curve')).toBe('1 credit curve');
    expect(count(2, 'credit curve')).toBe('2 credit curves');
    expect(count(1, 'index', 'indices')).toBe('1 index');
    expect(count(0, 'index', 'indices')).toBe('0 indices');
  });
});
