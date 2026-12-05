// One-time in-app purchase ("full_access") that unlocks every question.
// Google Play and the App Store handle payment; the app only remembers on this device that it was bought.
// Uses capacitor-plugin-cdv-purchase (StoreKit 2 on iOS, Play Billing on Android) without a receipt server.
import { Capacitor } from "@capacitor/core";
import { store, ProductType, Platform, LogLevel, ErrorCode } from "capacitor-plugin-cdv-purchase";

export const PRODUCT_ID = "full_access";
// state.status: "off" (no store: browser, or test app not installed from a store), "loading", "ready"
export const state = { status:"off", price:"", owned:false, busy:false, msg:"" };
let onChange = () => {};
const emit = () => onChange(state);
const platform = () => Capacitor.getPlatform() === "ios" ? Platform.APPLE_APPSTORE : Platform.GOOGLE_PLAY;

function refresh(){
  const p = store.get(PRODUCT_ID, platform());
  if (p) { state.price = p.pricing?.price || state.price; if (p.canPurchase || p.owned) state.status = "ready"; }
  if (store.owned(PRODUCT_ID)) { state.owned = true; state.busy = false; }
  emit();
}

export async function initStore(cb){
  onChange = cb;
  if (!Capacitor.isNativePlatform()) return;
  state.status = "loading"; emit();
  try {
    store.verbosity = LogLevel.WARNING;
    store.register([{ id:PRODUCT_ID, type:ProductType.NON_CONSUMABLE, platform:platform() }]);
    store.when()
      .productUpdated(refresh)
      .approved(t => t.verify())
      .verified(r => r.finish())
      .finished(refresh)
      .pending(() => { state.busy = false; state.msg = "pending"; emit(); })
      .receiptUpdated(refresh);
    store.error(e => { if (state.busy) { state.busy = false; state.msg = "fail"; } emit(); });
    const errs = await store.initialize([platform()]);
    const p = store.get(PRODUCT_ID, platform());
    state.status = p && (p.canPurchase || p.owned) ? "ready" : "off";
    if (errs?.length && !p) state.status = "off";
    refresh();
  } catch(e) { state.status = "off"; emit(); }
}

export async function buy(){
  const offer = store.get(PRODUCT_ID, platform())?.getOffer();
  if (!offer) { state.msg = "noStore"; emit(); return; }
  state.busy = true; state.msg = ""; emit();
  const err = await offer.order();
  if (err) { state.busy = false; state.msg = err.code === ErrorCode.PAYMENT_CANCELLED ? "" : "fail"; emit(); }
  // success continues through approved → verified → finished → refresh()
}

export async function restore(){
  if (state.status !== "ready") { state.msg = "noStore"; emit(); return; }
  state.busy = true; state.msg = ""; emit();
  try { await store.restorePurchases(); } catch(e){}
  state.busy = false;
  if (store.owned(PRODUCT_ID)) refresh(); else { state.msg = "none"; emit(); }
}
