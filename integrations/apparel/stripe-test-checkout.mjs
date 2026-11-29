// Server-only reference module for the existing NOSMO crew quote backend. No endpoint is deployed by this file.
// Pass a trusted server-loaded accepted quote, never the client request. Totals include agreed delivery and applicable taxes.
// Persist checkout session ID/revision before returning URL; atomically deduplicate eventId and sessionId when recording test_paid.
// Do not dispatch supplier orders from this adapter. Stripe credentials belong in the existing backend's secret store.
function validateQuote(q){
 if(!q||q.status!=="accepted"||q.environment!=="test"||!/^NC-[A-Za-z0-9_-]{1,80}$/.test(q.reference)||!Number.isSafeInteger(q.revision)||q.revision<1||q.currency!=="gbp"||q.supplierApproved!==true||q.artworkApproved!==true||q.ppeApprovalRequired!==false&&q.ppeApproved!==true||!Number.isFinite(Date.parse(q.expiresAt))||Date.parse(q.expiresAt)<=Date.now())throw Error("Quote is not approved for test checkout");
 if(!Array.isArray(q.lines)||q.lines.length<1||q.lines.length>98)throw Error("Invalid quote lines");
 let total=0;
 for(const l of q.lines){if(typeof l.label!=="string"||!l.label.trim()||l.label.length>120||!Number.isSafeInteger(l.unitPence)||l.unitPence<1||!Number.isSafeInteger(l.quantity)||l.quantity<1||l.quantity>1000)throw Error("Invalid quote line");total+=l.unitPence*l.quantity;}
 if(!Number.isSafeInteger(total)||total<30||total>99999999||q.totalPence!==total)throw Error("Quote totals do not reconcile");
 return total;
}

export function createTestPayments({Stripe,secretKey,webhookSecret}){
 if(typeof Stripe!=="function"||!/^sk_test_/.test(secretKey||"")||!/^whsec_/.test(webhookSecret||""))throw Error("Stripe test credentials required");
 const stripe=new Stripe(secretKey);
 const base="https://nosmotechnology.co.uk/assets/apparel/crew/";
 return {
 async createCheckout(q){
  const total=validateQuote(q);
  const session=await stripe.checkout.sessions.create({mode:"payment",payment_method_types:["card"],client_reference_id:q.reference,metadata:{nosmo_reference:q.reference,nosmo_revision:String(q.revision),nosmo_environment:"test"},line_items:q.lines.map(l=>({price_data:{currency:"gbp",product_data:{name:l.label},unit_amount:l.unitPence},quantity:l.quantity})),success_url:base+"?payment=test-return",cancel_url:base+"?payment=test-cancel"},{idempotencyKey:"nosmo-test-"+q.reference+"-"+q.revision});
  if(session.livemode!==false||session.amount_total!==total||session.currency!=="gbp"||!/^cs_test_/.test(session.id)||typeof session.url!=="string"||!session.url.startsWith("https://checkout.stripe.com/"))throw Error("Unexpected Stripe test session");
  return {sessionId:session.id,url:session.url,mode:"test"};
 },
 async verifyPaidEvent(rawBody,signature,loadExpected){
  const event=stripe.webhooks.constructEvent(rawBody,signature,webhookSecret);
  if(event.livemode!==false)throw Error("Live events are disabled");
  if(event.type!=="checkout.session.completed")return null;
  const s=event.data.object;
  if(s.livemode!==false||s.payment_status!=="paid"||s.mode!=="payment"||s.metadata?.nosmo_environment!=="test")return null;
  const expected=await loadExpected(s.id);
  if(!expected||expected.environment!=="test"||s.id!==expected.sessionId||s.client_reference_id!==expected.reference||s.metadata.nosmo_reference!==expected.reference||s.metadata.nosmo_revision!==String(expected.revision)||s.currency!=="gbp"||s.amount_total!==expected.totalPence)throw Error("Payment does not match stored test order");
  return {eventId:event.id,sessionId:s.id,reference:expected.reference,status:"test_paid",fulfilmentAllowed:false};
 }
 };
}
