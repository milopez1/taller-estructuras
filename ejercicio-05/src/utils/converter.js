import { LIBRAS_POR_KILO } from './constants.js';

export function kilosALibras(kilos) {
  return +(kilos * LIBRAS_POR_KILO);
}
