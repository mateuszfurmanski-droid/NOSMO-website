// All amounts are in GBP pence per garment. Prototype allowances are NOSMO estimates.
const prices = {
  front: ['Front NOSMO wordmark', 150],
  sleeve: ['Sleeve NOSMO wordmark', 150],
  symbol: ['Back brain + N', 75],
  number: ['Two-digit style number', 50],
  qr: ['Compact QR', 75],
  largeQr: ['Large QR', 150],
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
const large = patterned.map(key => key === 'qr' ? 'largeQr' : key);
const catalogue = {
  'quantum-09': [3000, allowance, patterned],
  'dual-mesh-06': [4500, allowance, ['symbol','number','qr','name','frontArt','backArt']],
  'vector-lattice-10': [6590, 'Technical hi-vis tee allowance', ['sleeve','symbol','number','qr','name','frontArt','backArt']],
  'leo-newport-yellow': [1274, blank, small],
  'hh-75113-yellow': [6590, blank, small],
  'stonekit-84628-yellow': [2148, blank, small],
  'awdis-jc001-yellow': [610, blank, patterned],
  'awdis-jc001-black': [610, allowance, patterned],
  'awdis-jc002-black': [956, blank, large],
  'nosmo-core-tee-black': [2335, shop, []],
  'worksuit-heavy-tee-black': [2880, shop, []],
  'nosmo-long-sleeve-black': [3114, shop, []],
  'nosmo-system-hoodie-black': [4671, shop, []],
  'nosmo-zip-hoodie-black': [5060, shop, []]
};
export const companyLogoPence = prices.company[1];
export const rateVersion = '2026-11-28/1';
export function priceQuote(id, quantity, companyLogo = false) {
  const [base, label, elements] = catalogue[id];
  const keys = companyLogo ? [...elements, 'company'] : elements;
  const parts = [[label, base], ...keys.map(key => prices[key])];
  const unitPence = parts.reduce((sum, [, pence]) => sum + pence, 0);
  return {currency: 'GBP', rateVersion, parts, unitPence, linePence: unitPence * quantity};
}
