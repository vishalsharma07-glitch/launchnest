import type { ReraProvider } from './types.js';
import { MahareraProvider } from './maharera.js';

/**
 * One provider per state portal. Maharashtra ships first; add states by
 * implementing ReraProvider and registering here. States without a provider
 * degrade to manual review — the product works everywhere from day one.
 */
export function buildProviders(): Map<string, ReraProvider> {
  const maharera = new MahareraProvider();
  return new Map<string, ReraProvider>([[maharera.state, maharera]]);
}
