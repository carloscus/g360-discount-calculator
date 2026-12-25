/**
 * @module Utilidades de Formato
 * @description Funciones para formateo de números y monedas
 *
 * @author Carlos Cusi (CCUSI)
 * @created 2026-03-25
 * @version 1.0.0
 */

import { CURRENCY_SYMBOL, CURRENCY_CODE } from '../types';

// roundToDecimals está definido en este módulo (ver más abajo).
// Se importaba previamente desde calculations.ts, lo que generaba un
// import circular: calculations <- formatting <- calculations. Ya no importa.

// ========================================
// Formateo de Moneda Peruana (Soles)
// ========================================

/**
 * Formatea un número como moneda peruana (S/)
 * @param value - Valor numérico
 * @param showSymbol - Si mostrar el símbolo de moneda (por defecto true)
 * @returns String formateado (ej: "S/ 1,000.00")
 */
export function formatCurrency(value: number, showSymbol: boolean = true): string {
  const formatted = new Intl.NumberFormat('es-PE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);

  return showSymbol ? `${CURRENCY_SYMBOL} ${formatted}` : formatted;
}

/**
 * Formatea un número como moneda peruana compacta
 * @param value - Valor numérico
 * @returns String formateado compacto (ej: "S/ 1.2K")
 */
export function formatCurrencyCompact(value: number): string {
  if (value >= 1000000) {
    return `${CURRENCY_SYMBOL} ${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `${CURRENCY_SYMBOL} ${(value / 1000).toFixed(1)}K`;
  }
  return formatCurrency(value);
}

// ========================================
// Formateo de Porcentajes
// ========================================

/**
 * Formatea un porcentaje con símbolo %
 * @param value - Valor del porcentaje
 * @param decimals - Número de decimales (por defecto 2)
 * @returns String formateado (ej: "25.80%")
 */
export function formatPercentage(value: number, decimals: number = 2): string {
  return `${roundToDecimals(value, decimals).toFixed(decimals)}%`;
}

/**
 * Formatea un porcentaje compacto (sin decimales si es entero)
 * @param value - Valor del porcentaje
 * @returns String formateado (ej: "25%" o "25.5%")
 */
export function formatPercentageCompact(value: number): string {
  if (Number.isInteger(value)) {
    return `${value}%`;
  }
  return `${roundToDecimals(value, 1).toFixed(1)}%`;
}

// ========================================
// Formateo de Números
// ========================================

/**
 * Formatea un número con separadores de miles
 * @param value - Valor numérico
 * @param decimals - Número de decimales (por defecto 2)
 * @returns String formateado (ej: "1,000.00")
 */
export function formatNumber(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat('es-PE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

/**
 * Formatea un número entero con separadores de miles
 * @param value - Valor numérico
 * @returns String formateado (ej: "1,000")
 */
export function formatInteger(value: number): string {
  return new Intl.NumberFormat('es-PE', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(Math.round(value));
}

// ========================================
// Parseo de Entradas
// ========================================

/**
 * Limpia un string de entrada para obtener solo números y punto decimal
 * @param input - String de entrada
 * @returns String limpio (ej: "1,000.50" -> "1000.50")
 */
export function cleanNumericInput(input: string): string {
  // Remover todo excepto números y punto decimal
  let cleaned = input.replace(/[^\d.]/g, '');
  
  // Asegurar que solo haya un punto decimal
  const parts = cleaned.split('.');
  if (parts.length > 2) {
    cleaned = parts[0] + '.' + parts.slice(1).join('');
  }
  
  return cleaned;
}

/**
 * Parsea un string a número, retornando 0 si es inválido
 * @param input - String de entrada
 * @returns Número parseado
 */
export function parseNumber(input: string): number {
  const cleaned = cleanNumericInput(input);
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Parsea un porcentaje (removiendo el símbolo % si existe)
 * @param input - String de entrada
 * @returns Número del porcentaje
 */
export function parsePercentage(input: string): number {
  const cleaned = input.replace(/[^\d.]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

// ========================================
// Formateo de Input para Display
// ========================================

/**
 * Formatea un valor para mostrar en un input (con prefijo S/)
 * @param value - Valor numérico
 * @returns String formateado para input (ej: "S/ 1,000.00")
 */
export function formatInputCurrency(value: number): string {
  if (value === 0) return '';
  return formatCurrency(value);
}

/**
 * Formatea un porcentaje para mostrar en input
 * @param value - Valor del porcentaje
 * @returns String formateado para input (ej: "15")
 */
export function formatInputPercentage(value: number): string {
  if (value === 0) return '';
  return value.toString();
}

// ========================================
// Utilidades de Visualización
// ========================================

/**
 * Genera texto de ahorro formateado
 * @param savings - Cantidad ahorrada
 * @returns Texto descriptivo (ej: "Ahorras S/ 257.95")
 */
export function formatSavingsText(savings: number): string {
  return `Ahorras ${formatCurrency(savings)}`;
}

/**
 * Genera texto de descuento efectivo
 * @param effectiveDiscount - Porcentaje de descuento efectivo
 * @param exactValue - Valor exacto (opcional)
 * @returns Texto descriptivo
 */
export function formatEffectiveDiscountText(
  effectiveDiscount: number,
  exactValue?: number
): string {
  const mainText = `Descuento efectivo: ${formatPercentage(effectiveDiscount)}`;
  
  if (exactValue !== undefined && exactValue !== effectiveDiscount) {
    return `${mainText} (${formatPercentage(exactValue, 3)} exacto)`;
  }
  
  return mainText;
}

/**
 * Genera texto de precio final destacado
 * @param finalPrice - Precio final
 * @returns Texto formateado para display grande
 */
export function formatFinalPriceText(finalPrice: number): string {
  return formatCurrency(finalPrice);
}

// ========================================
// Constantes de Formato
// ========================================

export const LOCALE = 'es-PE';
export const DECIMAL_PLACES = 2;
export const COMPACT_THRESHOLD = 1000;

/**
 * Incrementa en 1 una cadena de dígitos decimales con acarreo.
 * Ejemplos: "999" -> "1000", "0" -> "1", "129" -> "130".
 * @param digits - Cadena de dígitos decimales
 * @returns Cadena incrementada con acarreo
 */
function incrementarDecimal(digits: string): string {
  let i = digits.length - 1;
  let acarreo = 1;
  const out = digits.split('');
  while (i >= 0 && acarreo) {
    const n = Number(out[i]) + acarreo;
    out[i] = String(n % 10);
    acarreo = n >= 10 ? 1 : 0;
    i -= 1;
  }
  if (acarreo) out.unshift('1');
  return out.join('');
}

/**
 * Redondea un número a decimales específicos con semántica
 * ROUND_HALF_UP away-from-zero (contrato G360 §Redondeo).
 *
 * Trabaja sobre la representación decimal corta del valor absoluto
 * (sin `toPrecision`) para evitar que la representación binaria de los
 * floats distorsione empates como 2.675 -> 2.68 o 1.005 -> 1.01.
 * Los empates se alejan de cero, nunca "redondeo al par" (banker's).
 * @param value - Valor a redondear
 * @param decimals - Número de decimales (entero >= 0)
 * @returns Valor redondeado
 */
export function roundToDecimals(value: number, decimals: number = 2): number {
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 20) {
    throw new RangeError(`decimals debe ser entero entre 0 y 20, recibido: ${decimals}`);
  }

  if (!Number.isFinite(value)) return value;

  const negativo = value < 0 || Object.is(value, -0);

  // Repr decimal corta del valor absoluto (puede traer notación 'e')
  let s = Math.abs(value).toString();

  let intPart = '';
  let fracPart = '';
  let exp = 0;

  const eIndex = s.indexOf('e');
  if (eIndex !== -1) {
    exp = Number(s.slice(eIndex + 1));
    s = s.slice(0, eIndex);
  }

  const dotIndex = s.indexOf('.');
  if (dotIndex !== -1) {
    intPart = s.slice(0, dotIndex);
    fracPart = s.slice(dotIndex + 1);
  } else {
    intPart = s;
    fracPart = '';
  }

  // digits = toda la secuencia de dígitos significativos del valor absoluto
  const digits = intPart + fracPart;
  // pd = posición del punto decimal dentro de `digits` (0-indexado desde el inicio)
  const pd = intPart.length + exp;
  // K = dígitos a conservar desde el inicio de `digits`
  const K = pd + decimals;

  let P: string;
  if (K >= digits.length) {
    // Sin descartados, sin incremento: rellenar con ceros a la derecha
    P = digits + '0'.repeat(K - digits.length);
  } else if (K > 0) {
    P = digits.slice(0, K);
    const siguiente = digits[K];
    if (siguiente >= '5') {
      P = incrementarDecimal(P);
    }
  } else if (K === 0) {
    P = '0';
    const siguiente = digits[0];
    if (siguiente >= '5') {
      P = '1';
    }
  } else {
    // K < 0: el primer dígito relevante queda por debajo de la precisión
    P = '0';
  }

  // Reconstruir con el punto en P.length - decimals (recalculado tras acarreo)
  let txt: string;
  if (decimals === 0) {
    txt = P;
  } else if (P.length <= decimals) {
    txt = '0.' + '0'.repeat(decimals - P.length) + P;
  } else {
    txt = P.slice(0, P.length - decimals) + '.' + P.slice(P.length - decimals);
  }

  return Number((negativo ? '-' : '') + txt);
}