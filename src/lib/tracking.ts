/**
 * Tracking utilities (GA4 + Meta Pixel)
 *
 * 目標：
 * - 統一事件命名與參數格式，避免 GA4 報表碎裂
 * - 任何頁面/元件新增事件時，只需要呼叫 trackEvent()
 */

export type TrackingParams = Record<string, unknown>;

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
  }
}

export function trackPageView(path: string) {
  if (typeof window === "undefined") return;

  window.gtag?.("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });

  window.fbq?.("track", "PageView", {
    page_path: path,
    page_title: document.title,
  });
}

export function trackEvent(name: string, params: TrackingParams = {}) {
  if (typeof window === "undefined") return;

  window.gtag?.("event", name, params);

  // 少量同步到 Pixel（避免噪音）
  switch (name) {
    case "begin_checkout":
      window.fbq?.("track", "InitiateCheckout", params);
      break;
    case "view_item":
      window.fbq?.("track", "ViewContent", params);
      break;
    case "contact_click":
      window.fbq?.("track", "Contact", params);
      break;
    default:
      break;
  }
}

// ── 第 3 期 3.1：UTM 歸因擷取／保存／附加（A 路）────────────────────
// 綠界快速收款連結已實測保留自訂 query 參數（2026-12-10），故採動態附加。
// 白名單只允許下列歸因參數；絕不附加姓名、電話、E-mail、祈願內容等個資。
// 拼接只用 URL／URLSearchParams API，不手拼字串；無參數時回傳原網址原樣。
const ATTRIBUTION_STORAGE_KEY = "manyuan_attribution";

const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
] as const;

export type AttributionParams = Partial<Record<(typeof ATTRIBUTION_PARAMS)[number], string>>;

/** 進站時擷取網址上的歸因參數，存入 sessionStorage（當次工作階段）。無 UTM 時不覆蓋已存值、不寫空值。 */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const search = new URLSearchParams(window.location.search);
    const found: AttributionParams = {};
    for (const key of ATTRIBUTION_PARAMS) {
      const value = search.get(key);
      if (value) found[key] = value;
    }
    if (Object.keys(found).length === 0) return;
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(found));
  } catch {
    // sessionStorage 不可用時靜默略過，不影響結帳跳轉。
  }
}

/** 讀取已保存的歸因參數；解析失敗或無值時回傳空物件。 */
export function getStoredAttribution(): AttributionParams {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: AttributionParams = {};
    for (const key of ATTRIBUTION_PARAMS) {
      const value = (parsed as Record<string, unknown>)[key];
      if (typeof value === "string" && value) out[key] = value;
    }
    return out;
  } catch {
    return {};
  }
}

/**
 * 把已保存的歸因參數附加到綠界結帳網址。
 * - 先移除基底網址上既有的歸因參數，避免寫死值覆蓋真實來源。
 * - 無已存參數時回傳原網址原樣，不多出 ?、不留空參數。
 */
export function getCheckoutUrl(baseUrl: string): string {
  const attribution = getStoredAttribution();
  if (Object.keys(attribution).length === 0) return baseUrl;
  try {
    const url = new URL(baseUrl);
    for (const key of ATTRIBUTION_PARAMS) url.searchParams.delete(key);
    for (const [key, value] of Object.entries(attribution)) {
      if (value) url.searchParams.set(key, value);
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
}
