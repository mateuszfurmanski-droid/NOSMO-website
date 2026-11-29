// Catalogue prices are indicative UK garment prices in pence, including VAT.
export const colours = {
  black: ['Black', '#35383a'], navy: ['Navy', '#344961'], grey: ['Grey', '#848681'],
  stone: ['Stone', '#b7ab8e'], white: ['White', '#e6e3da'], green: ['Forest green', '#526443'],
  yellow: ['Hi-vis yellow', '#d9e733'], orange: ['Hi-vis orange', '#f97c38']
};
const black = ['black', 'Black'], navy = ['navy', 'Navy'], grey = ['grey', 'Grey'];
export const styles = [
  {key:'717', brand:'TuffStuff', name:'Work Joggers', purpose:'Work joggers', price:1599,
    description:'Soft work joggers with an elasticated waist and reinforced knees.', fit:'Letter size', example:'M',
    url:'https://www.tuffstuffworkwear.co.uk/products/tuffstuff-work-jogger', colours:[black,grey,navy]},
  {key:'TRJ334', brand:'Regatta Professional', name:"Women’s Action", purpose:"Women's fit", price:1779,
    description:'Lightweight polycotton work trousers with a part-elasticated waist and zipped pockets.', fit:'UK size and length', example:'UK 12 Regular',
    url:'https://www.regattaprofessional.com/product/TRJ334', colours:[navy,black]},
  {key:'S817', brand:'Portwest', name:"Painter’s Trousers", purpose:'Painters', price:1899,
    description:'White cotton work trousers with pockets for brushes, a rule and knee pads.',
    url:'https://www.portwest.com/products/view/S817', colours:[['white','White']]},
  {key:'TRJ500', brand:'Regatta Professional', name:'Pro Cargo', purpose:'Everyday cargo', price:1899,
    description:'Straightforward crew trousers with cargo storage and a water-repellent finish.',
    url:'https://www.regattaprofessional.com/product/TRJ500', colours:[navy,black]},
  {key:'711', brand:'TuffStuff', name:'Pro Work', purpose:'Holster & trade', price:1979,
    description:'Heavyweight polycotton work trousers with tuck-away holster pockets and knee-pad pockets.',
    url:'https://www.tuffstuffworkwear.co.uk/products/tuffstuff-pro-work-trousers', colours:[['stone','Stone'],black,grey,navy]},
  {key:'ATS-FLEX', brand:'Apache', name:'ATS Flex', purpose:'Holster & trade', price:3799,
    description:'Slimmer work trousers with stretch panels, shaped holster pockets and reinforced hems.',
    url:'https://www.apacheindustrialworkwear.co.uk/amfile/file/download/file/144/product/930/', sheet:true, colours:[['black','Black / Grey','grey']]},
  {key:'TRADE-FLEX', brand:'Scruffs', name:'Trade Flex', purpose:'Holster & trade', price:3799,
    description:'Stretch work trousers with holsters, a hammer loop and top-loading knee-pad pockets.',
    url:'https://scruffs.com/products/trade-flex-trousers-black', colours:[black]},
  {key:'PRO-TRADESMAN', brand:'DEWALT', name:'Pro Tradesman', purpose:'Holster & trade', price:4149,
    description:'Loose-fit trade trousers with a holster pocket for fixings and a cargo pocket for everyday tools.',
    url:'https://www.dewaltworkwear.co.uk/products/protradesman-trouser', colours:[black]},
  {key:'T501', brand:'Portwest', name:'PW3 Hi-Vis Holster', purpose:'Hi-vis', price:4399,
    description:'Two-tone high-visibility trousers with holster pockets and reflective leg bands.',
    url:'https://www.portwest.com/products/view/T501/YBR', colours:[['yellow','Yellow / Black','black'],['orange','Orange / Black','black'],['yellow','Yellow / Navy','navy'],['orange','Orange / Navy','navy']]},
  {key:'6241', brand:'Snickers Workwear', name:'AllroundWork 6241', purpose:'Holster & trade', price:7999,
    description:'Slim-fit stretch work trousers with holster pockets and reinforced knees for working close to the floor.',
    url:'https://www.snickersworkwear.co.uk/products/trousers/work-trousers/62410404', colours:[['grey','Grey / Black','black'],black,['green','Forest Green / Black','black']]}
];
export const trouserVariants = styles.flatMap(style => style.colours.map(([tone, label, trim]) => ({
  id:'tr-' + style.key.toLowerCase() + '-' + label.toLowerCase().replaceAll(' / ','-').replaceAll(' ','-'),
  styleKey:style.key, name:style.brand + ' ' + style.name, detail:label, group:'Work trousers',
  price:style.price, tone, trim, sizes:[], printCode:''
})));
export const trouserById = new Map(trouserVariants.map(v => [v.id, v]));
