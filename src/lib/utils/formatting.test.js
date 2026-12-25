import { describe, it, expect } from 'vitest';
import { roundToDecimals } from './formatting.js';

describe('roundToDecimals - golden vectors (contrato §Redondeo)', () => {
  const vectores = [
    // [valor, decimals, esperado]
    [0.005, 2, 0.01],
    [-0.005, 2, -0.01],
    [2.5, 0, 3],
    [-2.5, 0, -3],
    [3.5, 0, 4],
    [2.675, 2, 2.68],
    [1.005, 2, 1.01],
    [0.125, 2, 0.13],
    [1.004999, 2, 1.0],
    [0.999, 2, 1.0],
    [1.234565, 5, 1.23457],
    [1.234564, 5, 1.23456],
  ];

  it.each(vectores)('roundToDecimals(%s, %s) = %s', (valor, decimals, esperado) => {
    expect(roundToDecimals(valor, decimals)).toBe(esperado);
  });
});
