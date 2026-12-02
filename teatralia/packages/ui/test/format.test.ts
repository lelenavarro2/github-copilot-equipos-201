import { describe, expect, it } from 'vitest';
import { formatEuros } from '../src/format.js';

describe('formatEuros', () => {
  it('convierte céntimos a euros con formato español', () => {
    expect(formatEuros(3550)).toBe('35,50 €');
  });

  it('muestra un euro con dos decimales', () => {
    expect(formatEuros(100)).toBe('1,00 €');
  });

  it('formatea correctamente una cantidad inferior a un euro', () => {
    expect(formatEuros(1)).toBe('0,01 €');
  });

  it('formatea cero euros', () => {
    expect(formatEuros(0)).toBe('0,00 €');
  });
});
