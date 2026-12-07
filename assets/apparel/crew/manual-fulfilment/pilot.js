"use strict";
const catalogue=Object.freeze({
  "ES478": {
    "colour": "Orange",
    "size": "M",
    "method": "45 mm graphite print, wearer's left chest",
    "class": "2 (indicative)"
  },
  "ES477": {
    "colour": "Orange",
    "size": "M",
    "method": "45 mm graphite print, wearer's left chest",
    "class": "2 (indicative)"
  },
  "RT23": {
    "colour": "Unresolved",
    "size": "M",
    "method": "45 mm graphite print, wearer's left chest",
    "class": "2 (indicative)"
  },
  "PW310": {
    "colour": "Orange/black — verify",
    "size": "M",
    "method": "45 mm graphite print, wearer's left chest",
    "class": "2 (indicative)"
  },
  "DX413": {
    "colour": "Yellow/black — verify",
    "size": "M",
    "method": "45 mm graphite print, wearer's left chest",
    "class": "2 (indicative)"
  },
  "F301": {
    "colour": "Orange/navy — verify",
    "size": "M",
    "method": "Embroidery — size and placement pending",
    "class": "3 (indicative)"
  }
});
function assess(r,cat){
  const v=Object.hasOwn(cat,r.sku)?cat[r.sku]:null; const missing=[];
  if(!v) return {stage:"Invalid SKU",missing:["Select a candidate SKU"],release:false};
  if(r.size!=="M") missing.push("Pilot only supports size M; other sizes require independent review");
  if(r.sku!=="ES478"&&r.sku!=="ES477") missing.push("SKU/colour or decoration unresolved; outside initial pilot");
  if(r.colour!==v.colour) missing.push("Exact colour not matched");
  const req=[["stockRef","Stock, date and exact variant"],["quoteRef","Current all-in quote, VAT, delivery and expiry"],["proofRef","Approved artwork and placement"],["complianceRef","Final variant compliance documentation"],["rightsRef","Image and resale permissions"],["termsRef","Lead time, privacy, returns and cancellation terms"]];
  for(const [k,label] of req) if(!String(r[k]||"").trim()) missing.push(label);
  let stage="Awaiting evidence";
  if(!missing.length) {
    stage="Evidence recorded — awaiting independent approval";
    if(r.customerAcceptance&&r.paymentRef&&r.approvalRef) stage="Recorded approval/payment — release disabled in pilot";
    if(r.supplierRef) stage="Supplier reference recorded — verify manual acceptance";
    if(r.carrier&&r.tracking&&r.supplierRef) stage="Tracking recorded — verify dispatch";
    if(r.deliveredRef&&r.carrier&&r.tracking&&r.supplierRef) stage="Delivery evidence recorded";
  }
  if(r.caseRef) stage="Complaint open — NOSMO review";
  return {stage,missing,release:false};
}
function makeDraft(r,cat){
  const v=Object.hasOwn(cat,r.sku)?cat[r.sku]:null;if(!v) throw Error("Invalid SKU");
  return ["NON-BINDING AVAILABILITY / QUOTE REQUEST — NOT AN ORDER","NOSMO reference: "+r.reference,"Portwest "+r.sku+" | requested colour: "+r.colour+" | size "+r.size+" | quantity 1","Decoration: "+v.method,"UK delivery postcode: "+r.postcode,"Please confirm exact SKU/colour/size availability, fully itemised price incl. VAT and tracked white-label delivery, lead time, proof and applicable compliance documentation. No chargeable setup or production authorised."].join("\n");
}
if(typeof module!=="undefined") module.exports={catalogue,assess,makeDraft};
if(typeof document!=="undefined") {
 const form=document.querySelector("#pilot");const sku=form.elements.sku;const colour=form.elements.colour;const output=document.querySelector("#result");const draft=document.querySelector("#draft");const notes=document.querySelector("#variant");
 for(const key of Object.keys(catalogue)){const option=document.createElement("option");option.value=key;option.textContent=key;sku.append(option);}
 function variant(){const v=catalogue[sku.value];colour.value=v.colour;notes.textContent=v.method+" · EN ISO 20471 Class "+v.class+" · NOT approved for sale";}
 sku.addEventListener("change",variant);variant();
 form.addEventListener("submit",e=>{e.preventDefault();const r=Object.fromEntries(new FormData(form));const status=assess(r,catalogue);output.textContent=status.stage+"\n"+(status.missing.length?"Missing / blocked: "+status.missing.join("; "):"All reference fields populated; evidence not independently verified.")+"\nLIVE RELEASE: DISABLED";draft.value=makeDraft(r,catalogue);});
 form.addEventListener("input",()=>{output.textContent="Inputs changed; regenerate preview.";draft.value="";});
 document.querySelector("#clear").addEventListener("click",()=>{form.reset();variant();output.textContent="Cleared.";draft.value="";});
}
