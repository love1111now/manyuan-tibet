/*
  StickyCta.tsx
  ✅ v2 改動：
  - 神明頁浮動按鈕點擊時同時觸發 FB Pixel InitiateCheckout（補齊 content_ids）
  - GA4 begin_checkout 補齊 item_id / quantity
  - 其他邏輯完全不動
  ✅ 第 2 期 2.6 改動：
  - 首頁（location === "/"）在右下角按鈕組上方加價格型 CTA「法事方案 NT$490 起 → /pay」，
    連站內 /pay、不直跳綠界、不發 InitiateCheckout；價格取自本尊方案最低價，不寫死。
  - 祭典分支補齊 content_ids 等參數（第 1 期遺留），命名沿用 1.2 的 festival-${slug}。
  - 本尊分支與其他邏輯不動。
*/

import { useEffect, useState } from "react";
import { getCheckoutUrl, trackEvent } from "@/lib/tracking";
import { ArrowUp, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation, Link } from "wouter";
import { DEITY_BY_KEY } from "@/data/deities";
import type { DeityKey } from "@/lib/siteData";

export default function StickyCta() {
  const [isVisible, setIsVisible] = useState(false);
  const [location] = useLocation();

  const deityMatch = location.match(/^\/deity\/([^/]+)/);
  const deityKey = deityMatch?.[1] as DeityKey | undefined;
  const deity = deityKey ? DEITY_BY_KEY[deityKey] : null;
  const hotPlan = deity?.plans?.find((p) => p.hot) ?? deity?.plans?.[0];
  const festivalMatch = location.match(/^\/special-festivals\/([^/]+)/);
  const festivalKey = festivalMatch?.[1];
  const festivalCheckout: Record<string, { name: string; price: number; url: string }> = {
    "wind-horse": { name: "風馬旗", price: 6000, url: "https://cart.cashier.ecpay.com.tw/qp/3gA9" },
    "mani-stone": { name: "瑪尼石", price: 6000, url: "https://cart.cashier.ecpay.com.tw/qp/3gBE" },
    "butter-lamp-festival": { name: "燃燈節", price: 6000, url: "https://cart.cashier.ecpay.com.tw/qp/3gC5" },
  };
  const festival = festivalKey ? festivalCheckout[festivalKey] : null;

  // ── 第 2 期 2.6：首頁價格型 CTA 的價格取全站方案最低價（取自資料，不寫死；比照 Home.tsx 2.1 的 minPlanPrice）。──
  const minPlanPrice = Math.min(
    ...Object.values(DEITY_BY_KEY).flatMap((d) => d.plans.map((p) => p.price)),
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  // 特別祭典詳細頁：直通綠界，讓手機使用者不必重新找付款入口
  if (festival) {
    return (
      <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center px-4 md:hidden pb-[env(safe-area-inset-bottom)] animate-in fade-in slide-in-from-bottom-4 duration-300">
        <a
          href={getCheckoutUrl(festival.url)}
          target="_blank"
          rel="noreferrer"
          onClick={() => {
            // ── 第 2 期 2.6：補祭典分支參數（第 1 期遺留），命名與 1.2（SpecialFestivalDetail.tsx）完全一致；
            // 只補參數，不動跳轉與其他追蹤邏輯。──
            trackEvent("begin_checkout", {
              currency: "TWD",
              value: festival.price,
              festival: festival.name,
              content_ids: [`festival-${festivalKey}`],
              content_name: festival.name,
              content_type: "product",
              num_items: 1,
              items: [
                {
                  item_id: `festival-${festivalKey}`,
                  item_name: festival.name,
                  price: festival.price,
                  currency: "TWD",
                  quantity: 1,
                },
              ],
            });
          }}
          className="flex items-center justify-center gap-2 min-h-14 w-full max-w-md px-5 rounded-full gold-border bg-primary text-primary-foreground font-bold tracking-wider text-sm shadow-2xl active:scale-[0.98] transition-all"
          aria-label={`前往綠界登記${festival.name}`}
        >
          NT$6,000／一季 · {festival.name}
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    );
  }

  // 神明頁：直通付款浮動 CTA
  if (deity && hotPlan) {
    return (
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 md:hidden pb-[env(safe-area-inset-bottom)] animate-in fade-in slide-in-from-bottom-4 duration-300">
        <a
          href={getCheckoutUrl(hotPlan.url)}
          target="_blank"
          rel="noreferrer"
          onClick={() => {
            if (typeof window === "undefined") return;

            // ── 第 1 期 1.1：只留 trackEvent 單一路徑，避免同一點擊計 2 次 InitiateCheckout。
            // trackEvent('begin_checkout') 內部已同時送 GA4 begin_checkout 與 fbq InitiateCheckout。
            trackEvent("begin_checkout", {
              currency: "TWD",
              value: hotPlan.price,
              deity: deity.key,
              plan_name: hotPlan.name,
              content_ids: [hotPlan.id],
              content_name: hotPlan.name,
              content_type: "product",
              num_items: 1,
              items: [
                {
                  item_id: hotPlan.id,
                  item_name: `${deity.name}-${hotPlan.name}`,
                  price: hotPlan.price,
                  currency: "TWD",
                  quantity: 1,
                },
              ],
            });
          }}
          className="flex items-center gap-3 h-14 px-6 rounded-full gold-border bg-primary text-primary-foreground font-bold tracking-wider text-sm shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
          aria-label={`立即護持 ${deity.name}`}
        >
          護持 {deity.name} · NT${hotPlan.price.toLocaleString()}
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    );
  }

  // 非神明頁：回到頂部 + 聯繫志工；首頁另加價格型 CTA（第 2 期 2.6）
  // 手機版右下角欄位由下而上：回頂部（24–72px）→ m.me（84–132px）→ 首頁 CTA（144–192px），
  // FloatingFb 在首頁置於 bottom-[204px]，三者皆留 12px 間距、不重疊。
  const isHome = location === "/";
  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3 md:hidden pb-[env(safe-area-inset-bottom)] animate-in fade-in zoom-in duration-300">
      {isHome && (
        <Link
          href="/pay"
          aria-label="查看法事方案"
          className="flex min-h-12 items-center gap-2 rounded-full gold-border bg-primary px-5 text-sm font-bold tracking-wider text-primary-foreground shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          法事方案 NT${minPlanPrice.toLocaleString()} 起
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
      <a href="https://m.me/61583749010531" target="_blank" rel="noreferrer" aria-label="聯繫志工">
        <Button
          size="icon"
          className="w-12 h-12 rounded-full gold-border bg-primary/95 hover:bg-primary text-primary-foreground shadow-[0_4px_20px_rgba(var(--primary),0.3)] backdrop-blur-md relative overflow-hidden group transition-transform active:scale-95"
        >
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out" />
          <MessageCircle className="w-5 h-5" />
        </Button>
      </a>
      <Button
        onClick={scrollToTop}
        size="icon"
        variant="outline"
        aria-label="回到最上方"
        className="w-12 h-12 rounded-full bg-background/80 hover:bg-background/95 text-foreground shadow-[0_4px_15px_rgba(0,0,0,0.1)] backdrop-blur-md border-primary/30 transition-transform active:scale-95"
      >
        <ArrowUp className="w-5 h-5 text-primary" />
      </Button>
    </div>
  );
}
