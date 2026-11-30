import { describe, it, expect } from 'vitest';
import { calculatePricingResults } from './calculations.js';

describe('calculatePricingResults - defensa en profundidad', () => {
  it('trata sellingPrice Infinity como 0', () => {
    const result = calculatePricingResults(100, Infinity);

    expect(result.sellingPrice).toBe(0);
    expect(result.grossMargin).toBe(0); // calculateMargin devuelve 0 si price === 0
    expect(result.ivaAmount).toBe(0);
    expect(result.finalPrice).toBe(0);
    expect(result.grossProfit).toBe(-100);
    expect(result.grossProfitWithIGV).toBe(-100);
    // markup con costo > 0 y precio 0: ((0 - 100) / 100) * 100 = -100
    expect(result.markup).toBe(-100);
  });

  it('trata sellingPrice -Infinity como 0', () => {
    const result = calculatePricingResults(100, -Infinity);

    expect(result.sellingPrice).toBe(0);
    expect(result.grossMargin).toBe(0);
    expect(result.ivaAmount).toBe(0);
    expect(result.finalPrice).toBe(0);
    // markup con costo > 0 y precio 0: ((0 - 100) / 100) * 100 = -100
    expect(result.markup).toBe(-100);
  });

  it('trata sellingPrice NaN como 0', () => {
    const result = calculatePricingResults(100, NaN);

    expect(result.sellingPrice).toBe(0);
    expect(result.grossMargin).toBe(0);
    expect(result.ivaAmount).toBe(0);
    expect(result.finalPrice).toBe(0);
    // markup con costo > 0 y precio 0: ((0 - 100) / 100) * 100 = -100
    expect(result.markup).toBe(-100);
  });

  it('con sellingPrice válido funciona normalmente', () => {
    const result = calculatePricingResults(100, 150);

    expect(result.sellingPrice).toBe(150);
    expect(result.grossMargin).toBe(33.33);
    expect(result.markup).toBe(50);
    expect(result.finalPrice).toBe(150);
    expect(result.grossProfit).toBe(50);
  });
});
