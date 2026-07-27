import {CURRENCY_LOCALE, CURRENCY_SYMBOL} from '../config/env';


export function formatCurrency(value : number | string , {compact = false} = {}) {
  const amount = Number(value) || 0;
  if (compact && Math.abs(amount) >= 100000) {
    return `${CURRENCY_SYMBOL}${(amount / 100000).toFixed(1)}L`;
  }
  if (compact && Math.abs(amount) >= 1000) {
    return `${CURRENCY_SYMBOL}${(amount / 1000).toFixed(1)}K`;
  }
  return `${CURRENCY_SYMBOL}${amount.toLocaleString(CURRENCY_LOCALE, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}


export function formatNumber(value : number | string) {
  return (Number(value) || 0).toLocaleString(CURRENCY_LOCALE);
}


export function toPercent(fraction : number | string) {
  return `${Math.round((Number(fraction) || 0) * 100)}%`;
}


export function initialsOf(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('');
}
