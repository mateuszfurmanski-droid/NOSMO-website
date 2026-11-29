// All amounts are in GBP pence per garment. Prototype allowances are NOSMO estimates.
import { trouserById } from './trousers.js';
const prices = {
  front: ['Front NOSMO wordmark', 150],
  sleeve: ['Sleeve NOSMO wordmark', 150],
  symbol: ['Back brain + N', 75],
  number: ['Two-digit style number', 50],
  qr: ['Compact QR', 75],
  name: ['Vertical style name', 50],
  frontArt: ['Front pattern', 200],
  backArt: ['Back pattern', 200],
  company: ['Additional company logo', 200]
};
const small = ['front', 'symbol', 'number', 'qr', 'name'];
const patterned = [...small, 'frontArt', 'backArt'];
const shop = 'Shop garment with NOSMO print';
const blank = 'Unprinted garment';
const allowance = 'NOSMO garment allowance';
const catalogue = {
  'mascot-19184': [null, 'Supplier quote required', []],
  'portwest-pw370': [null, 'Supplier quote required', []],
  'hh-79274': [null, 'Supplier quote required', []],
  'quantum-09': [3000, allowance, patterned],
  'dual-mesh-06': [30000, 'Dual Mesh · 01 Original prototype with NOSMO print', []],
  'vector-lattice-10': [6590, 'Technical hi-vis tee allowance', ['sleeve','symbol','number','qr','name','frontArt','backArt']],
  'leo-newport-yellow': [1274, blank, small],
  'hh-75113-yellow': [6590, blank, small],
  'stonekit-84628-yellow': [2148, blank, small],
  'awdis-jc001-yellow': [610, blank, patterned],
  'awdis-jc001-yellow-06a': [610, blank, patterned],
  'awdis-jc001-black': [610, allowance, patterned],
  'awdis-jc002-black': [956, blank, patterned],
  'nosmo-core-tee-black': [2335, shop, []],
  'worksuit-heavy-tee-black': [2880, shop, []],
  'nosmo-long-sleeve-black': [3114, shop, []],
  'nosmo-system-hoodie-black': [4671, shop, []],
  'nosmo-zip-hoodie-black': [5060, shop, []]
};
export const companyLogoPence = prices.company[1];
export const rateVersion = '2026-11-29/1';
export function priceQuote(id, quantity, companyLogo = false) {
  const trouser = trouserById.get(id);
  if (trouser) return { currency: 'GBP', rateVersion, parts: [['Unprinted trousers', trouser.price]], unitPence: trouser.price, linePence: trouser.price * quantity };
  const [base, label, elements] = catalogue[id];
  if (base === null) return {currency:'GBP', rateVersion, parts:[], unitPence:null, linePence:null, status:'quote_required'};
  const keys = companyLogo ? [...elements, 'company'] : elements;
  const parts = [[label, base], ...keys.map(key => prices[key])];
  const unitPence = parts.reduce((sum, [, pence]) => sum + pence, 0);
  return {currency: 'GBP', rateVersion, parts, unitPence, linePence: unitPence * quantity};
}
