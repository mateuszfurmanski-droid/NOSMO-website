export const crewSizes = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL', '6XL'];

export const crewProducts = {
  tee: {
    code: 'UC301',
    title: 'Classic Crew T-Shirt',
    name: 'Cotton T-shirts',
    category: 'T-shirts',
    qualityLine: 'professional',
    description: 'An everyday cotton crew neck with space for a printed company logo.',
    measurements: [[46,66],[49.5,68.5],[53,71],[57,73.5],[61,76],[65,79],[68.5,81],[72,84],[76,86],[80,89]],
    referencePhotos: [
      {file:'UC301_Hero%20Image.webp', label:'Front fit reference · burgundy', status:'hidden'},
      {file:'UC301_Full%20Body%20Back.webp', label:'Back fit reference · burgundy', status:'hidden'}
    ]
  },
  polo: {
    code: 'UC101',
    title: 'Classic Piqué Polo',
    name: 'Piqué polos',
    category: 'Polos',
    qualityLine: 'professional',
    description: 'A 220 gsm polycotton piqué polo with a knitted collar and three-button placket.',
    measurements: [[48,63.5],[51,68.5],[53,71],[58.5,73.5],[61,76],[63.5,76],[68.5,78.5],[73.5,81],[78.5,86],[84,89]],
    referencePhotos: [
      {file:'UC101_Hero%20Image.webp', label:'Front fit reference · green', status:'hidden'},
      {file:'UC101_Full%20Body%20Shot%20Back.webp', label:'Back fit reference · green', status:'hidden'}
    ]
  },
  sweatshirt: {
    code: 'UC203',
    title: 'Classic Crewneck Sweatshirt',
    name: 'Crewneck sweatshirts',
    category: 'Sweatshirts',
    qualityLine: 'professional',
    description: 'A 300 gsm cotton-polyester sweatshirt with a brushed finish and ribbed cuffs and hem.',
    measurements: [[49.5,63.5],[52,68.5],[56,71],[60,73.5],[63.5,76],[66,76],[71,79],[76,81],[81,84],[86,86]],
    referencePhotos: [{file:'UC203_Hero%20Image.webp', label:'Front fit reference · burgundy', status:'hidden'}]
  }
};

export function crewProductImage(product) {
  return './photos/crew-packs/uneek-' + product.code.toLowerCase() + '-black.webp';
}
