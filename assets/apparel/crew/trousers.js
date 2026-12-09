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
  {key:'6241', logoEnquiry:'The supplier accepts requests for an embroidered logo on this model.',
    brandingSource:'https://kingstonbranding.co.uk/product/snickers-6241-all-round-work-stretch-trousers-holster-pockets-uk/', brand:'Snickers Workwear', name:'AllroundWork 6241', purpose:'Holster & trade', price:7999,
    description:'Slim-fit stretch work trousers with holster pockets and reinforced knees for working close to the floor.',
    url:'https://www.snickersworkwear.co.uk/products/trousers/work-trousers/62410404', colours:[['grey','Grey / Black','black'],black,['green','Forest Green / Black','black']]},
  {key:'T803', brand:'Portwest', name:'KX3 Flexi Joggers', purpose:'Work joggers', price:5159,
    description:'Slim work joggers with an elasticated waist and cargo storage.', fit:'Letter size', example:'M',
    logoEnquiry:'A left-thigh NOSMO print is under review; the supplier has confirmed tracked delivery and plain-packaged direct dispatch, while resale terms and the final price are awaiting confirmation.',
    url:'https://kingstonbranding.co.uk/product/portwest-kx3-flexi-joggers-t803/', colours:[black,['grey','Metal Grey']]},
  {key:'1459-1845', brand:'Blåkläder', name:'Service Trousers Stretch', purpose:'Service & installation', price:9456,
    description:'Lightweight service trousers with articulated knees, stretch at the seat and a zipped leg pocket.', fit:'UK waist and length', example:'34R',
    logoEnquiry:'The supplier accepts branding enquiries. Position and method are confirmed individually.',
    brandingSource:'https://scandiworkwear.co.uk/service-trousers-stretch.html',
    url:'https://www.blaklader.uk/en/product/14591845-service-trousers-stretch', colours:[['stone','Stone / Black','black'],black]},
  {key:'17179-311', brand:'MASCOT', name:'ADVANCED Stretch', purpose:'Kneepad trousers', price:9212,
    description:'Lightweight stretch trousers with adjustable CORDURA kneepad pockets, side zip access and knee ventilation.',
    logoEnquiry:'The supplier offers print or embroidery on the left or right leg.',
    url:'https://www.misupplies.co.uk/products/17179-advanced-trousers-with-kneepad-pockets-with-stretch-material17179-311', colours:[black]},
  {key:'77441', brand:'Helly Hansen', name:'Chelsea Evolution Construction', purpose:'Holster & trade', price:11108,
    description:'Construction trousers with hanging tool pockets, a reinforced rule pocket and adjustable kneepad pockets.',
    logoEnquiry:'The supplier offers print or embroidery on the left or right leg.',
    url:'https://www.misupplies.co.uk/products/77441-chelsea-evolution-construction-trouser77441?variant=52862593335639', colours:[navy]},
  {key:'6251', brand:'Snickers Workwear', name:'AllroundWork 6251 Loose Fit', purpose:'Holster & trade', price:12000,
    description:'Loose-fit stretch work trousers with holster pockets for tools and fixings.',
    logoEnquiry:'A left-thigh NOSMO print is under review; the supplier has confirmed tracked delivery and plain-packaged direct dispatch, while resale terms and the final price are awaiting confirmation.',
    url:'https://kingstonbranding.co.uk/product/snickers-6251-allroundwork-stretch-loose-fit-work-trousers-holster-pockets/', colours:[['black','Black / Black','black'],['grey','Grey / Black','black'],['navy','Navy / Black','black']]}
].sort((a, b) => a.price - b.price);
export const trouserVariants = styles.flatMap(style => style.colours.map(([tone, label, trim]) => ({
  id:'tr-' + style.key.toLowerCase() + '-' + label.toLowerCase().replaceAll(' / ','-').replaceAll(' ','-'),
  styleKey:style.key, name:style.brand + ' ' + style.name, detail:label, group:'Work trousers',
  price:style.price, tone, trim, sizes:[], printCode:'', acceptsLogoEnquiry:Boolean(style.logoEnquiry)
})));
export const trouserById = new Map(trouserVariants.map(v => [v.id, v]));

// Add only approved, orderable single-pair retail offers. Each deliveredPence is
// the customer total for the stated variant including print, VAT and delivery.
export const printedOffers = [];
